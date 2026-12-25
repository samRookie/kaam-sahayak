import type { SupportedLanguageCode } from "../config";

export interface AgentTaskPlan {
  understood: string;
  steps: string[];
  suggestedDueText: string;
  confirmationPrompt: string;
}

export interface BillExtractionResult {
  amount: string;
  amountOriginalLine: string;
  dueDate: string;
  dueDateOriginalLine: string;
  action: string;
  actionOriginalLine: string;
  spokenSummary: string;
}

const MOCK_TRANSCRIPTS: Partial<Record<SupportedLanguageCode, string>> = {
  "hi-IN": "कल सुबह बिजली का बिल भरना है और माँ को फोन करना है।",
  "mr-IN": "उद्या सकाळी विजेचे बिल भरायचे आहे आणि आईला फोन करायचा आहे.",
  "od-IN": "କାଲି ସକାଳେ ବିଜୁଳି ବିଲ୍ ଦେବାକୁ ଅଛି ଏବଂ ମାଆଙ୍କୁ ଫୋନ୍ କରିବାକୁ ଅଛି।",
  "te-IN": "రేపు ఉదయం కరెంట్ బిల్లు కట్టాలి మరియు అమ్మకు ఫోన్ చేయాలి.",
  "en-IN": "Pay the electricity bill tomorrow morning and call mother.",
};

const MOCK_AGENT_PLANS: Partial<Record<SupportedLanguageCode, AgentTaskPlan>> = {
  "hi-IN": {
    understood: "आप बिजली का बिल भरना और घर पर फोन करना चाहते हैं।",
    steps: [
      "बिल की राशि और आखिरी तारीख देख लें।",
      "पेमेंट ऐप या पास के केंद्र से बिल जमा करें।",
      "रसीद संभालकर रखें।",
    ],
    suggestedDueText: "कल सुबह 9:00 बजे",
    confirmationPrompt: "क्या मैं यह काम आपकी सूची में जोड़ दूँ?",
  },
  "mr-IN": {
    understood: "तुम्हाला विजेचे बिल भरायचे आहे आणि घरी फोन करायचा आहे.",
    steps: [
      "बिलाची रक्कम आणि शेवटची तारीख तपासा.",
      "जवळच्या केंद्रावर किंवा अ‍ॅपवरून बिल भरा.",
      "पावती जपून ठेवा.",
    ],
    suggestedDueText: "उद्या सकाळी 9:00 वाजता",
    confirmationPrompt: "मी हे काम तुमच्या यादीत जोडू का?",
  },
  "od-IN": {
    understood: "ଆପଣ ବିଜୁଳି ବିଲ୍ ଦେବାକୁ ଏବଂ ଘରକୁ ଫୋନ୍ କରିବାକୁ ଚାହୁଁଛନ୍ତି।",
    steps: [
      "ବିଲ୍ ର ଟଙ୍କା ଏବଂ ଶେଷ ତାରିଖ ଦେଖନ୍ତୁ।",
      "ନିକଟସ୍ଥ କେନ୍ଦ୍ର କିମ୍ବା ଆପ୍ ମାଧ୍ୟମରେ ବିଲ୍ ଦିଅନ୍ତୁ।",
      "ରସିଦ ସୁରକ୍ଷିତ ରଖନ୍ତୁ।",
    ],
    suggestedDueText: "କାଲି ସକାଳ 9:00 ଟା",
    confirmationPrompt: "ମୁଁ ଏହି କାମଟି ଆପଣଙ୍କ ତାଲିକାରେ ଯୋଡ଼ିବି କି?",
  },
  "te-IN": {
    understood: "మీరు కరెంట్ బిల్లు కట్టాలి మరియు ఇంట్లో ఫోన్ చేయాలి.",
    steps: [
      "బిల్లు మొత్తం మరియు చివరి తేదీని చూడండి.",
      "దగ్గరలోని కేంద్రంలో లేదా యాప్ ద్వారా బిల్లు చెల్లించండి.",
      "రసీదును భద్రంగా ఉంచండి.",
    ],
    suggestedDueText: "రేపు ఉదయం 9:00 గంటలకు",
    confirmationPrompt: "ఈ పనిని మీ జాబితాలో చేర్చాలా?",
  },
  "en-IN": {
    understood: "You would like to pay the electricity bill and call your mother.",
    steps: [
      "Check the bill amount and due date.",
      "Pay using your preferred app or local centre.",
      "Keep the receipt for your records.",
    ],
    suggestedDueText: "Tomorrow, 9:00 AM",
    confirmationPrompt: "Shall I add this task to your list?",
  },
};

export function getMockTranscript(languageCode: SupportedLanguageCode): string {
  return MOCK_TRANSCRIPTS[languageCode] ?? MOCK_TRANSCRIPTS["en-IN"]!;
}

export function getMockAgentPlan(languageCode: SupportedLanguageCode): AgentTaskPlan {
  return MOCK_AGENT_PLANS[languageCode] ?? MOCK_AGENT_PLANS["en-IN"]!;
}

/**
 * Returns a mock agent reply wrapped in Markdown ```json fences so mock mode
 * exercises the tolerant reply parser without making any network call.
 */
export function getMockFencedAgentReply(languageCode: SupportedLanguageCode): string {
  const plan = getMockAgentPlan(languageCode);
  return `Here is your plan:\n\`\`\`json\n${JSON.stringify(plan)}\n\`\`\``;
}

/**
 * Generates a short silent WAV (base64) for mock TTS responses so audio playback
 * does not fail or make any network calls.
 */
export function getMockTtsBase64Audio(): string {
  const sampleRate = 8000;
  const durationSeconds = 0.25;
  const numSamples = Math.floor(sampleRate * durationSeconds);
  const dataSize = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16); // PCM chunk size
  buffer.writeUInt16LE(1, 20); // PCM format
  buffer.writeUInt16LE(1, 22); // Mono
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28); // Byte rate
  buffer.writeUInt16LE(2, 32); // Block align
  buffer.writeUInt16LE(16, 34); // Bits per sample
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  return buffer.toString("base64");
}

export function getMockBillExtraction(languageCode: SupportedLanguageCode): BillExtractionResult {
  const summaries: Partial<Record<SupportedLanguageCode, string>> = {
    "hi-IN": "आपका नमूना बिजली बिल 845 रुपये का है। आखिरी तारीख 05 जनवरी 2027 है।",
    "mr-IN": "तुमचे नमुना वीज बिल 845 रुपयांचे आहे. शेवटची तारीख 05 जानेवारी 2027 आहे.",
    "od-IN": "ଆପଣଙ୍କର ନମୁନା ବିଜୁଳି ବିଲ୍ 845 ଟଙ୍କା ଅଟେ। ଶେଷ ତାରିଖ 05 ଜାନୁଆରୀ 2027 ଅଟେ।",
    "te-IN": "మీ నమూనా కరెంట్ బిల్లు 845 రూపాయలు. చివరి తేదీ 05 జనవరి 2027.",
    "en-IN": "Your sample electricity bill is 845 rupees. The due date is 05 January 2027.",
  };

  return {
    amount: "₹845",
    amountOriginalLine: "Net Amount Payable: Rs. 845.00 (SAMPLE BILL)",
    dueDate: "05 Jan 2027",
    dueDateOriginalLine: "Due Date: 05-01-2027",
    action: "Pay electricity bill",
    actionOriginalLine: "Consumer No: 0000-SAMPLE-1234 — Pay before due date",
    spokenSummary: summaries[languageCode] ?? summaries["en-IN"]!,
  };
}
