import "server-only";
import { SarvamAI, SarvamAIClient } from "sarvamai";
import {
  ESTIMATED_PRICING_INR,
  SARVAM_MODELS,
  getVoiceLanguage,
  isMockMode,
  type SupportedLanguageCode,
  type VoiceLanguageCode,
} from "./config";
import { recordCostLog } from "./cost-log";
import {
  getMockAgentPlan,
  getMockBillExtraction,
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

  if (isMockMode()) {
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

  if (isMockMode()) {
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

function safeParseJson<T>(raw: string): T | null {
  try {
    const cleaned = raw
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    return JSON.parse(cleaned) as T;
  } catch {
    return null;
  }
}

export async function runTaskAgent(params: {
  text: string;
  languageCode: SupportedLanguageCode;
}): Promise<{ plan: AgentTaskPlan; mock: boolean }> {
  if (isMockMode()) {
    await recordCostLog({
      product: "sarvam-105b",
      units: 0,
      unitType: "tokens",
      estimatedInr: 0,
      mock: true,
    });
    return {
      plan: getMockAgentPlan(params.languageCode),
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

  const response = await client.chat.completions({
    model: SARVAM_MODELS.agent,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: params.text },
    ],
    temperature: 0.2,
    max_tokens: 512,
  });

  const content = response.choices?.[0]?.message?.content ?? "";
  const inputTokens = response.usage?.prompt_tokens ?? 0;
  const outputTokens = response.usage?.completion_tokens ?? 0;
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

  const parsed = safeParseJson<AgentTaskPlan>(content);
  if (!parsed || !parsed.understood || !Array.isArray(parsed.steps)) {
    throw new Error("Could not parse task response from assistant.");
  }

  return {
    plan: {
      understood: String(parsed.understood),
      steps: parsed.steps.slice(0, 5).map(String),
      suggestedDueText: String(parsed.suggestedDueText ?? ""),
      confirmationPrompt: String(parsed.confirmationPrompt ?? ""),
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
  if (isMockMode()) {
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

  const llmRes = await client.chat.completions({
    model: SARVAM_MODELS.agent,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: parsedText },
    ],
    temperature: 0,
    max_tokens: 512,
  });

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
  const bill = safeParseJson<BillExtractionResult>(content);
  if (!bill || !bill.amount || !bill.dueDate) {
    throw new Error("Could not extract bill amount and due date.");
  }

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
