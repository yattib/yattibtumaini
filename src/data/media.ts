const heroPortrait = "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80";
const heroDesk = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80";

const photoUrls = {
  portrait: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  goldenHour: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  canopy: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=900&q=80",
  macro: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
  industrial: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80",
  evening: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  effects: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
  july: "https://images.unsplash.com/photo-1521295121783-8a321d551ad2?auto=format&fit=crop&w=900&q=80",
  june: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  wa7: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80",
  title: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
};

const campaignUrls = {
  c0_0: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  c0_1: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  c0_2: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80",
  c0_3: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  c0_4: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
  c0_5: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
  c0_6: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  c0_7: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  c1_0: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80",
  c1_1: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
  c1_2: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=80",
  c1_3: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=900&q=80",
  c1_4: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
  c1_5: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
  c1_6: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80",
  c2_0: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=900&q=80",
  c2_1: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
  c2_2: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
  c2_3: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80",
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
];

export const designCampaigns = [
  { company: "Mwewe Cleaning & Fumigation Services", items: [
    { title: "Carpet transformation", caption: "Social media campaign design", image: campaignUrls.c0_0 },
    { title: "Fresh spaces", caption: "Social media campaign design", image: campaignUrls.c0_1 },
    { title: "Air freshener spotlight", caption: "Social media campaign design", image: campaignUrls.c0_2 },
    { title: "Office cleaning", caption: "Social media campaign design", image: campaignUrls.c0_3 },
    { title: "Cockroach control", caption: "Social media campaign design", image: campaignUrls.c0_4 },
    { title: "Window cleaning", caption: "Social media campaign design", image: campaignUrls.c0_5 },
    { title: "Post-construction cleaning", caption: "Social media campaign design", image: campaignUrls.c0_6 },
    { title: "After the party", caption: "Social media campaign design", image: campaignUrls.c0_7 },
  ] },
  { company: "PinPoint Hygiene Services Ltd", items: [
    { title: "Event essentials", caption: "Social media campaign design", image: campaignUrls.c1_0 },
    { title: "Ant control", caption: "Social media campaign design", image: campaignUrls.c1_1 },
    { title: "Wedding restroom services", caption: "Social media campaign design", image: campaignUrls.c1_2 },
    { title: "From stain to sparkle", caption: "Social media campaign design", image: campaignUrls.c1_3 },
    { title: "A fresh start", caption: "Social media campaign design", image: campaignUrls.c1_4 },
    { title: "Carpet care", caption: "Social media campaign design", image: campaignUrls.c1_5 },
    { title: "No pests, no stress", caption: "Social media campaign design", image: campaignUrls.c1_6 },
  ] },
  { company: "Trinitas International School", items: [
    { title: "Enjoy your weekend", caption: "Social media campaign design", image: campaignUrls.c2_0 },
    { title: "Play, learn, grow", caption: "Social media campaign design", image: campaignUrls.c2_1 },
    { title: "Confidence beyond academics", caption: "Social media campaign design", image: campaignUrls.c2_2 },
    { title: "Developing STEM skills", caption: "Social media campaign design", image: campaignUrls.c2_3 },
  ] },
];

export const photographyAlbum = "https://www.instagram.com/yattib_tumaini/";

export const albumPhotos: GalleryItem[] = [];
export const allPhotos = photography;
export const featuredPhotos = photography.slice(0, 8);
