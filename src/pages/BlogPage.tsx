import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem, CardHover } from "@/components/MotionWrappers";
import { Page, PageHero } from "@/components/PageBits";
import { posts } from "@/data/posts";

export default function BlogPage() {
  return (
    <Page>
      <PageHero title="Blog" subtitle="Notes on web development." />
      <section className="py-16 bg-background">
        <StaggerContainer className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link to={`/blog/${post.slug}`} className="block group h-full">
                <CardHover className="bg-card rounded-xl p-6 shadow-card hover:shadow-card-hover transition-shadow h-full flex flex-col border-t-4 border-primary">
                  <div className="flex items-center gap-3 mb-4 text-xs">
                    <span className="font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">{post.category}</span>
                    <span className="text-muted-foreground font-mono-data">{post.date} · {post.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt}</p>
                  <span className="inline-flex items-center text-primary text-sm font-medium mt-4">Read article <ArrowRight className="ml-1 h-3 w-3" /></span>
                </CardHover>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>
    </Page>
  );
}
