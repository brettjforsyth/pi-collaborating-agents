import { describe, expect, test } from "bun:test";
import type { ExtensionAPI } from "@mariozechner/pi-coding-agent";
import collaboratingAgentsExtension from "./index.ts";

type RegisteredTool = {
  name: string;
  promptSnippet?: string;
  promptGuidelines?: string[];
};

function loadRegisteredTools(): RegisteredTool[] {
  const tools: RegisteredTool[] = [];

  const pi = {
    registerTool(tool: RegisteredTool) {
      tools.push(tool);
    },
    registerCommand() {},
    registerMessageRenderer() {},
    on() {},
  } as unknown as ExtensionAPI;

  collaboratingAgentsExtension(pi);
  return tools;
}

describe("collaborating-agents extension", () => {
  test("registers autonomous tools with prompt metadata", () => {
    const tools = loadRegisteredTools();

    const agentMessage = tools.find((tool) => tool.name === "agent_message");
    expect(agentMessage).toBeDefined();
    expect(typeof agentMessage?.promptSnippet).toBe("string");
    expect(agentMessage?.promptSnippet?.length ?? 0).toBeGreaterThan(0);
    expect(agentMessage?.promptGuidelines).toBeArray();
    expect(agentMessage?.promptGuidelines?.length ?? 0).toBeGreaterThan(0);

    const subagent = tools.find((tool) => tool.name === "subagent");
    expect(subagent).toBeDefined();
    expect(typeof subagent?.promptSnippet).toBe("string");
    expect(subagent?.promptSnippet?.length ?? 0).toBeGreaterThan(0);
    expect(subagent?.promptGuidelines).toBeArray();
    expect(subagent?.promptGuidelines?.length ?? 0).toBeGreaterThan(0);
  });
});
