const heroPortrait = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80";
const heroDesk = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80";

const photoUrls = {
  portrait: "images/photography/image%20(15).jpg",
  goldenHour: "images/photography/image%20(12).jpg",
  canopy: "images/photography/PSX_20261022_141653.jpg",
  macro: "images/photography/image%20(18).jpg",
  industrial: "images/photography/image%20(35).jpg",
  evening: "images/photography/image%20(10).jpg",
  effects: "images/photography/image.jpg",
  july: "images/photography/image%20(24).jpg",
  june: "images/photography/image%20(17).jpg",
  wa7: "images/photography/image%20(13).jpg",
  title: "images/photography/image%20(15).jpg",
  sunset: "images/photography/image%20(19).jpg",
  title: "images/photography/image%20(6).jpg",
  title: "images/photography/image%20(36).jpg",
  title: "images/photography/image%20(34).jpg",
  title: "images/photography/image%20(26).jpg",
  title: "images/photography/image%20(27).jpg",
  title: "images/photography/image%20(25).jpg",
  title: "images/photography/image%20(31).jpg",
  title: "images/photography/IMG-20220204-WA0026.jpg",
  title: "images/photography/IMG-20220204-WA0037.jpg",
  title: "images/photography/IMG-20220205-WA0003.jpg",
  title: "images/photography/image%20(7).jpg",
  title: "images/photography/image%20(8).jpg",
  title: "images/photography/image%20(20).jpg",
  title: "images/photography/image%20(21).jpg",
  title: "images/photography/image%20(22).jpg",
title: "images/photography/image%20(33).jpg",
  title: "images/photography/image%20(32).jpg",
title: "images/photography/image%20(9).jpg",
title: "images/photography/20250530_181616-EFFECTS.jpg",
title: "images/photography/image%20(23).jpg",
title: "images/photography/image%20(14).jpg",
title: "images/photography/20260328_185030.jpg",
title: "images/photography/BeautyPlus_20221130204635681_save.jpg",
title: "images/photography/image%20(2).jpg",
title: "images/photography/image%20(11).jpg",
title: "images/photography/image%20(3).jpg",
title: "images/photography/IMG-20220501-WA0017.jpg",
title: "images/photography/IMG-20220501-WA0019.jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
title: "images/photography/image%20(19).jpg",
  title: "images/photography/image%20(19).jpg",
};

const campaignUrls = {
  c0_0: "images/mwewe/12022026.1.jpg",
  c0_1: "images/mwewe/06022026.jpg",
  c0_2: "images/mwewe/10022026.jpg",
  c0_3: "images/mwewe/04022026.jpg",
  c0_4: "images/mwewe/30012026.jpg",
  c0_5: "images/mwewe/28012026.1.jpg",
  c0_6: "images/mwewe/29012026.1.jpg",
  c0_7: "images/mwewe/27012026.jpg",
  c1_0: "images/pinpoint/26012026.jpg",
  c1_1: "images/pinpoint/05022026.jpg",
  c1_2: "images/pinpoint/06022026.1.jpg",
  c1_3: "images/pinpoint/12022026.jpg",
  c1_4: "images/pinpoint/28012026.jpg",
  c1_5: "images/pinpoint/27012026-2.jpg",
  c1_6: "images/pinpoint/10022026-2.jpg",
  c2_0: "images/trinitas/28012026.jpg",
  c2_1: "images/trinitas/27012026.jpg",
  c2_2: "images/trinitas/10022026.jpg",
  c2_3: "images/trinitas/06022026.jpg",
};

export const heroMedia = { portrait: heroPortrait, desk: heroDesk };

export type GalleryItem = { title: string; caption: string; image: string; photoId?: string; takenAt?: string; modifiedAt?: string; width?: number; height?: number };

export const photography: GalleryItem[] = [
  { title: "In the moment", caption: "Outdoor portrait · Nairobi", image: photoUrls.portrait },
  { title: "The last light", caption: "Golden-hour silhouettes", image: photoUrls.goldenHour },
  { title: "Under the canopy", caption: "Light and greenery on campus", image: photoUrls.canopy },
  { title: "Small worlds", caption: "A closer look at nature", image: photoUrls.macro },
  { title: "Steel & sky", caption: "Industrial form under dramatic clouds", image: photoUrls.industrial },
  { title: "Evening tones", caption: "Colour and calm at dusk", image: photoUrls.evening },
  { title: "In another light", caption: "Playing with effects and mood", image: photoUrls.effects },
  { title: "Open air", caption: "A quiet moment outdoors", image: photoUrls.july },
  { title: "Still frame", caption: "Everyday scenes, seen slowly", image: photoUrls.june },
  { title: "Second take", caption: "Industrial form, revisited", image: photoUrls.wa7 },
  { title: "Title shot", caption: "A frame worth keeping", image: photoUrls.title },
  { title: "beauiful sky", caption: "A frame worth keeping", image: photoUrls.sunset },
];

export const designCampaigns = [
  { company: "Mwewe Cleaning & Fumigation Services", items: [
    { title: "Fresh spaces", caption: "Social media campaign design", image: campaignUrls.c0_0 },
    { title: "After the party", caption: "Social media campaign design", image: campaignUrls.c0_1 },
    { title: "Carpet transformation", caption: "Social media campaign design", image: campaignUrls.c0_2 },
    { title: "Post-construction cleaning", caption: "Social media campaign design", image: campaignUrls.c0_3 },
    { title: "Cockroach control", caption: "Social media campaign design", image: campaignUrls.c0_4 },
    { title: "Air freshener spotlight", caption: "Social media campaign design", image: campaignUrls.c0_5 },
    { title: "Office cleaning", caption: "Social media campaign design", image: campaignUrls.c0_6 },
    { title: "Window cleaning", caption: "Social media campaign design", image: campaignUrls.c0_7 },
  ] },
  { company: "PinPoint Hygiene Services Ltd", items: [
    { title: "A fresh start", caption: "Social media campaign design", image: campaignUrls.c1_0 },
    { title: "Wedding restroom services", caption: "Social media campaign design", image: campaignUrls.c1_1 },
    { title: "From stain to sparkle", caption: "Social media campaign design", image: campaignUrls.c1_2 },
    { title: "Event essentials", caption: "Social media campaign design", image: campaignUrls.c1_3 },
    { title: "Carpet care", caption: "Social media campaign design", image: campaignUrls.c1_4 },
    { title: "No pests, no stress", caption: "Social media campaign design", image: campaignUrls.c1_5 },
    { title: "Ant control", caption: "Social media campaign design", image: campaignUrls.c1_6 },
  ] },
  { company: "Trinitas International School", items: [
    { title: "Developing STEM skills", caption: "Social media campaign design", image: campaignUrls.c2_0 },
    { title: "Confidence beyond academics", caption: "Social media campaign design", image: campaignUrls.c2_1 },
    { title: "Play, learn, grow", caption: "Social media campaign design", image: campaignUrls.c2_2 },
    { title: "Enjoy your weekend", caption: "Social media campaign design", image: campaignUrls.c2_3 },
  ] },
];

export const photographyAlbum = "https://www.instagram.com/yattib_tumaini/";

export const albumPhotos: GalleryItem[] = [];
export const allPhotos = photography;
export const featuredPhotos = photography.slice(0, 8);
