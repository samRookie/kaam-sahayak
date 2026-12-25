import "server-only";
import { SarvamAI, SarvamAIClient } from "sarvamai";
import {
  ESTIMATED_PRICING_INR,
  SARVAM_MODELS,
  getVoiceLanguage,
  isRouteLive,
  type SupportedLanguageCode,
  type VoiceLanguageCode,
} from "./config";
import { recordCostLog } from "./cost-log";
import {
  isValidAgentTaskPlan,
  parseJsonReply,
  SarvamReplyError,
  type ReplyShape,
} from "./parse-reply";
import {
  getMockAgentPlan,
  getMockBillExtraction,
  getMockFencedAgentReply,
  getMockTranscript,
  getMockTtsBase64Audio,
  type AgentTaskPlan,
  type BillExtractionResult,
} from "./mocks/sarvam-mocks";

let cachedClient: SarvamAIClient | null = null;

function getSarvamClient(): SarvamAIClient {
  const apiKey = process.env.SARVAM_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("SARVAM_API_KEY is not configured on the server.");
  }
  if (!cachedClient) {
    cachedClient = new SarvamAIClient({ apiSubscriptionKey: apiKey });
  }
  return cachedClient;
}

export async function transcribeSpeech(params: {
  file: File;
  languageCode: SupportedLanguageCode;
}): Promise<{ transcript: string; languageCode: string; mock: boolean }> {
  const estimatedSeconds = Math.max(1, Math.round(params.file.size / 16000));

  if (!isRouteLive("stt")) {
    await recordCostLog({
      product: "saaras:v4",
      units: estimatedSeconds,
      unitType: "seconds",
      estimatedInr: 0,
      mock: true,
    });
    return {
      transcript: getMockTranscript(params.languageCode),
      languageCode: params.languageCode,
      mock: true,
    };
  }

  const client = getSarvamClient();
  const response = await client.speechToText.transcribe({
    file: params.file,
    model: SARVAM_MODELS.stt,
    language_code: params.languageCode as SarvamAI.SpeechToTextLanguage,
    mode: "transcribe",
  });

  await recordCostLog({
    product: "saaras:v4",
    units: estimatedSeconds,
    unitType: "seconds",
    estimatedInr: (estimatedSeconds / 60) * ESTIMATED_PRICING_INR.sttPerMinute,
    mock: false,
  });

  return {
    transcript: response.transcript,
    languageCode: response.language_code ?? params.languageCode,
    mock: false,
  };
}

export async function synthesizeSpeech(params: {
  text: string;
  languageCode: VoiceLanguageCode;
  speaker: string;
}): Promise<{ audioBase64: string; model: string; speaker: string; mock: boolean }> {
  const langConfig = getVoiceLanguage(params.languageCode);
  if (!langConfig) {
    throw new Error("Unsupported TTS language.");
  }

  if (!isRouteLive("tts")) {
    await recordCostLog({
      product: langConfig.ttsModel,
      units: params.text.length,
      unitType: "characters",
      estimatedInr: 0,
      mock: true,
    });
    return {
      audioBase64: getMockTtsBase64Audio(),
      model: langConfig.ttsModel,
      speaker: params.speaker,
      mock: true,
    };
  }

  const client = getSarvamClient();
  const response = await client.textToSpeech.convert({
    text: params.text,
    language_code: params.languageCode as SarvamAI.TextToSpeechLanguage,
    speaker: params.speaker as SarvamAI.TextToSpeechSpeaker,
    model: langConfig.ttsModel,
    speech_sample_rate: 22050,
    enable_preprocessing: true,
  });

  const audioBase64 = response.audios?.[0] ?? "";
  await recordCostLog({
    product: langConfig.ttsModel,
    units: params.text.length,
    unitType: "characters",
    estimatedInr:
      (params.text.length / 1000) * ESTIMATED_PRICING_INR.ttsPerThousandChars,
    mock: false,
  });

  return {
    audioBase64,
    model: langConfig.ttsModel,
    speaker: params.speaker,
    mock: false,
  };
}

function logReplyShapeDev(shape: ReplyShape): void {
  if (process.env.NODE_ENV !== "production") {
    console.log(JSON.stringify({ event: "sarvam_reply_shape", ...shape }));
  }
}

