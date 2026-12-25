import { SarvamAIClient } from "sarvamai";

const apiKey = process.env.SARVAM_API_KEY?.trim();
if (!apiKey) {
  console.error("SARVAM_API_KEY is not set in the environment.");
  process.exit(1);
}

const client = new SarvamAIClient({ apiSubscriptionKey: apiKey });
const res = await client.chat.completions({
  model: "sarvam-105b",
  messages: [{ role: "user", content: "Reply with OK only." }],
  max_tokens: 16,
});

console.log(
  "Sarvam smoke test response:",
  res.choices?.[0]?.message?.content?.trim() ?? ""
);
