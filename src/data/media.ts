import portrait from "@/assets/Image2.jpg.asset.json";
import desk from "@/assets/lee-campbell-DtDlVpy-vvQ-unsplash.jpg.asset.json";
import photoPortrait from "@/assets/PSX_20250815_153645.jpg.asset.json";
import goldenHour from "@/assets/PSX_20250825_203322_1.jpg.asset.json";
import canopy from "@/assets/20241121_081739~2.jpg.asset.json";
import macro from "@/assets/20241007_150933.jpg.asset.json";
import industrial from "@/assets/IMG-20230420-WA0006.jpg.asset.json";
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

export const heroMedia = { portrait: portrait.url, desk: desk.url };
export const photographyAlbum = "https://photos.app.goo.gl/jwSsjLg1sp9NGRuAA";
export type GalleryItem = { title: string; caption: string; image: string };
export const photography: GalleryItem[] = [
  { title: "In the moment", caption: "Outdoor portrait · Nairobi", image: photoPortrait.url },
  { title: "The last light", caption: "Golden-hour silhouettes", image: goldenHour.url },
  { title: "Under the canopy", caption: "Light and greenery on campus", image: canopy.url },
  { title: "Small worlds", caption: "A closer look at nature", image: macro.url },
  { title: "Steel & sky", caption: "Industrial form under dramatic clouds", image: industrial.url },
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
