import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Monitor, Palette, Camera, Clapperboard, GitBranch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeUp, StaggerContainer, StaggerItem, CardHover } from "@/components/MotionWrappers";
import { Page, ContactCta } from "@/components/PageBits";
import { projects, skills, practiceNote } from "@/data/site";
import { posts } from "@/data/posts";
import heroImage from "@/assets/hero-molecular.jpg";

const skillIcons = [Monitor, Palette, Camera, Clapperboard, GitBranch];

export default function HomePage() {
  return (
    <Page>
      <section className="relative bg-hero min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={heroImage} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="max-w-3xl">
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/90 bg-primary/25 border border-primary/40 rounded-full px-3 py-1 mb-6">
              <span className="h-2 w-2 rounded-full bg-primary" /> Available for new projects
            </motion.span>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold text-primary-foreground leading-tight tracking-tighter">
              Design-led front-end development.
            </motion.h1>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.6 }}
              className="mt-6 text-lg text-primary-foreground/75 leading-relaxed max-w-2xl">
              I'm Yattib Tumaini, a Nairobi-based front-end developer and graphic designer. I craft fast, accessible interfaces with a strong visual identity — bringing a photographer's eye for composition and detail to every screen.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4">
              <Button variant="hero" size="lg" asChild>
                <Link to="/projects">See my work <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">Get in touch</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <FadeUp>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-12">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-3">Selected work</h2>
                <p className="text-muted-foreground max-w-2xl">
                  Practice projects built during my internship. The companies are fictional training briefs, not real clients.
                </p>
              </div>
              <Button variant="outline" asChild><Link to="/projects">All project details</Link></Button>
            </div>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <StaggerItem key={p.name}>
                <CardHover className="bg-card rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-shadow h-full flex flex-col group">
                  <a href={p.url} target="_blank" rel="noreferrer" className="aspect-video overflow-hidden block">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </a>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-medium text-primary mb-1">{p.type}</p>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{p.name}</h3>
                    <p className="text-xs text-muted-foreground italic mb-3">{practiceNote}</p>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{p.summary}</p>
                    <div className="flex flex-wrap gap-2 mt-4">
                      {p.stack.map((s) => (
                        <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-mono-data">{s}</span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-4 mt-5 text-sm font-medium">
                      <a href={p.url} target="_blank" rel="noreferrer" className="inline-flex items-center text-primary hover:underline underline-offset-4">
                        {p.linkLabel} <ExternalLink className="ml-1 h-3 w-3" />
                      </a>
                      <Link to="/projects" className="text-muted-foreground hover:text-primary">Project details</Link>
                    </div>
                  </div>
                </CardHover>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <FadeUp>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">What I work with</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
              Development and design at the core, with a creative practice in photography and media that informs everything I make.
            </p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {skills.map((s, i) => {
              const Icon = skillIcons[i];
              return (
                <StaggerItem key={s.title}>
                  <div className="bg-card rounded-xl p-6 shadow-card h-full">
                    <Icon className="h-9 w-9 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-1">{s.title}</h3>
                    <p className="text-sm font-mono-data text-primary mb-3">{s.items}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.text}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <FadeUp>
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-3xl font-bold text-foreground">From the blog</h2>
              <Button variant="outline" asChild><Link to="/blog">All articles</Link></Button>
            </div>
          </FadeUp>
          <StaggerContainer className="space-y-4">
            {posts.map((post) => (
              <StaggerItem key={post.slug}>
                <Link to={`/blog/${post.slug}`} className="block group">
                  <CardHover className="bg-card rounded-lg p-5 shadow-card hover:shadow-card-hover transition-shadow flex items-start gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">{post.category}</span>
                        <span className="text-xs text-muted-foreground font-mono-data">{post.date}</span>
                      </div>
                      <p className="text-foreground font-medium group-hover:text-primary transition-colors">{post.title}</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground mt-1 flex-shrink-0 group-hover:text-primary transition-colors" />
                  </CardHover>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <ContactCta />
    </Page>
  );
}
