export type DatedPhoto = {
  image: string;
  photoId: string;
  modifiedAt?: string;
  takenAt?: string;
};

/** Prefer a source modification date; otherwise use the source photo date. */
export function photoTimestamp(photo: Pick<DatedPhoto, "modifiedAt" | "takenAt">): number {
  for (const date of [photo.modifiedAt, photo.takenAt]) {
    if (!date) continue;
    const timestamp = Date.parse(date);
    if (Number.isFinite(timestamp)) return timestamp;
  }
  return 0;
}

/** Duplicate identities are assigned during import, comparing the actual images. */
export function uniqueNewestPhotos<T extends DatedPhoto>(photos: readonly T[]): T[] {
  const unique = new Map<string, T>();
  for (const photo of photos) {
    const existing = unique.get(photo.photoId);
    if (!existing || photoTimestamp(photo) > photoTimestamp(existing)) {
      unique.set(photo.photoId, photo);
    }
  }
  return [...unique.values()].sort((a, b) => photoTimestamp(b) - photoTimestamp(a));
}