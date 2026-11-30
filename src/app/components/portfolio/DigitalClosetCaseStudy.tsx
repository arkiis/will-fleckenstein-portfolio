import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect, type ReactNode, type ElementType, type CSSProperties } from "react";
import {
  Shirt,
  Camera,
  MousePointerClick,
  Link2,
  ExternalLink,
  PlayCircle,
  Box,
  RotateCw,
  Layers,
  Sparkles,
} from "lucide-react";
import { findProject, projects } from "./projects";
import { useTheme } from "../../contexts/ThemeContext";
import { useCaseStudyScrollTracking } from "../../hooks/useCaseStudyScrollTracking";
import { analytics } from "../../lib/analytics";
import { Nav } from "./Nav";
import dcLogo from "../../../imports/digital-closet/dc-logo.png";
import closetGrid from "../../../imports/digital-closet/dc-closet-grid.png";
import itemDetail from "../../../imports/digital-closet/dc-item-detail.png";
import addSourceSheet from "../../../imports/digital-closet/dc-add-source-sheet.png";
import photoTip from "../../../imports/digital-closet/dc-photo-tip.png";
import reviewPhoto from "../../../imports/digital-closet/dc-review-photo.png";
import newItemDetails from "../../../imports/digital-closet/dc-new-item-details.png";
import wishlistPasteSheet from "../../../imports/digital-closet/dc-wishlist-paste-sheet.png";
import wishlistGrid from "../../../imports/digital-closet/dc-wishlist-grid.png";
import getTheLook from "../../../imports/digital-closet/dc-get-the-look.png";
import pieceDetail from "../../../imports/digital-closet/dc-piece-detail.png";
import photoTipLight from "../../../imports/digital-closet/dc-photo-tip-light.png";
import photoTipBackground from "../../../imports/digital-closet/dc-photo-tip-background.png";
import reviewPhotoOriginal from "../../../imports/digital-closet/dc-review-photo-original.png";
import emptyCloset from "../../../imports/digital-closet/dc-empty-closet.png";
import emptyWishlist from "../../../imports/digital-closet/dc-empty-wishlist.png";
import linkError from "../../../imports/digital-closet/dc-link-error.png";
import avatarOutfit1 from "../../../imports/digital-closet/dc-avatar-outfit-1.jpg";
import avatarOutfit2 from "../../../imports/digital-closet/dc-avatar-outfit-2.jpg";

const SLUG = "digital-closet";
const LIVE_PROTOTYPE_URL = "https://dressing-room-theta.vercel.app/#home";
const DEMO_VIDEO_URL = "https://youtu.be/rY0wE7K9ANU";

const CLOSET_FRAME_BG =
  "radial-gradient(ellipse 80% 70% at 28% 72%, rgba(96,109,91,0.28), transparent 68%), radial-gradient(ellipse 80% 70% at 72% 72%, rgba(123,94,74,0.2), transparent 68%), radial-gradient(ellipse 100% 80% at 50% 0%, rgba(238,223,207,0.06), transparent 55%), var(--portfolio-card)";

