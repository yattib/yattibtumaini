import portrait from "@/assets/Image2.jpg.asset.json";
import desk from "@/assets/lee-campbell-DtDlVpy-vvQ-unsplash.jpg.asset.json";
import photoPortrait from "@/assets/PSX_20250815_153645.jpg.asset.json";
import goldenHour from "@/assets/PSX_20250825_203322_1.jpg.asset.json";
import canopy from "@/assets/20241121_081739~2.jpg.asset.json";
import macro from "@/assets/20241007_150933.jpg.asset.json";
import industrial from "@/assets/IMG-20230420-WA0006.jpg.asset.json";
import photoEvening from "@/assets/20250505_184626.jpg.asset.json";
import photoEffects from "@/assets/20250530_181616-EFFECTS.jpg.asset.json";
import photoJuly from "@/assets/20250721_132620.jpg.asset.json";
import photoJune from "@/assets/20260615_095831.jpg.asset.json";
import photoWa7 from "@/assets/IMG-20230420-WA0007.jpg.asset.json";
import photoTitle from "@/assets/Title.jpg.asset.json";
import campaign0_0 from "@/assets/10022026.jpg.asset.json";
import campaign0_1 from "@/assets/12022026.1.jpg.asset.json";
import campaign0_2 from "@/assets/28012026.1.jpg.asset.json";
import campaign0_3 from "@/assets/29012026.1.jpg.asset.json";
import campaign0_4 from "@/assets/30012026.jpg.asset.json";
import campaign0_5 from "@/assets/27012026.jpg.asset.json";
import campaign0_6 from "@/assets/04022026.jpg.asset.json";
import campaign0_7 from "@/assets/06022026.jpg.asset.json";
import campaign1_0 from "@/assets/12022026.jpg.asset.json";
import campaign1_1 from "@/assets/10022026-2.jpg.asset.json";
import campaign1_2 from "@/assets/05022026.jpg.asset.json";
import campaign1_3 from "@/assets/06022026.1.jpg.asset.json";
import campaign1_4 from "@/assets/26012026.jpg.asset.json";
import campaign1_5 from "@/assets/28012026.jpg.asset.json";
import campaign1_6 from "@/assets/27012026-2.jpg.asset.json";
import campaign2_0 from "@/assets/06022026-2.jpg.asset.json";
import campaign2_1 from "@/assets/10022026-3.jpg.asset.json";
import campaign2_2 from "@/assets/27012026-3.jpg.asset.json";
import campaign2_3 from "@/assets/28012026-2.jpg.asset.json";
import albumAssets from "@/assets/album-photos.assets.json";
import photoImport from "@/data/photo-import.json";
import { uniqueNewestPhotos } from "@/lib/photo-collection";

export const heroMedia = { portrait: portrait.url, desk: desk.url };
export const photographyAlbum = "https://photos.app.goo.gl/jwSsjLg1sp9NGRuAA";
export type GalleryItem = { title: string; caption: string; image: string; photoId?: string; takenAt?: string; modifiedAt?: string; width?: number; height?: number };
export const photography: GalleryItem[] = [
  { title: "In the moment", caption: "Outdoor portrait · Nairobi", image: photoPortrait.url },
  { title: "The last light", caption: "Golden-hour silhouettes", image: goldenHour.url },
  { title: "Under the canopy", caption: "Light and greenery on campus", image: canopy.url },
  { title: "Small worlds", caption: "A closer look at nature", image: macro.url },
  { title: "Steel & sky", caption: "Industrial form under dramatic clouds", image: industrial.url },
  { title: "Evening tones", caption: "Colour and calm at dusk", image: photoEvening.url },
  { title: "In another light", caption: "Playing with effects and mood", image: photoEffects.url },
  { title: "Open air", caption: "A quiet moment outdoors", image: photoJuly.url },
  { title: "Still frame", caption: "Everyday scenes, seen slowly", image: photoJune.url },
  { title: "Second take", caption: "Industrial form, revisited", image: photoWa7.url },
  { title: "Title shot", caption: "A frame worth keeping", image: photoTitle.url },
];
export const designCampaigns = [
  { company: "Mwewe Cleaning & Fumigation Services", items: [
    { title: "Carpet transformation", caption: "Social media campaign design", image: campaign0_0.url },
    { title: "Fresh spaces", caption: "Social media campaign design", image: campaign0_1.url },
    { title: "Air freshener spotlight", caption: "Social media campaign design", image: campaign0_2.url },
    { title: "Office cleaning", caption: "Social media campaign design", image: campaign0_3.url },
    { title: "Cockroach control", caption: "Social media campaign design", image: campaign0_4.url },
    { title: "Window cleaning", caption: "Social media campaign design", image: campaign0_5.url },
    { title: "Post-construction cleaning", caption: "Social media campaign design", image: campaign0_6.url },
    { title: "After the party", caption: "Social media campaign design", image: campaign0_7.url },
  ] },
  { company: "PinPoint Hygiene Services Ltd", items: [
    { title: "Event essentials", caption: "Social media campaign design", image: campaign1_0.url },
    { title: "Ant control", caption: "Social media campaign design", image: campaign1_1.url },
    { title: "Wedding restroom services", caption: "Social media campaign design", image: campaign1_2.url },
    { title: "From stain to sparkle", caption: "Social media campaign design", image: campaign1_3.url },
    { title: "A fresh start", caption: "Social media campaign design", image: campaign1_4.url },
    { title: "Carpet care", caption: "Social media campaign design", image: campaign1_5.url },
    { title: "No pests, no stress", caption: "Social media campaign design", image: campaign1_6.url },
  ] },
  { company: "Trinitas International School", items: [
    { title: "Enjoy your weekend", caption: "Social media campaign design", image: campaign2_0.url },
    { title: "Play, learn, grow", caption: "Social media campaign design", image: campaign2_1.url },
    { title: "Confidence beyond academics", caption: "Social media campaign design", image: campaign2_2.url },
    { title: "Developing STEM skills", caption: "Social media campaign design", image: campaign2_3.url },
  ] },
];

/** Source metadata is separate from asset registration dates. */
export const albumPhotos = albumAssets.flatMap((asset, index) => {
  const metadata = photoImport.photos[index];
  if (!metadata) return [];
  return [{ ...metadata, caption: "From the photography album", image: asset.url }];
});
const curatedAssets = [photoPortrait, goldenHour, canopy, macro, industrial, photoEvening, photoEffects, photoJuly, photoJune, photoWa7, photoTitle];
const matches: Record<string, { photoId: string; takenAt: string }> = photoImport.curatedMatches;
const curatedPhotos = photography.flatMap((photo, index) => {
  const asset = curatedAssets[index];
  if (!asset) return [];
  const match = matches[asset.original_filename];
  const date = asset.original_filename.match(/(?:PSX_)?(\d{4})(\d{2})(\d{2})_(\d{2})(\d{2})(\d{2})/);
  const takenAt = date ? `${date[1]}-${date[2]}-${date[3]}T${date[4]}:${date[5]}:${date[6]}+03:00` : undefined;
  return [{ ...photo, photoId: match?.photoId ?? `curated:${asset.original_filename}`, takenAt: match?.takenAt ?? takenAt }];
});
/** Album versions take precedence; chat-only shots remain without duplicate copies. */
export const allPhotos = uniqueNewestPhotos([...albumPhotos, ...curatedPhotos]);
export const featuredPhotos = allPhotos.slice(0, 8);
