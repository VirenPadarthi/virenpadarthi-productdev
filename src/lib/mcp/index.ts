import { defineMcp } from "@lovable.dev/mcp-js";
import listProjects from "./tools/list-projects";
import getProject from "./tools/get-project";
import getProfile from "./tools/get-profile";
import getResumeLink from "./tools/get-resume-link";

export default defineMcp({
  name: "viren-s-product-studio",
  title: "Viren's Product Studio",
  version: "0.1.0",
  instructions:
    "Read-only tools for Viren Padarthi's product portfolio. Use `get_profile` for bio, skills and experience, `list_projects` to browse projects, `get_project` for a full case study, and `get_resume_link` for the resume PDF.",
  // Cast: tools without an outputSchema infer `undefined`, which trips
  // exactOptionalPropertyTypes against the SDK's optional field.
  tools: [getProfile, listProjects, getProject, getResumeLink] as unknown as Parameters<
    typeof defineMcp
  >[0]["tools"],
});
