/** Set by vite.config.ts: true once public/viren-padarthi-resume.pdf exists. */
declare const __HAS_LOCAL_RESUME__: boolean | undefined;

export const SITE_URL = "https://virenpadarthi.github.io/virenpadarthi-productdev/";

const hasLocalResume = typeof __HAS_LOCAL_RESUME__ !== "undefined" && __HAS_LOCAL_RESUME__;

export const RESUME_URL = hasLocalResume
  ? `${import.meta.env.BASE_URL}viren-padarthi-resume.pdf`
  : "https://virenpadarthi-productdev.lovable.app/__l5e/assets-v1/776c329b-be85-443f-98b0-a6f71f6fb30a/viren-padarthi-resume.pdf";
