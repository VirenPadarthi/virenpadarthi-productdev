import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { CaseStudyView } from "@/components/portfolio/CaseStudyView";
import { caseStudyBySlug } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const study = caseStudyBySlug(params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Case study — Viren Padarthi" }, { name: "robots", content: "noindex" }] };
    }
    const { study } = loaderData;
    const title = `${study.project} case study — Viren Padarthi`;
    const description = `${study.decision.kind}: ${study.decision.title}. User flow, annotated screen states and the reasoning behind ${study.project}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}projects/${study.slug}/` }],
    };
  },
  component: CaseStudyPage,
  notFoundComponent: CaseStudyNotFound,
  errorComponent: CaseStudyError,
});

function CaseStudyPage() {
  const { study } = Route.useLoaderData();
  return <CaseStudyView study={study} />;
}

function Fallback({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
        <p className="mt-3 text-muted-foreground">{body}</p>
        <Link
          to="/"
          hash="projects"
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
        >
          See all projects
        </Link>
      </div>
    </div>
  );
}

function CaseStudyNotFound() {
  return <Fallback title="Case study not found" body="That project doesn't have a case study here." />;
}

function CaseStudyError({ error }: ErrorComponentProps) {
  console.error(error);
  return <Fallback title="This case study couldn't load" body="Please go back and try again." />;
}
