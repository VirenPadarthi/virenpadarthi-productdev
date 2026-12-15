import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Experience } from "@/components/portfolio/Experience";
import { Resume } from "@/components/portfolio/Resume";
import { Contact, Footer } from "@/components/portfolio/Contact";

const TITLE = "Viren Padarthi — Product Builder & CS Student";
const DESCRIPTION =
  "Computer Science student at the University of Kansas working across product design, front-end development and applied AI. Selected projects, experience and resume.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Viren Padarthi",
          jobTitle: "Computer Science Student & Product Builder",
          email: "mailto:v216p014@ku.edu",
          alumniOf: "University of Kansas",
          url: "/",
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
