import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Monitor,
  Palette,
  Camera,
  Clapperboard,
  GitBranch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FadeUp,
  StaggerContainer,
  StaggerItem,
  CardHover,
} from "@/components/MotionWrappers";
import { Page, ContactCta } from "@/components/PageBits";
import { projects, skills, practiceNote } from "@/data/site";
import { heroMedia } from "@/data/media";
import { designCampaigns, photography } from "@/data/media";
import { WorkWithMeModal } from "@/pages/Form";

const skillIcons = [Monitor, Palette, Camera, Clapperboard, GitBranch];

export default function HomePage() {
  return (
    <Page>
      <section className="relative home-hero flex items-center overflow-hidden">
        <img
          src="/images/more/lee-campbell-DtDlVpy-vvQ-unsplash.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 hero-scrim" />
        <div className="container mx-auto px-4 relative z-10 py-12 lg:py-20">
          <div className="flex items-center gap-5 mb-6">
            <img
              src="/images/more/20251030_193116.jpg"
              alt="Yattib Tumaini"
              className="hero-portrait w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-2 border-white/20 shadow-lg"
            />
            <div>
              <p className="text-primary-foreground/80 text-sm">
                Nairobi, Kenya
              </p>
              <p className="text-primary-foreground font-medium mt-1">
                Front-end developer & graphic designer
              </p>
            </div>
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-primary-foreground leading-tight">
            Yattib Tumaini
          </motion.h1>
          <p className="text-xl sm:text-2xl text-primary-foreground mt-4 font-medium">
            Design-led websites. Considered visuals.
          </p>
          <p className="mt-5 text-base sm:text-lg text-primary-foreground/85 leading-relaxed max-w-xl">
            I help brands stand out with accessible, thoughtfully built websites
            and clear, consistent visual design. A photographer's eye for
            composition and detail shapes every project.
          </p>
          <div className="mt-7 flex flex-wrap gap-4">
            <Button
              variant="hero"
              size="lg"
              className="bg-[#0891B2] hover:bg-[#06758E]"
              asChild>
              <Link to="/projects">See my work</Link>
            </Button>

            <WorkWithMeModal
              trigger={
                <Button variant="hero-outline" size="lg">
                  Work with me
                </Button>
              }
            />
          </div>
        </div>
      </section>

      {/* Selected Work: Bento Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <FadeUp>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-2">
                  Selected work
                </h2>
                <p className="text-muted-foreground text-sm max-w-xl">
                  A balanced preview of my recent work across web development,
                  graphic design, and photography.
                </p>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link to="/projects">Explore all work</Link>
              </Button>
            </div>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Website (Featured Anchor - Spans 2 Columns) */}
            <StaggerItem className="lg:col-span-2">
              <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50 h-full flex flex-col">
                <a
                  href={projects[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="aspect-[2/1] w-full overflow-hidden block bg-muted">
                  <img
                    src={projects[0].image}
                    alt={projects[0].name}
                    className="w-full h-full object-cover"
                  />
                </a>
                <div className="p-3 sm:p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                      Web Development
                    </span>
                    <span className="text-xs text-muted-foreground">
                      • Featured Site
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-1">
                    {projects[0].name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 flex-1 line-clamp-2">
                    {projects[0].summary}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/40">
                    <div className="flex flex-wrap gap-1.5">
                      {projects[0].stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={projects[0].url}
                      target="#"
                      rel="noreferrer"
                      className="text-xs sm:text-sm font-medium text-primary hover:underline">
                      This site
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* 2. Photography (1 Column) */}
            <StaggerItem>
              <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50 h-full flex flex-col">
                <Link
                  to="/photography"
                  className="aspect-square w-full overflow-hidden block bg-muted">
                  <img
                    src={photography[0]?.image}
                    alt={photography[0]?.title}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="p-2.5 sm:p-3 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                    Photography
                  </span>
                  <h3 className="text-base font-bold text-foreground mb-0.5">
                    {photography[0]?.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2 flex-1 line-clamp-2">
                    {photography[0]?.caption}
                  </p>
                  <Link
                    to="/photography"
                    className="text-xs sm:text-sm font-medium text-primary hover:underline">
                    View photo gallery
                  </Link>
                </div>
              </div>
            </StaggerItem>

            {/* 3. Mwewe Cleaning Poster (1 Column) */}
            <StaggerItem>
              <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50 h-full flex flex-col">
                <Link
                  to="/projects"
                  className="aspect-square w-full overflow-hidden block bg-muted">
                  <img
                    src={designCampaigns[0].items[0].image}
                    alt={designCampaigns[0].items[0].title}
                    className="w-full h-full object-contain"
                  />
                </Link>
                <div className="p-2.5 sm:p-3 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                    Graphic Design
                  </span>
                  <h3 className="text-base font-bold text-foreground mb-0.5">
                    {designCampaigns[0].items[0].title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-2 flex-1">
                    Mwewe Cleaning & Fumigation
                  </p>
                  <Link
                    to="/projects"
                    className="text-xs sm:text-sm font-medium text-primary hover:underline">
                    View design campaigns
                  </Link>
                </div>
              </div>
            </StaggerItem>

            {/* 4. PinPoint Hygiene Poster (1 Column) */}
            <StaggerItem>
              <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50 h-full flex flex-col">
                <Link
                  to="/projects"
                  className="aspect-square w-full overflow-hidden block bg-muted">
                  <img
                    src={designCampaigns[1].items[0].image}
                    alt={designCampaigns[1].items[0].title}
                    className="w-full h-full object-contain"
                  />
                </Link>
                <div className="p-2.5 sm:p-3 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                    Graphic Design
                  </span>
                  <h3 className="text-base font-bold text-foreground mb-0.5">
                    {designCampaigns[1].items[0].title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 flex-1">
                    PinPoint Hygiene Services
                  </p>
                  <Link
                    to="/projects"
                    className="text-xs sm:text-sm font-medium text-primary hover:underline">
                    View design campaigns
                  </Link>
                </div>
              </div>
            </StaggerItem>

            {/* 5. Trinitas School Poster (1 Column) */}
            <StaggerItem>
              <div className="bg-card rounded-xl overflow-hidden shadow-card border border-border/50 h-full flex flex-col">
                <Link
                  to="/projects"
                  className="aspect-square w-full overflow-hidden block bg-muted">
                  <img
                    src={designCampaigns[2].items[0].image}
                    alt={designCampaigns[2].items[0].title}
                    className="w-full h-full object-contain"
                  />
                </Link>
                <div className="p-2.5 sm:p-3 flex flex-col flex-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                    Graphic Design
                  </span>
                  <h3 className="text-base font-bold text-foreground mb-0.5">
                    {designCampaigns[2].items[0].title}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3 flex-1">
                    Trinitas International School
                  </p>
                  <Link
                    to="/projects"
                    className="text-xs sm:text-sm font-medium text-primary hover:underline">
                    View design campaigns
                  </Link>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <FadeUp>
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground text-center mb-4">
              What I work with
            </h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
              Development and design at the core, with a creative practice in
              photography and media that informs everything I make.
            </p>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {skills.map((s, i) => {
              const Icon = skillIcons[i];
              return (
                <StaggerItem key={s.title}>
                  <div className="bg-card rounded-xl p-6 shadow-card h-full">
                    <Icon className="h-9 w-9 text-primary mb-4" />
                    <h3 className="text-lg font-bold text-foreground mb-1">
                      {s.title}
                    </h3>
                    <p className="text-sm font-mono-data text-primary mb-3">
                      {s.items}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {s.text}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      <ContactCta />
    </Page>
  );
}
