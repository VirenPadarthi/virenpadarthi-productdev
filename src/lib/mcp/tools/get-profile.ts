import { defineTool } from "@lovable.dev/mcp-js";
import { EXPERIENCE, PROFILE, SKILL_GROUPS } from "../portfolio";

export default defineTool({
  name: "get_profile",
  title: "Get profile, skills and experience",
  description:
    "Get Viren Padarthi's bio, focus areas, contact links, skill groups and work experience.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const text = [
      `${PROFILE.name} — ${PROFILE.headline}`,
      `${PROFILE.school} · ${PROFILE.location}`,
      PROFILE.focus,
      `Open to: ${PROFILE.openTo}`,
      ``,
      `Email: ${PROFILE.email}`,
      `GitHub: ${PROFILE.github}`,
      `LinkedIn: ${PROFILE.linkedin}`,
      `Website: ${PROFILE.website}`,
      ``,
      `Skills:`,
      ...SKILL_GROUPS.map((g) => `  ${g.title}: ${g.items.join(", ")}`),
      ``,
      `Experience:`,
      ...EXPERIENCE.map(
        (e) => `  ${e.role} — ${e.org} (${e.period}, ${e.location}): ${e.highlights.join(", ")}`,
      ),
    ].join("\n");

    return {
      content: [{ type: "text" as const, text }],
      structuredContent: {
        profile: PROFILE,
        skills: SKILL_GROUPS,
        experience: EXPERIENCE,
      },
    };
  },
});
