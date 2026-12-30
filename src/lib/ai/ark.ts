import "server-only";

const ENDPOINT = "https://ark.cn-beijing.volces.com/api/v3/chat/completions";
const DEFAULT_MODEL = "deepseek-v4-1-flash-261214";
const DATA_MARKER = "\nUntrusted learner data (JSON):\n";

// Keep student input outside the trusted instructions and never log provider
// bodies, which may include the submitted answer.
export async function requestCoaching<T>(
  kind: "assessment" | "discussion",
  prompt: string,
  parse: (raw: string) => T,
): Promise<{ value: T; latencyMs: number } | null> {
  const started = Date.now();
  const key = process.env.ARK_API_KEY?.trim();
  const boundary = prompt.indexOf(DATA_MARKER);
  if (!key || boundary === -1) {
    console.error("Coaching unavailable", { kind, stage: "configuration" });
    return null;
  }
  let stage = "request";
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(25_000),
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.ARK_MODEL?.trim() || DEFAULT_MODEL,
        thinking: { type: "disabled" },
        max_tokens: kind === "assessment" ? 1500 : 250,
        messages: [
          { role: "system", content: prompt.slice(0, boundary) },
          { role: "user", content: prompt.slice(boundary + DATA_MARKER.length) },
        ],
      }),
    });
    if (!response.ok) {
      console.error("Coaching unavailable", { kind, status: response.status });
      return null;
    }
    stage = "validation";
    const choice = (await response.json())?.choices?.[0];
    if (choice?.finish_reason !== "stop" || typeof choice.message?.content !== "string") {
      throw new Error("Incomplete response");
    }
    return { value: parse(choice.message.content), latencyMs: Date.now() - started };
  } catch {
    console.error("Coaching unavailable", { kind, stage });
    return null;
  }
}
