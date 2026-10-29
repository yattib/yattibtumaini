const heroPortrait = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80";
const heroDesk = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80";

const campaignUrls = {
  c0_0: "/images/mwewe/12022026.1.jpg",
  c0_1: "/images/mwewe/06022026.jpg",
  c0_2: "/images/mwewe/10022026.jpg",
  c0_3: "/images/mwewe/04022026.jpg",
  c0_4: "/images/mwewe/30012026.jpg",
  c0_5: "/images/mwewe/28012026.1.jpg",
  c0_6: "/images/mwewe/29012026.1.jpg",
  c0_7: "/images/mwewe/27012026.jpg",
  c1_0: "/images/pinpoint/26012026.jpg",
  c1_1: "/images/pinpoint/05022026.jpg",
  c1_2: "/images/pinpoint/06022026.1.jpg",
  c1_3: "/images/pinpoint/12022026.jpg",
  c1_4: "/images/pinpoint/28012026.jpg",
  c1_5: "/images/pinpoint/27012026-2.jpg",
  c1_6: "/images/pinpoint/10022026-2.jpg",
  c2_0: "/images/trinitas/28012026.jpg",
  c2_1: "/images/trinitas/27012026.jpg",
  c2_2: "/images/trinitas/10022026.jpg",
  c2_3: "/images/trinitas/06022026.jpg",
};

export const heroMedia = { portrait: heroPortrait, desk: heroDesk };

export type GalleryItem = {
  title: string;
  caption: string;
  image: string;
  photoId?: string;
  takenAt?: string;
  modifiedAt?: string;
  width?: number;
  height?: number;
};

export const photography: GalleryItem[] = [
  { title: "In the moment", caption: "Outdoor portrait · Nairobi", image: "/images/photography/image%20(15).jpg" },
  { title: "The last light", caption: "Golden-hour silhouettes", image: "/images/photography/image%20(12).jpg" },
  { title: "Under the canopy", caption: "Light and greenery on campus", image: "/images/photography/PSX_20261022_141653.jpg" },
  { title: "Small worlds", caption: "A closer look at nature", image: "/images/photography/image%20(18).jpg" },
  { title: "Steel & sky", caption: "Industrial form under dramatic clouds", image: "/images/photography/image%20(35).jpg" },
  { title: "Evening tones", caption: "Colour and calm at dusk", image: "/images/photography/image%20(10).jpg" },
  { title: "In another light", caption: "Playing with effects and mood", image: "/images/photography/image.jpg" },
  { title: "Open air", caption: "A quiet moment outdoors", image: "/images/photography/image%20(24).jpg" },
  { title: "Still frame", caption: "Everyday scenes, seen slowly", image: "/images/photography/image%20(17).jpg" },
  { title: "Second take", caption: "Industrial form, revisited", image: "/images/photography/image%20(13).jpg" },
  { title: "Title shot", caption: "A frame worth keeping", image: "/images/photography/image%20(16).jpg" },
  { title: "Beautiful sky", caption: "Dusk colors in horizon", image: "/images/photography/image%20(19).jpg" },
  { title: "Tonal effects", caption: "Experimental tones and contrast", image: "/images/photography/20250530_181616-EFFECTS.jpg" },
  { title: "Sunset glow", caption: "Warm light on the horizon", image: "/images/photography/20260328_185030.jpg" },
  { title: "Portrait study I", caption: "Indoor studio lighting", image: "/images/photography/BeautyPlus_20221130204635681_save.jpg" },
  { title: "Portrait study II", caption: "Atmospheric portraiture", image: "/images/photography/BeautyPlus_20221130220659058_save.jpg" },
  { title: "Captured moment I", caption: "Street and urban life", image: "/images/photography/IMG-20220204-WA0026.jpg" },
  { title: "Captured moment II", caption: "Candid composition", image: "/images/photography/IMG-20220204-WA0037.jpg" },
  { title: "Campus vignette", caption: "Light cutting through architecture", image: "/images/photography/IMG-20220205-WA0003.jpg" },
  { title: "Field tones I", caption: "Natural textures and lines", image: "/images/photography/IMG-20220501-WA0017.jpg" },
  { title: "Field tones II", caption: "Outdoor perspective", image: "/images/photography/IMG-20220501-WA0019.jpg" },
  { title: "Field tones III", caption: "Subtle daylight accents", image: "/images/photography/IMG-20220501-WA0020.jpg" },
  { title: "Midday contrast", caption: "Sunlight and shadows", image: "/images/photography/IMG-20220506-WA0000.jpg" },
  { title: "Morning mist", caption: "Soft daylight capture", image: "/images/photography/IMG-20220508-WA0001.jpg" },
  { title: "Reflections", caption: "Surfaces and ambient light", image: "/images/photography/image%20(2).jpg" },
  { title: "Focus point", caption: "Depth of field exploration", image: "/images/photography/image%20(3).jpg" },
  { title: "Quiet street", caption: "Everyday geometry", image: "/images/photography/image%20(4).jpg" },
  { title: "Green silhouette", caption: "Botanical contours", image: "/images/photography/image%20(5).jpg" },
  { title: "High contrast", caption: "Bold shadows and light", image: "/images/photography/image%20(6).jpg" },
  { title: "Skyline perspective", caption: "Urban horizon", image: "/images/photography/image%20(7).jpg" },
  { title: "Golden leaves", caption: "Warm afternoon palette", image: "/images/photography/image%20(8).jpg" },
  { title: "Shadow play", caption: "Abstract natural patterns", image: "/images/photography/image%20(9).jpg" },
  { title: "Vibrant hues", caption: "Color study outdoors", image: "/images/photography/image%20(11).jpg" },
  { title: "Macro texture", caption: "Close-up flora details", image: "/images/photography/image%20(14).jpg" },
  { title: "Dusk perspective", caption: "Fading light across scenery", image: "/images/photography/image%20(20).jpg" },
  { title: "Atmosphere", caption: "Ambient evening tones", image: "/images/photography/image%20(21).jpg" },
  { title: "Cool shadows", caption: "Twilight color balance", image: "/images/photography/image%20(22).jpg" },
  { title: "Golden glow", caption: "Sun flares and warmth", image: "/images/photography/image%20(23).jpg" },
  { title: "Clear horizon", caption: "Open expanse", image: "/images/photography/image%20(28).jpg" },
  { title: "Soft radiance", caption: "Diffused sunlight", image: "/images/photography/image%20(31).jpg" },
  { title: "Dappled light", caption: "Sun through trees", image: "/images/photography/image%20(32).jpg" },
  { title: "Contour study", caption: "Angles and edges", image: "/images/photography/image%20(33).jpg" },
  { title: "Minimal frame", caption: "Simplicity in composition", image: "/images/photography/image%20(34).jpg" },
  { title: "Distant view", caption: "Wide landscape perspective", image: "/images/photography/image%20(36).jpg" },
];

