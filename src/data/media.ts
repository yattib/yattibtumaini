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

// Scan all photography images in public/images/photography/
const photoModules = import.meta.glob<string>(
  '/public/images/photography/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}',
  { eager: true, query: '?url', import: 'default' }
);

export const photography: GalleryItem[] = Object.keys(photoModules).map((filePath) => {
  // Get the raw filename without extension
  const fileName = filePath.split('/').pop()?.replace(/\.[^/.]+$/, '') || 'Photograph';
  
  // Format into a readable title (e.g., replaces hyphens/underscores with spaces)
  const cleanTitle = decodeURIComponent(fileName).replace(/[-_]/g, ' ');

  return {
    title: cleanTitle.charAt(0).toUpperCase() + cleanTitle.slice(1),
    caption: 'Photography · Portfolio',
    image: filePath.replace('/public', ''), // Resolves to /images/photography/...
  };
});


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
