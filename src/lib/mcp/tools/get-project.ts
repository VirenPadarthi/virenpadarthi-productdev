import { defineTool, ToolError } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { PROJECTS } from "../portfolio";

function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

export default defineTool({
  name: "get_project",
  title: "Get project details",
  description:
    "Get the full case study for one of Viren Padarthi's projects: problem, solution, features, tech stack, learnings and links.",
  inputSchema: {
    name: z
      .string()
      .min(1)
      .describe("Project name, e.g. 'Arcade Hub', 'Schooler', 'Who's Dat!', 'FlyBack' or 'TAXXY'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ name }) => {
    const query = normalize(name);
    const project =
      PROJECTS.find((p) => normalize(p.name) === query) ??
      PROJECTS.find((p) => normalize(p.name).includes(query));

    if (!project) {
      throw new ToolError(
        `No project named "${name}". Available: ${PROJECTS.map((p) => p.name).join(", ")}.`,
      );
    }

    const text = [
      `${project.name} — ${project.status} · ${project.category}`,
      project.role ? `Role: ${project.role}` : "",
      project.period ? `Period: ${project.period}` : "",
      ``,
      `Problem: ${project.problem}`,
      `Solution: ${project.solution}`,
      `Features: ${project.features.join(", ")}`,
      `Tech: ${project.tech.join(", ")}`,
      `What I learned: ${project.learning}`,
      project.demo ? `Demo: ${project.demo}` : "",
      project.github ? `Code: ${project.github}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return {
      content: [{ type: "text" as const, text }],
      structuredContent: { project },
    };
  },
});