export function DigitalClosetCaseStudy({
  onNavigate,
}: {
  onNavigate: (slug: string | null) => void;
}) {
  const project = findProject(SLUG) ?? projects[0];
  const { theme, colors } = useTheme();

  useCaseStudyScrollTracking(SLUG);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const isDark = theme === "dark";
  const sageVars = {
    "--portfolio-accent": isDark ? "#b5c4a6" : "#4e5d45",
    "--portfolio-secondary": isDark ? "#c9a68a" : "#7b5e4a",
  } as CSSProperties;

  return (
    <article className="relative" style={sageVars}>
      <Nav />
      <Hero project={project} colors={colors} />
      <ResearchSection />
      <MyPartSection />
      <DecisionsSection />
      <ScopeSection />
      <BrandSection />
      <Closing project={project} onNavigate={onNavigate} />
    </article>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  Shared bits                                              */
/* ────────────────────────────────────────────────────────── */

function SectionHeading({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className={`max-w-[900px] leading-[1.1] tracking-[-0.01em] text-[var(--portfolio-text)] ${className}`}
      style={{
        fontFamily: "var(--portfolio-display-font)",
        fontSize: "clamp(28px, 3.6vw, 48px)",
        fontWeight: 300,
      }}
    >
      {children}
    </motion.h2>
  );
}

function Caption({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-text-muted)]/50 ${className}`}
    >
      {children}
    </p>
  );
}

function MediaFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={[
        "relative isolate overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10 px-4 py-6 sm:px-6 sm:py-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ background: CLOSET_FRAME_BG }}
    >
      <div className="relative z-[1]">{children}</div>
    </div>
  );
}

/** One app screen in a phone-shaped lens. Screens are 402 × 874 Figma frames. */
function PhoneScreen({
  src,
  alt,
  label,
  className = "w-[170px] sm:w-[200px]",
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
}) {
  return (
    <figure className={`relative mx-auto max-w-full shrink-0 ${className}`}>
      <div className="relative aspect-[402/874] overflow-hidden rounded-[28px] border border-[var(--portfolio-accent)]/25 bg-[#faf8f3] shadow-[0_20px_60px_rgba(30,36,26,0.35)]">
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 block h-full w-full object-cover object-top"
          draggable={false}
          loading="lazy"
        />
      </div>
      {label ? (
        <figcaption className="mt-3 text-center text-[10px] uppercase tracking-[0.24em] text-[var(--portfolio-text-muted)]/60">
          {label}
        </figcaption>
      ) : null}
    </figure>
  );
}

function ExternalButton({
  href,
  label,
  icon: Icon,
  primary,
  track,
}: {
  href: string;
  label: string;
  icon: ElementType<{ size?: number; strokeWidth?: number }>;
  primary?: boolean;
  track: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="hover"
      onClick={() => analytics.externalLinkClick(SLUG, track)}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] transition-colors duration-300 ${
        primary
          ? "border-[var(--portfolio-accent)]/60 bg-[var(--portfolio-accent)]/15 text-[var(--portfolio-text)] hover:bg-[var(--portfolio-accent)]/25"
          : "border-[var(--portfolio-border)] text-[var(--portfolio-text-muted)] hover:border-[var(--portfolio-text)]/55 hover:text-[var(--portfolio-text)]"
      }`}
    >
      <Icon size={16} strokeWidth={1.5} />
      {label}
    </a>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  HERO                                                     */
/* ────────────────────────────────────────────────────────── */

function HeroField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mb-2 text-[10px] uppercase tracking-[0.24em] text-[var(--portfolio-text-muted)]">
        {label}
      </div>
      <div className="text-[14px] leading-snug text-[var(--portfolio-text)]">{value}</div>
    </div>
  );
}

function Hero({
  project,
  colors,
}: {
  project: NonNullable<ReturnType<typeof findProject>>;
  colors: ReturnType<typeof useTheme>["colors"];
}) {
  return (
    <section className="relative grid min-h-[100svh] lg:grid-cols-2">
      <div
        className="flex flex-col justify-center px-6 pb-16 pt-28 md:px-10 md:pb-20 md:pt-32 lg:px-14"
        style={{ backgroundColor: colors.bg }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          className="flex items-center gap-4 md:gap-6"
        >
          <img
            src={dcLogo}
            alt="The Dressing Room logo"
            className="h-[clamp(56px,10vw,88px)] w-[clamp(56px,10vw,88px)] shrink-0 object-contain"
          />
          <h1
            className="leading-[0.95] tracking-[-0.02em] text-[var(--portfolio-text)]"
            style={{
              fontFamily: "var(--portfolio-display-font)",
              fontSize: "clamp(52px, 8vw, 96px)",
              fontWeight: 400,
            }}
          >
            {project.title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18 }}
          className="mt-10 max-w-md"
        >
          <p className="text-[15px] leading-[1.75] text-[var(--portfolio-text-muted)] md:text-[16px]">
            A digital closet app for college students, built by a team of eight. I designed{" "}
            <span className="text-[var(--portfolio-accent)]">My Closet</span> and{" "}
            <span className="text-[var(--portfolio-accent)]">Add Item</span>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalButton
              href={LIVE_PROTOTYPE_URL}
              label="Live prototype"
              icon={ExternalLink}
              primary
              track="live_prototype"
            />
            <ExternalButton
              href={DEMO_VIDEO_URL}
              label="Demo video"
              icon={PlayCircle}
              track="demo_video"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.26 }}
          className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 border-t pt-10 md:max-w-lg"
          style={{ borderColor: `${colors.border}` }}
        >
          <HeroField label="My role" value="Product Designer" />
          <HeroField label="Team" value="8 students" />
          <HeroField label="Platform" value="iOS · Mobile" />
          <HeroField label="Timeline" value="Oct — Nov 2026" />
        </motion.div>
      </div>

      <div
        className="relative flex min-h-[520px] items-center justify-center overflow-hidden px-4 py-16 lg:min-h-0 lg:px-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, #6b7a64 0%, #3a4535 55%, #161b14 100%)",
        }}
      >
        <div className="relative flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, x: 40, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: -7 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-0 -mr-10 mt-16 sm:-mr-14"
          >
            <PhoneScreen
              src={getTheLook}
              alt="Get the Look screen breaking a Pinterest outfit into four pieces"
              className="w-[118px] sm:w-[170px] xl:w-[190px]"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-10"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            >
              <PhoneScreen
                src={closetGrid}
                alt="My Closet screen with a photo grid of clothes, search, and category chips"
                className="w-[150px] sm:w-[215px] xl:w-[240px]"
              />
            </motion.div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -40, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: 7 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
            className="relative z-0 -ml-10 mt-16 sm:-ml-14"
          >
            <PhoneScreen
              src={reviewPhoto}
              alt="Review photo screen with the Make Pretty toggle turned on"
              className="w-[118px] sm:w-[170px] xl:w-[190px]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  RESEARCH                                                 */