export const designCampaigns = [
  {
    company: "Mwewe Cleaning & Fumigation Services",
    items: [
      { title: "Fresh spaces", caption: "Social media campaign design", image: campaignUrls.c0_0 },
      { title: "After the party", caption: "Social media campaign design", image: campaignUrls.c0_1 },
      { title: "Carpet transformation", caption: "Social media campaign design", image: campaignUrls.c0_2 },
      { title: "Post-construction cleaning", caption: "Social media campaign design", image: campaignUrls.c0_3 },
      { title: "Cockroach control", caption: "Social media campaign design", image: campaignUrls.c0_4 },
      { title: "Air freshener spotlight", caption: "Social media campaign design", image: campaignUrls.c0_5 },
      { title: "Office cleaning", caption: "Social media campaign design", image: campaignUrls.c0_6 },
      { title: "Window cleaning", caption: "Social media campaign design", image: campaignUrls.c0_7 },
    ],
  },
  {
    company: "PinPoint Hygiene Services Ltd",
    items: [
      { title: "A fresh start", caption: "Social media campaign design", image: campaignUrls.c1_0 },
      { title: "Wedding restroom services", caption: "Social media campaign design", image: campaignUrls.c1_1 },
      { title: "From stain to sparkle", caption: "Social media campaign design", image: campaignUrls.c1_2 },
      { title: "Event essentials", caption: "Social media campaign design", image: campaignUrls.c1_3 },
      { title: "Carpet care", caption: "Social media campaign design", image: campaignUrls.c1_4 },
      { title: "No pests, no stress", caption: "Social media campaign design", image: campaignUrls.c1_5 },
      { title: "Ant control", caption: "Social media campaign design", image: campaignUrls.c1_6 },
    ],
  },
  {
    company: "Trinitas International School",
    items: [
      { title: "Developing STEM skills", caption: "Social media campaign design", image: campaignUrls.c2_0 },
      { title: "Confidence beyond academics", caption: "Social media campaign design", image: campaignUrls.c2_1 },
      { title: "Play, learn, grow", caption: "Social media campaign design", image: campaignUrls.c2_2 },
      { title: "Enjoy your weekend", caption: "Social media campaign design", image: campaignUrls.c2_3 },
    ],
  },
];

export const photographyAlbum = "https://www.instagram.com/yattib_tumaini/";

export const albumPhotos: GalleryItem[] = [];
export const allPhotos = photography;
export const featuredPhotos = photography.slice(0, 8);
