import { describe, expect, it } from "vitest";
import { enquiryMailto, isEnquiryValid } from "../data/contact";
import { experience, profile, projects } from "../data/site";
import { designCampaigns, photography, photographyAlbum } from "../data/media";

const enquiry = { name: "Sample Person", email: "sample@example.com", need: "Graphic design", budget: "Under $100", message: "A campaign poster enquiry." };
describe("Portfolio requirements", () => {
  it("requires a real service selection before an enquiry can proceed", () => {
    expect(isEnquiryValid({ ...enquiry, need: "" })).toBe(false);
    expect(isEnquiryValid(enquiry)).toBe(true);
  });
  it("directs enquiries to the user's specified email", () => {
    expect(enquiryMailto(enquiry, profile.email)).toMatch(/^mailto:tumainiyattib@gmail\.com\?/);
  });
  it("records the exact internship period", () => {
    expect([experience.company, experience.start, experience.end]).toEqual(["RichlyRich Limited", "2025-09", "2026-02"]);
  });
  it("features the full photograph collection with the specified album", () => {
    expect(photography).toHaveLength(11);
    expect(photographyAlbum).toBe("https://photos.app.goo.gl/jwSsjLg1sp9NGRuAA");
  });
  it("preserves each company's supplied design group", () => {
    expect(designCampaigns.map((campaign) => campaign.items.length)).toEqual([8, 7, 4]);
  });
  it("distinguishes the portfolio from three practice company websites", () => {
    expect(projects.filter((project) => project.isPractice).map((project) => project.name)).toEqual(["Estate Masters", "Estate Masters Dashboard", "FreeDrop"]);
    expect(projects.find((project) => project.name === "Yattib Tumaini Portfolio")?.isPractice).toBe(false);
  });
});
import { enquiryErrors } from "@/data/contact";
import { pageMeta } from "@/data/meta";
describe("production checklist", () => {
  const ok = { name: "A", email: "a@b.co", need: "Website", budget: "Under $100", message: "I need a new site" };
  it("valid enquiry has no errors", () => expect(enquiryErrors(ok)).toEqual({}));
  it("flags a bad email", () => expect(enquiryErrors({ ...ok, email: "nope" }).email).toBeDefined());
  it("each page has its own title", () => expect(pageMeta("/cv").title).not.toBe(pageMeta("/").title));
});

import { albumPhotos, allPhotos } from "@/data/media";
describe("photography page", () => {
  it("includes all 55 album photos", () => expect(albumPhotos).toHaveLength(55));
  it("shows curated shots plus the album", () => expect(allPhotos).toHaveLength(66));
});