/* ────────────────────────────────────────────────────────── */

const FINDINGS = [
  { title: "Forgotten clothes", body: "They lose track of what they own." },
  { title: "Slow planning", body: "Putting outfits together takes too long." },
  { title: "Pinterest first", body: "Most inspiration starts as a pin." },
];

function ResearchSection() {
  return (
    <section id="research" className="relative scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-5">
            <div
              className="text-[var(--portfolio-accent)]"
              style={{
                fontFamily: "var(--portfolio-display-font)",
                fontSize: "clamp(64px, 8vw, 112px)",
                fontWeight: 300,
                lineHeight: 1,
              }}
            >
              7
            </div>
            <SectionHeading className="mt-3">
              student interviews. People{" "}
              <span className="italic text-[var(--portfolio-accent)]">forget</span> what they
              already own.
            </SectionHeading>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-3">
              {FINDINGS.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.9, delay: i * 0.08 }}
                  className="rounded-sm border border-[var(--portfolio-border)]/10 p-6"
                  style={{ background: CLOSET_FRAME_BG }}
                >
                  <div className="text-[16px] text-[var(--portfolio-text)]">{f.title}</div>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--portfolio-text-muted)]/70">
                    {f.body}
                  </p>
                </motion.div>
              ))}
            </div>
            <Caption className="mt-5">Research led by Sofia Godoy</Caption>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  WHAT I DESIGNED — filmstrip                              */
/* ────────────────────────────────────────────────────────── */

const MY_SCREENS = [
  { src: closetGrid, label: "My Clothes", alt: "My Clothes grid with search and category chips" },
  { src: itemDetail, label: "Item detail", alt: "Item detail for a green top with color, size, and fabric chips" },
  { src: addSourceSheet, label: "Add item", alt: "Add to my clothes sheet with Camera and Photos options" },
  { src: photoTip, label: "Tip · Framing", alt: "Photo tip: fit the whole item in frame, with bad and good examples" },
  { src: photoTipLight, label: "Tip · Light", alt: "Photo tip: use bright, even light, with bad and good examples" },
  { src: photoTipBackground, label: "Tip · Background", alt: "Photo tip: keep the background plain, with an Open Camera button" },
  { src: reviewPhotoOriginal, label: "Original", alt: "Review photo showing the original shot on a bed" },
  { src: reviewPhoto, label: "Make Pretty", alt: "Review photo with the Make Pretty backdrop applied" },
  { src: newItemDetails, label: "New item", alt: "New item form where every field is optional" },
  { src: wishlistPasteSheet, label: "Paste a link", alt: "Add to wishlist sheet asking for a Pinterest or shop link" },
  { src: wishlistGrid, label: "Wishlist", alt: "Wishlist grid of saved Pinterest looks" },
  { src: getTheLook, label: "Get the look", alt: "Get the Look screen with hotspots on each piece of the outfit" },
  { src: pieceDetail, label: "Piece detail", alt: "Mini skirt piece detail with a clean product photo" },
  { src: emptyCloset, label: "Empty closet", alt: "Empty closet state: Your closet starts here, with an Add item button" },
  { src: emptyWishlist, label: "Empty wishlist", alt: "Empty wishlist state: Save looks you love, with a Paste a link button" },
  { src: linkError, label: "Link error", alt: "Error state: We couldn't load this pin, with a Try a different link button" },
];