function isTransientSarvamError(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const e = err as { statusCode?: number; status?: number; name?: string };
  const code = e.statusCode ?? e.status;
  if (typeof code === "number" && code >= 500 && code < 600) return true;
  if (
    e.name === "SarvamAITimeoutError" ||
    e.name === "TimeoutError" ||
    e.name === "AbortError"
  ) {
    return true;
  }
  return false;
}

async function withSingleTransientRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err) {
    if (!isTransientSarvamError(err)) {
      throw err;
    }
    return await fn();
  }
}

export async function runTaskAgent(params: {
  text: string;
  languageCode: SupportedLanguageCode;
}): Promise<{ plan: AgentTaskPlan; mock: boolean }> {
  if (!isRouteLive("agent")) {
    await recordCostLog({
      product: "sarvam-105b",
      units: 0,
      unitType: "tokens",
      estimatedInr: 0,
      mock: true,
    });
    const fencedMock = getMockFencedAgentReply(params.languageCode);
    const parsedMock = parseJsonReply<AgentTaskPlan>(fencedMock);
    logReplyShapeDev(parsedMock.shape);
    const plan = parsedMock.ok ? parsedMock.value : getMockAgentPlan(params.languageCode);
    return {
      plan,
      mock: true,
    };
  }

  const client = getSarvamClient();
  const systemPrompt = [
    "You are Kaam Sahayak, a warm, formal, respectful task assistant for low-literacy Indian users.",
    `Respond in language code ${params.languageCode} using short, clear sentences and the respectful form of address.`,
    "Avoid jargon. Always confirm what you understood before acting.",
    'Return ONLY valid JSON with keys: "understood" (string), "steps" (array of 2-4 short strings), "suggestedDueText" (string), "confirmationPrompt" (string).',
  ].join(" ");

  const response = await withSingleTransientRetry(() =>
    client.chat.completions({
      model: SARVAM_MODELS.agent,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: params.text },
      ],
      temperature: 0.2,
      max_tokens: 512,
      response_format: { type: "json_object" },
      reasoning_effort: null as unknown as SarvamAI.ReasoningEffort,
    })
  );

  const content = response.choices?.[0]?.message?.content ?? "";
  const inputTokens = response.usage?.prompt_tokens ?? 0;
  const outputTokens = response.usage?.completion_tokens ?? 0;
  const reasoningTokens =
    response.usage?.completion_tokens_details?.reasoning_tokens ?? null;
  const estimatedInr =
    (inputTokens / 1_000_000) * ESTIMATED_PRICING_INR.llmInputPerMillionTokens +
    (outputTokens / 1_000_000) * ESTIMATED_PRICING_INR.llmOutputPerMillionTokens;

  if (process.env.NODE_ENV !== "production") {
    console.log(
      JSON.stringify({
        event: "sarvam_usage",
        inputTokens,
        outputTokens,
        reasoningTokens,
      })
    );
  }

  await recordCostLog({
    product: "sarvam-105b",
    units: inputTokens + outputTokens,
    unitType: "tokens",
    estimatedInr,
    mock: false,
  });

  const parsedResult = parseJsonReply<AgentTaskPlan>(content);
  const validShape =
    parsedResult.ok && isValidAgentTaskPlan(parsedResult.value);

  logReplyShapeDev({
    ...parsedResult.shape,
    parseResult: validShape ? "ok" : "unreadable_reply",
  });

  if (!parsedResult.ok || !validShape) {
    throw new SarvamReplyError("unreadable_reply");
  }

  const parsed = parsedResult.value;
  return {
    plan: {
      understood: parsed.understood.trim(),
      steps: parsed.steps.slice(0, 5).map((s) => s.trim()),
      suggestedDueText: parsed.suggestedDueText.trim(),
      confirmationPrompt: parsed.confirmationPrompt.trim(),
    },
    mock: false,
  };
}

async function pollDocAiJob(client: SarvamAIClient, jobId: string): Promise<number> {
  const maxAttempts = 20;
  const delayMs = 1500;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const statusRes = (await client.docAi.getStatus(jobId)) as {
      status?: string;
      usage?: { pages_total?: number; pages_source?: number };
    };
    const status = statusRes.status ?? "";

    if (status === "completed" || status === "partially_completed") {
      return statusRes.usage?.pages_total ?? statusRes.usage?.pages_source ?? 1;
    }
    if (status === "failed" || status === "rejected") {
      throw new Error("Document could not be read.");
    }

    await new Promise((resolve) => setTimeout(resolve, delayMs));
  }

  throw new Error("Document reading timed out.");
}

