import { posts } from "@/data/posts";

type Meta = { title: string; description: string };
const name = "Yattib Tumaini";

const pages: Record<string, Meta> = {
  "/": { title: `${name} — Front-end developer in Nairobi`, description: "Nairobi front-end developer and graphic designer. Web projects, design and photography work, CV and contact." },
  "/about": { title: `About — ${name}`, description: "Background, approach and interests of Yattib Tumaini: front-end development, graphic design, photography and media." },
  "/projects": { title: `Work — ${name}`, description: "Websites, graphic design campaigns and photography by Yattib Tumaini." },
  "/photography": { title: `Photography — ${name}`, description: "A collection of photographs by Yattib Tumaini: portraits, landscapes, macro and industrial scenes." },
  "/blog": { title: `Blog — ${name}`, description: "Articles on front-end development, CSS and web performance." },
  "/cv": { title: `CV — ${name}`, description: "Experience, skills, education and projects of Yattib Tumaini." },
  "/contact": { title: `Contact — ${name}`, description: "Get in touch with Yattib Tumaini about websites, graphic design or photography." },
  "/thank-you": { title: `Thank you — ${name}`, description: "Your enquiry draft is ready." },
  "/privacy": { title: `Privacy policy — ${name}`, description: "How this website handles your information." },
  "/terms": { title: `Terms of use — ${name}`, description: "Terms for using this website and its content." },
};

export function pageMeta(pathname: string): Meta {
  if (pages[pathname]) return pages[pathname];
  const post = posts.find((p) => `/blog/${p.slug}` === pathname);
  if (post) return { title: `${post.title} — ${name}`, description: post.excerpt ?? pages["/blog"].description };
  return { title: `Page not found — ${name}`, description: "This page doesn't exist." };
}
