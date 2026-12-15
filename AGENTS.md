<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Share new project facts in asset-free modules under `src/lib` between visual portfolio data and MCP data, so public assistant responses stay consistent without bundling media into the server.
- Project display order and case-study content live in `src/lib/case-studies.ts` (asset-free); both the site and MCP project lists pass through `inFeaturedOrder`, so order is defined once.
- Case studies render at `/projects/$slug` from data only (`CaseStudyView`); screen states are data-driven wireframes, so adding a project needs no new component.
- Keep homepage project cards concise and put detailed flows and decisions in case-study routes; the resume is one PDF viewer, not a scroll-driven assembly.
