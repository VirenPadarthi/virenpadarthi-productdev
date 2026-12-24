import { describe, expect, test } from "bun:test";
import { ARCADE_HUB } from "./arcade-hub.ts";
import { PROJECTS } from "../components/portfolio/data.ts";

describe("Arcade Hub verified project facts", () => {
  test("credits a software developer with frontend focus, not a manager or sole owner", () => {
    expect(ARCADE_HUB.role).toBe("Software Developer · Frontend Focus");
    expect(ARCADE_HUB.solution).toContain("one of the developers");
    expect(ARCADE_HUB.solution).toContain("focused primarily on frontend");
  });

  test("records the supplied course and Fall 2026 period", () => {
    expect(ARCADE_HUB.category).toBe("Game Platform · EECS 581");
    expect(ARCADE_HUB.period).toBe("Fall 2026");
  });

  test("does not classify the team project as a live deployment or invent links", () => {
    expect(ARCADE_HUB.status).toBe("Team Project");
    expect(ARCADE_HUB).not.toHaveProperty("demo");
    expect(ARCADE_HUB).not.toHaveProperty("github");
  });

  test("portfolio data includes the same Arcade Hub facts", () => {
    expect(PROJECTS.find((project) => project.name === "Arcade Hub")).toMatchObject(ARCADE_HUB);
  });
});