function MyPartSection() {
  return (
    <section id="my-part" className="relative scroll-mt-24 py-16 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading>
          What I designed: <span className="italic">My Closet</span> +{" "}
          <span className="italic">Add Item</span>
        </SectionHeading>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1 }}
        className="mt-12"
      >
        <div
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-10 [scrollbar-width:thin]"
          style={{ scrollPaddingLeft: "24px" }}
        >
          {MY_SCREENS.map((s) => (
            <div key={s.label} className="snap-start">
              <PhoneScreen
                src={s.src}
                alt={s.alt}
                label={s.label}
                className="w-[150px] sm:w-[180px]"
              />
            </div>
          ))}
          <div className="w-2 shrink-0" aria-hidden />
        </div>
        <Caption className="mx-auto mt-2 max-w-[1400px] px-6 md:px-10">
          Scroll · {MY_SCREENS.length} screens
        </Caption>
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  KEY DECISIONS (tabs)                                     */
/* ────────────────────────────────────────────────────────── */

type ScreenIcon = ElementType<{ size?: number; strokeWidth?: number; className?: string }>;

type Decision = {
  id: string;
  icon: ScreenIcon;
  problem: string;
  solutionTitle: string;
  solutionBody: string;
  screens: { src: string; alt: string; label: string }[];
};

const DECISIONS: Decision[] = [
  {
    id: "forgotten",
    icon: Shirt,
    problem: "Clothes get forgotten",
    solutionTitle: "A closet you can scan",
    solutionBody: "Search, category chips, and item pages linked to saved looks.",
    screens: [
      { src: closetGrid, alt: "My Clothes grid with search and category chips", label: "My Clothes" },
      { src: itemDetail, alt: "Item detail with chips, saved-look count, and Try on avatar", label: "Item detail" },
    ],
  },
  {
    id: "photos",
    icon: Camera,
    problem: "Messy photos",
    solutionTitle: "Make Pretty",
    solutionBody: "Tips before the shot, one clean backdrop after it.",
    screens: [
      { src: photoTip, alt: "Photo tip with bad and good examples", label: "Photo tips" },
      { src: reviewPhotoOriginal, alt: "Review photo with the original background", label: "Original" },
      { src: reviewPhoto, alt: "Review photo with the Make Pretty backdrop", label: "Make Pretty" },
    ],
  },
  {
    id: "effort",
    icon: MousePointerClick,
    problem: "Adding items is a chore",
    solutionTitle: "Nothing required",
    solutionBody: "Every field is optional and tap-to-select.",
    screens: [
      { src: addSourceSheet, alt: "Add to my clothes sheet with Camera and Photos", label: "Add item" },
      { src: newItemDetails, alt: "New item form with optional tap-to-select details", label: "New item" },
    ],
  },
  {
    id: "pinterest",
    icon: Link2,
    problem: "Inspiration lives on Pinterest",
    solutionTitle: "Paste a pin, shop the pieces",
    solutionBody: "Each piece gets a clean product photo, not a cutout.",
    screens: [
      { src: wishlistPasteSheet, alt: "Add to wishlist sheet with a paste link field", label: "Paste a link" },
      { src: getTheLook, alt: "Get the Look with hotspots on each piece", label: "Get the look" },
      { src: pieceDetail, alt: "Mini skirt detail with a clean product photo", label: "Piece detail" },
    ],
  },
  {
    id: "states",
    icon: Sparkles,
    problem: "Empty screens and dead ends",
    solutionTitle: "One clear next step",
    solutionBody: "Every empty or broken screen tells you what to do next.",
    screens: [
      { src: emptyCloset, alt: "Empty closet state with an Add item button", label: "Empty closet" },
      { src: emptyWishlist, alt: "Empty wishlist state with a Paste a link button", label: "Empty wishlist" },
      { src: linkError, alt: "Link error state with a Try a different link button", label: "Link error" },
    ],
  },
];

