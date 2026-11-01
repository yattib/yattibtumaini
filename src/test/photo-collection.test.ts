import { describe, expect, it } from "vitest";
import { photoTimestamp, uniqueNewestPhotos } from "../lib/photo-collection";

describe("photo collection rules", () => {
  it("reads dates without requiring a duplicate identity or image URL", () => {
    expect(photoTimestamp({ modifiedAt: "2026-10-21T00:00:00Z" })).toBe(Date.UTC(2026, 9, 21));
    expect(photoTimestamp({})).toBe(0);
  });
  it("removes duplicate photos even when their image URLs differ", () => {
    const result = uniqueNewestPhotos([
      { photoId: "same-shot", image: "original.jpg", takenAt: "2025-01-01T00:00:00Z" },
      { photoId: "same-shot", image: "album.jpg", takenAt: "2025-01-01T00:00:00Z" },
      { photoId: "different-shot", image: "another.jpg", takenAt: "2024-01-01T00:00:00Z" },
    ]);
    expect(result.map((photo) => photo.photoId)).toEqual(["same-shot", "different-shot"]);
  });
  it("puts latest modification dates first, ahead of older captures", () => {
    const result = uniqueNewestPhotos([
      { photoId: "older", image: "older.jpg", modifiedAt: "2026-10-19T00:00:00Z", takenAt: "2026-10-21T00:00:00Z" },
      { photoId: "latest", image: "latest.jpg", modifiedAt: "2026-10-21T00:00:00Z", takenAt: "2024-01-01T00:00:00Z" },
    ]);
    expect(result.map((photo) => photo.photoId)).toEqual(["latest", "older"]);
  });
  it("falls back to capture dates and places undated photos last", () => {
    const result = uniqueNewestPhotos([
      { photoId: "unknown", image: "unknown.jpg" },
      { photoId: "old", image: "old.jpg", takenAt: "2025-09-01T00:00:00Z" },
      { photoId: "new", image: "new.jpg", takenAt: "2026-02-01T00:00:00Z" },
    ]);
    expect(result.map((photo) => photo.photoId)).toEqual(["new", "old", "unknown"]);
  });
});