function extractTextFromDocAiResults(results: unknown): string {
  const record = results as {
    documents?: Array<{
      pages?: Array<{
        blocks?: Array<{ text?: string }>;
      }>;
    }>;
  };
  const lines: string[] = [];
  for (const doc of record?.documents ?? []) {
    for (const page of doc?.pages ?? []) {
      for (const block of page?.blocks ?? []) {
        if (block?.text?.trim()) {
          lines.push(block.text.trim());
        }
      }
    }
  }
  return lines.join("\n").slice(0, 4000);
}

export async function parseAndExtractBill(params: {
  file: File;
  languageCode: SupportedLanguageCode;
}): Promise<{ bill: BillExtractionResult; mock: boolean }> {
  if (!isRouteLive("bill")) {
    await recordCostLog({
      product: "doc-ai:parse",
      units: 1,
      unitType: "pages",
      estimatedInr: 0,
      mock: true,
    });
    return {
      bill: getMockBillExtraction(params.languageCode),
      mock: true,
    };
  }

  const client = getSarvamClient();
  const startRes = (await client.docAi.parse({
    file: [params.file],
    language: params.languageCode,
    output_format: "md",
  })) as { job_id?: string };

  if (!startRes.job_id) {
    throw new Error("Document AI job did not return a job ID.");
  }

  const pagesTotal = await pollDocAiJob(client, startRes.job_id);
  const results = await client.docAi.getResults(startRes.job_id);
  const parsedText = extractTextFromDocAiResults(results);

  await recordCostLog({
    product: "doc-ai:parse",
    units: pagesTotal,
    unitType: "pages",
    estimatedInr: pagesTotal * ESTIMATED_PRICING_INR.docAiParsePerPage,
    mock: false,
  });

  if (!parsedText) {
    throw new Error("No readable text was found on this bill photo.");
  }

  const systemPrompt = [
    "You extract bill details for Kaam Sahayak.",
    `Return spokenSummary and action in language code ${params.languageCode}, using a warm, formal, respectful tone and short sentences.`,
    "Copy the exact original line from the bill text beside each field so the user can verify it.",
    'Return ONLY valid JSON with keys: "amount", "amountOriginalLine", "dueDate", "dueDateOriginalLine", "action", "actionOriginalLine", "spokenSummary".',
  ].join(" ");

  const llmRes = await withSingleTransientRetry(() =>
    client.chat.completions({
      model: SARVAM_MODELS.agent,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: parsedText },
      ],
      temperature: 0,
      max_tokens: 512,
      response_format: { type: "json_object" },
    })
  );

  const inputTokens = llmRes.usage?.prompt_tokens ?? 0;
  const outputTokens = llmRes.usage?.completion_tokens ?? 0;
  const estimatedInr =
    (inputTokens / 1_000_000) * ESTIMATED_PRICING_INR.llmInputPerMillionTokens +
    (outputTokens / 1_000_000) * ESTIMATED_PRICING_INR.llmOutputPerMillionTokens;

  await recordCostLog({
    product: "sarvam-105b",
    units: inputTokens + outputTokens,
    unitType: "tokens",
    estimatedInr,
    mock: false,
  });

  const content = llmRes.choices?.[0]?.message?.content ?? "";
  const billResult = parseJsonReply<BillExtractionResult>(content);
  logReplyShapeDev(billResult.shape);
  if (!billResult.ok || !billResult.value.amount || !billResult.value.dueDate) {
    throw new SarvamReplyError("unreadable_reply");
  }
  const bill = billResult.value;

  return {
    bill: {
      amount: String(bill.amount),
      amountOriginalLine: String(bill.amountOriginalLine ?? ""),
      dueDate: String(bill.dueDate),
      dueDateOriginalLine: String(bill.dueDateOriginalLine ?? ""),
      action: String(bill.action ?? ""),
      actionOriginalLine: String(bill.actionOriginalLine ?? ""),
      spokenSummary: String(bill.spokenSummary ?? ""),
    },
    mock: false,
  };
}
