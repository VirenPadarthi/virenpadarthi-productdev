import { describe, expect, test } from "bun:test";
import { CASE_STUDIES, PROJECT_ORDER, caseStudyForProject, inFeaturedOrder } from "./case-studies.ts";
import { EXPERIENCE, PROJECTS } from "../components/portfolio/data.ts";

describe("project order", () => {
  test("FlyBack leads and Schooler is second", () => {
    expect(PROJECTS.map((p) => p.name).slice(0, 2)).toEqual(["FlyBack", "Schooler"]);
  });

  test("ordering keeps every project", () => {
    const names = ["Who's Dat!", "TAXXY", "Schooler", "FlyBack", "Arcade Hub"].map((name) => ({ name }));
    expect(inFeaturedOrder(names).map((p) => p.name)).toEqual([...PROJECT_ORDER]);
  });
});

describe("case studies", () => {
  test("every project has one, with a flow, 3–4 screen states and one decision", () => {
    for (const project of PROJECTS) {
      const study = caseStudyForProject(project.name);
      expect(study).toBeDefined();
      expect(study.flow.length).toBeGreaterThanOrEqual(3);
      expect(study.screens.length).toBeGreaterThanOrEqual(3);
      expect(study.screens.length).toBeLessThanOrEqual(4);
      expect(study.decision.chosen.length).toBeGreaterThan(0);
    }
    expect(CASE_STUDIES.length).toBe(PROJECTS.length);
  });

  test("FlyBack separates airport ops, employee portal and passenger", () => {
    expect(caseStudyForProject("FlyBack").matrix.columns).toEqual([
      "Airport ops",
      "Employee portal",
      "Passenger",
    ]);
  });

  test("screen states include an error state and a review screen for every project", () => {
    for (const study of CASE_STUDIES) {
      const kinds = study.screens.map((s) => s.kind);
      expect(kinds).toContain("error");
      expect(kinds).toContain("review");
    }
  });
});

describe("experience", () => {
  test("only the KU Memorial Union Crew Lead role is listed", () => {
    expect(EXPERIENCE.map((e) => e.role)).toEqual(["Crew Lead"]);
  });
});
