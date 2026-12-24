import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Resume } from "@/components/portfolio/Resume";
import { Contact, Footer } from "@/components/portfolio/Contact";
import { SITE_URL } from "@/lib/site";

const TITLE = "Viren Padarthi — Product Builder & CS Student";
const DESCRIPTION =
  "Computer and Information Sciences junior at the University of Kansas focused on business systems, product design, AI-enabled workflows and software testing. Selected projects, experience and resume.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Viren Padarthi",
          jobTitle: "Computer and Information Sciences Student & Product Builder",
          email: "mailto:v216p014@ku.edu",
          alumniOf: "University of Kansas",
          url: SITE_URL,
          sameAs: [
            "https://github.com/VirenPadarthi",
            "https://www.linkedin.com/in/viren-padarthi-342632278/",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
        <Resume />
      </main>
      <Footer />
    </div>
  );
}