function DecisionsSection() {
  const [activeId, setActiveId] = useState(DECISIONS[0].id);
  const active = DECISIONS.find((d) => d.id === activeId) ?? DECISIONS[0];

  return (
    <section
      id="decisions"
      className="relative scroll-mt-24 border-t border-[var(--portfolio-border)]/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading className="mb-12">Key decisions</SectionHeading>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-4">
            <div className="flex flex-col gap-2" role="tablist" aria-label="Key decisions">
              {DECISIONS.map((item, i) => {
                const isActive = activeId === item.id;
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.9, delay: i * 0.05 }}
                    onClick={() => setActiveId(item.id)}
                    className={`flex w-full items-center gap-3 rounded-sm border px-4 py-4 text-left transition-colors duration-300 ${
                      isActive
                        ? "border-[var(--portfolio-accent)]/45 bg-[var(--portfolio-card)]"
                        : "border-[var(--portfolio-border)] bg-[var(--portfolio-card)]/60 hover:border-[var(--portfolio-text)]/55"
                    }`}
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.25}
                      className={`shrink-0 ${
                        isActive
                          ? "text-[var(--portfolio-accent)]"
                          : "text-[var(--portfolio-text-muted)]"
                      }`}
                    />
                    <span className="text-[14px] text-[var(--portfolio-text)]">{item.problem}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <MediaFrame>
                  <div className="mb-6">
                    <h3 className="text-[18px] text-[var(--portfolio-text)] md:text-[20px]">
                      {active.solutionTitle}
                    </h3>
                    <p className="mt-1 text-[14px] text-[var(--portfolio-text-muted)]/80">
                      {active.solutionBody}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-start justify-center gap-6 pt-2 sm:gap-8">
                    {active.screens.map((s) => (
                      <PhoneScreen
                        key={s.label}
                        src={s.src}
                        alt={s.alt}
                        label={s.label}
                        className={
                          active.screens.length > 2
                            ? "w-[150px] sm:w-[180px]"
                            : "w-[170px] sm:w-[210px]"
                        }
                      />
                    ))}
                  </div>
                </MediaFrame>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  SCOPE                                                    */
/* ────────────────────────────────────────────────────────── */

const SCOPE_CALLS = [
  { icon: Box, title: "Ready-made 3D garments", body: "Try-on works for a demo set, not any photo." },
  { icon: RotateCw, title: "360° turntable, no slider", body: "Every angle, far less to build." },
  { icon: Layers, title: "One tap to try on", body: "Every item links straight to the avatar." },
];

function ScopeSection() {
  return (
    <section id="scope" className="relative scroll-mt-24 py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading>
              Built for a team with{" "}
              <span className="italic text-[var(--portfolio-accent)]">1.5 developers</span>
            </SectionHeading>

            <div className="mt-10 flex flex-col gap-4">
              {SCOPE_CALLS.map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.div
                    key={c.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.9, delay: i * 0.08 }}
                    className="flex gap-4 border-t border-[var(--portfolio-border)]/10 pt-4"
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.25}
                      className="mt-0.5 shrink-0 text-[var(--portfolio-accent)]"
                    />
                    <div>
                      <div className="text-[15px] text-[var(--portfolio-text)]">{c.title}</div>
                      <p className="mt-1 text-[13.5px] text-[var(--portfolio-text-muted)]/70">
                        {c.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 1.1, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <MediaFrame>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { src: avatarOutfit1, alt: "3D avatar wearing a light blue romper with ruffled sleeves" },
                  { src: avatarOutfit2, alt: "3D avatar wearing a white and gold dress" },
                ].map((a) => (
                  <div
                    key={a.src}
                    className="overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10"
                  >
                    <img
                      src={a.src}
                      alt={a.alt}
                      className="block aspect-[540/957] h-auto w-full object-cover"
                      loading="lazy"
                      draggable={false}
                    />
                  </div>
                ))}
              </div>
              <Caption className="mt-5 text-center">3D avatar by Jenny Li</Caption>
            </MediaFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  BRAND (team)                                             */
/* ────────────────────────────────────────────────────────── */

const PALETTE = [
  { hex: "#606D5B", dark: false },
  { hex: "#7B5E4A", dark: false },
  { hex: "#583E2F", dark: false },
  { hex: "#EEDFCF", dark: true },
  { hex: "#FEFCF3", dark: true },
];

function BrandSection() {
  return (
    <section
      id="brand"
      className="relative scroll-mt-24 border-t border-[var(--portfolio-border)]/10 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="grid gap-4 md:grid-cols-12"
        >
          <div
            className="relative flex h-[280px] items-center justify-center overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10 md:col-span-5 md:h-auto md:min-h-[260px]"
            style={{ background: CLOSET_FRAME_BG }}
          >
            <img
              src={dcLogo}
              alt="The Dressing Room logo: a hanger inside a sage circle"
              className="max-h-[62%] max-w-[62%] object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
            />
          </div>

          <div className="grid grid-cols-5 overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10 md:col-span-7">
            {PALETTE.map((p) => (
              <div key={p.hex} className="relative h-36 md:h-auto md:min-h-[260px]" style={{ background: p.hex }}>
                <div
                  className={`absolute bottom-3 left-3 text-[9px] uppercase tracking-[0.2em] ${
                    p.dark ? "text-black/60" : "text-white/85"
                  }`}
                >
                  {p.hex}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        <Caption className="mt-5">Brand by Emily Olster</Caption>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  CLOSING — team, next case                                */
/* ────────────────────────────────────────────────────────── */

const TEAM = [
  { name: "Sofia Godoy", role: "Coordinator, research" },
  { name: "Emily Olster", role: "Brand" },
  { name: "Natalia Manna", role: "Home, navigation" },
  { name: "Catalina Rodriguez", role: "Saved Looks, Wishlist, Item Details" },
  { name: "Gayathri Gunda", role: "Recommend a Look" },
  { name: "Jenny Li", role: "3D avatar" },
  { name: "Lynette Hemingway", role: "Development, testing" },
  { name: "William Fleckenstein", role: "My Closet, Add Item" },
];

function Closing({
  project,
  onNavigate,
}: {
  project: ReturnType<typeof findProject> & {};
  onNavigate: (slug: string | null) => void;
}) {
  const next = findProject(project.next) ?? projects[0];
  return (
    <section id="closing" className="relative scroll-mt-24 overflow-hidden pb-20 pt-24 md:pt-32">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(96,109,91,0.22), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading className="mb-10">The team</SectionHeading>
        <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m) => (
            <li key={m.name} className="border-t border-[var(--portfolio-border)]/10 pt-3">
              <div className="text-[14px] text-[var(--portfolio-text)]">{m.name}</div>
              <div className="mt-1 text-[12.5px] text-[var(--portfolio-text-muted)]/60">
                {m.role}
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => {
            analytics.caseStudyNext(SLUG, next.slug);
            onNavigate(next.slug);
          }}
          data-cursor="hover"
          className="group mt-24 block w-full text-left"
        >
          <div className="mb-6 text-[11px] uppercase tracking-[0.32em] text-[var(--portfolio-text-muted)]/55">
            Next case
          </div>
          <div className="flex items-end justify-between gap-6">
            <h3
              className="leading-[0.95] tracking-[-0.02em] text-[var(--portfolio-text)] transition-colors group-hover:text-[var(--portfolio-accent)]"
              style={{
                fontFamily: "var(--portfolio-display-font)",
                fontSize: "clamp(48px, 9vw, 140px)",
                fontWeight: 300,
              }}
            >
              {next.title}
            </h3>
            <div className="shrink-0 pb-4 text-[var(--portfolio-accent)] transition-transform duration-500 group-hover:translate-x-2">
              <span style={{ fontSize: "32px" }}>↗</span>
            </div>
          </div>
          <div
            className="mt-4 italic text-[var(--portfolio-text-muted)]/70"
            style={{
              fontFamily: "var(--portfolio-display-font)",
              fontSize: "22px",
              fontWeight: 300,
            }}
          >
            {next.tag}
          </div>
        </button>

        <div className="mt-24 flex flex-wrap items-end justify-between gap-4 border-t border-[var(--portfolio-border)]/10 pt-6 text-[11px] uppercase tracking-[0.22em] text-[var(--portfolio-text-muted)]/40">
          <button
            type="button"
            onClick={() => {
              analytics.caseStudyBackIndex(SLUG);
              onNavigate(null);
            }}
            className="hover:text-[var(--portfolio-accent)]"
          >
            ← Back to index
          </button>
          <span>© 2026 William Fleckenstein</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--portfolio-accent)]" />
            End of scene
          </span>
        </div>
      </div>
    </section>
  );
}
