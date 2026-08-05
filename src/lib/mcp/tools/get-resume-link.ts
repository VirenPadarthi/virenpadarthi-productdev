import { defineTool } from "@lovable.dev/mcp-js";
import { PROFILE } from "../portfolio";

const RESUME_PATH = "/__l5e/assets-v1/776c329b-be85-443f-98b0-a6f71f6fb30a/viren-padarthi-resume.pdf";

export default defineTool({
  name: "get_resume_link",
  title: "Get resume link",
  description: "Get a direct link to Viren Padarthi's resume PDF and the portfolio website URL.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const resumeUrl = `${PROFILE.website}${RESUME_PATH}`;
    return {
      content: [
        {
          type: "text" as const,
          text: `Resume (PDF): ${resumeUrl}\nPortfolio: ${PROFILE.website}\nContact: ${PROFILE.email}`,
        },
      ],
      structuredContent: { resumeUrl, website: PROFILE.website, email: PROFILE.email },
    };
  },
});
