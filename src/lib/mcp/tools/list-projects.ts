import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { PROFILE, PROJECTS } from "../portfolio";

export default defineTool({
  name: "list_projects",
  title: "List projects",
  description:
    "List Viren Padarthi's portfolio projects with status, category, tech stack and links. Optionally filter by status.",
  inputSchema: {
    status: z
      .enum(["LIVE", "MVP", "Concept / Prototype", "Team Project"])
      .optional()
      .describe("Only return projects with this status."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ status }) => {
    const projects = status ? PROJECTS.filter((p) => p.status === status) : PROJECTS;
    const summary = projects
      .map(
        (p) =>
          `${p.name} — ${p.status} · ${p.category}\n  ${p.solution}\n  Tech: ${p.tech.join(", ")}` +
          (p.demo ? `\n  Demo: ${p.demo}` : "") +
          (p.github ? `\n  Code: ${p.github}` : ""),
      )
      .join("\n\n");

    return {
      content: [
        {
          type: "text" as const,
          text: summary || "No projects match that status.",
        },
      ],
      structuredContent: { website: PROFILE.website, projects },
    };
  },
});
