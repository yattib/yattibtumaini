import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Linkedin, Link2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { FadeUp } from "@/components/MotionWrappers";
import { Page } from "@/components/PageBits";
import { posts } from "@/data/posts";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-center">
        <div>
          <h1 className="text-2xl font-bold text-foreground mb-4">Article not found</h1>
          <Button asChild><Link to="/blog"><ArrowLeft className="mr-2 h-4 w-4" /> Back to blog</Link></Button>
        </div>
      </div>
    );
  }

  const more = posts.filter((p) => p.slug !== slug);
  const url = typeof window !== "undefined" ? window.location.href : "";

  return (
    <Page>
      <section className="bg-hero py-16 lg:py-20">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link to="/blog" className="inline-flex items-center text-primary-foreground/70 hover:text-primary-foreground text-sm mb-4 transition-colors">
            <ArrowLeft className="mr-1 h-4 w-4" /> All articles
          </Link>
          <div className="flex items-center gap-3 mb-4 text-sm">
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/25 text-primary-foreground">{post.category}</span>
            <span className="text-primary-foreground/60 font-mono-data">{post.date} · {post.readTime}</span>
          </div>
          <h1 className="text-2xl lg:text-4xl font-extrabold text-primary-foreground tracking-tighter">{post.title}</h1>
        </div>
      </section>

      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <FadeUp>
            <article className="article bg-card rounded-xl p-8 lg:p-10 shadow-card" dangerouslySetInnerHTML={{ __html: post.html }} />
          </FadeUp>

          <div className="mt-8 bg-card rounded-xl p-6 shadow-card flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-12 w-12 rounded-full bg-primary text-primary-foreground font-bold flex items-center justify-center">YT</span>
              <div>
                <p className="font-semibold text-foreground">Yattib Tumaini</p>
                <p className="text-sm text-muted-foreground">Front-end developer in Nairobi, Kenya. <Link to="/about" className="text-primary hover:underline">About me</Link></p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" asChild>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`} target="_blank" rel="noreferrer"><Linkedin className="h-4 w-4 mr-1" /> Share</a>
              </Button>
              <Button variant="outline" size="sm" asChild>
                <a href={`https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noreferrer">Share on X</a>
              </Button>
              <Button variant="outline" size="sm" onClick={() => { navigator.clipboard.writeText(url); toast.success("Link copied"); }}>
                <Link2 className="h-4 w-4 mr-1" /> Copy link
              </Button>
            </div>
          </div>

          <h2 className="text-xl font-bold text-foreground mt-12 mb-4">More articles</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {more.map((p) => (
              <Link key={p.slug} to={`/blog/${p.slug}`} className="bg-card rounded-lg p-5 shadow-card hover:shadow-card-hover transition-shadow group">
                <p className="text-xs text-primary font-medium mb-1">{p.category}</p>
                <p className="font-medium text-foreground group-hover:text-primary transition-colors">{p.title}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
