import { afterEach, expect, it, vi } from "vitest";
import { requestCoaching } from "./ark";
import { buildGroupDiscussionPrompt } from "./learning-prompts";
import { buildAssessmentPrompt } from "./practice-assessment";

vi.mock("server-only", () => ({}));

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("keeps student text in a separate untrusted message", async () => {
  vi.stubEnv("ARK_API_KEY", "dummy");
  const fetchMock = vi.fn().mockImplementation(() => Response.json({
    choices: [{ finish_reason: "stop", message: { content: "reply" } }],
  }));
  vi.stubGlobal("fetch", fetchMock);
  for (const prompt of [
    buildAssessmentPrompt("individual-response", "School", "private text"),
    buildGroupDiscussionPrompt("School", "private text"),
  ]) {
    const result = await requestCoaching("assessment", prompt, text => text);
    expect(result?.value).toBe("reply");
    const messages = JSON.parse(fetchMock.mock.lastCall![1].body).messages;
    expect(messages[0].role).toBe("system");
    expect(messages[0].content).not.toContain("private text");
    expect(messages[1].role).toBe("user");
    expect(messages[1].content).toContain("private text");
  }
});

it("falls back on provider and parsing errors without logging student content", async () => {
  vi.stubEnv("ARK_API_KEY", "dummy");
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const prompt = buildGroupDiscussionPrompt("School", "private text");
  const fetchMock = vi.fn()
    .mockResolvedValueOnce(new Response("private text", { status: 403 }))
    .mockResolvedValueOnce(Response.json({ choices: [{ finish_reason: "stop", message: { content: "private text" } }] }))
    .mockRejectedValueOnce(new Error("private text"));
  vi.stubGlobal("fetch", fetchMock);
  for (let i = 0; i < 3; i++) {
    expect(await requestCoaching("discussion", prompt, () => { throw new Error("private text"); })).toBeNull();
  }
  expect(JSON.stringify(log.mock.calls)).not.toContain("private text");
});
