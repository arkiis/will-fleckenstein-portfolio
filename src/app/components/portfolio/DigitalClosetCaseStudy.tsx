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

/* ────────────────────────────────────────────────────────── */
/*  Brand palette — sage + walnut, scoped to this page        */
/* ────────────────────────────────────────────────────────── */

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

function SectionLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="mb-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.32em] text-[var(--portfolio-text-muted)]/55">
      <span className="h-px w-10 bg-[var(--portfolio-text-muted)]/30" />
      <span>{n}</span>
      <span className="text-[var(--portfolio-text)]/85">{label}</span>
    </div>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="max-w-[900px] leading-[1.1] tracking-[-0.01em] text-[var(--portfolio-text)]"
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

function Highlight({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-sm bg-[var(--portfolio-accent)]/15 px-1.5 py-0.5 font-medium text-[var(--portfolio-accent)]">
      {children}
    </span>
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
          className="mt-12 max-w-xl"
        >
          <div className="mb-3 text-[10px] uppercase tracking-[0.24em] text-[var(--portfolio-text-muted)]">
            Overview
          </div>
          <p className="text-[14px] leading-[1.75] text-[var(--portfolio-text-muted)] md:text-[15px]">
            For a Fall 2026 group project at UF, eight of us designed{" "}
            <span className="text-[var(--portfolio-accent)]">The Dressing Room</span>, a
            digital closet that helps college students keep track of what they own, plan
            outfits, and try looks on a 3D avatar. I owned the{" "}
            <span className="text-[var(--portfolio-accent)]">My Closet</span> and{" "}
            <span className="text-[var(--portfolio-accent)]">Add Item</span> flows: how
            clothes get into the app, and how you find them again.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ExternalButton
              href={LIVE_PROTOTYPE_URL}
              label="View live prototype"
              icon={ExternalLink}
              primary
              track="live_prototype"
            />
            <ExternalButton
              href={DEMO_VIDEO_URL}
              label="Watch the demo"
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
          <HeroField label="Timeline" value="October — November 2026" />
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
/*  01 — RESEARCH                                            */
/* ────────────────────────────────────────────────────────── */

const FINDINGS = [
  {
    title: "Out of sight, out of mind",
    body: "People often forget what clothing they already own.",
  },
  {
    title: "Planning takes too long",
    body: "Putting outfits together is time-consuming and frustrating.",
  },
  {
    title: "Show me, don't tell me",
    body: "They want personalized outfit ideas and a way to see a look before they wear it.",
  },
  {
    title: "Inspiration starts on Pinterest",
    body: "Most of the clothes they want to wear, they find on Pinterest first.",
  },
];

function ResearchSection() {
  return (
    <section id="research" className="relative scroll-mt-24 py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionLabel n="01" label="Research" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading>
              The problem wasn&apos;t too few clothes. It was{" "}
              <span className="italic text-[var(--portfolio-accent)]">forgetting</span>{" "}
              what was already in the closet.
            </SectionHeading>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="mt-6 max-w-[460px] text-[15px] leading-[1.8] text-[var(--portfolio-text-muted)]"
            >
              Our team interviewed <Highlight>seven college students</Highlight> through a
              Google Form about how they organize their wardrobes, plan outfits, shop, and
              find inspiration, and what frustrated them about digital closet apps they had
              already tried.
            </motion.p>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--portfolio-border)]/10 pt-8">
              {[
                { k: "Simplify", v: "wardrobe organization" },
                { k: "Ease", v: "outfit planning" },
                { k: "Encourage", v: "intentional shopping" },
              ].map((g) => (
                <div key={g.k}>
                  <div className="text-[10px] uppercase tracking-[0.24em] text-[var(--portfolio-accent)]">
                    Goal
                  </div>
                  <div className="mt-2 text-[15px] text-[var(--portfolio-text)]">{g.k}</div>
                  <div className="text-[12.5px] leading-[1.5] text-[var(--portfolio-text-muted)]/65">
                    {g.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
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
                  <div className="text-[10px] uppercase tracking-[0.32em] text-[var(--portfolio-accent)]">
                    Finding 0{i + 1}
                  </div>
                  <div
                    className="mt-4 text-[var(--portfolio-text)]"
                    style={{
                      fontFamily: "var(--portfolio-display-font)",
                      fontSize: "clamp(20px, 2vw, 26px)",
                      fontWeight: 400,
                      lineHeight: 1.2,
                    }}
                  >
                    {f.title}
                  </div>
                  <p className="mt-3 text-[13.5px] leading-[1.65] text-[var(--portfolio-text-muted)]/75">
                    {f.body}
                  </p>
                </motion.div>
              ))}
            </div>
            <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-[var(--portfolio-text-muted)]/45">
              Interviews and personas led by Sofia Godoy, project coordinator
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  02 — MY PART (filmstrip of every screen I designed)      */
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
    <section id="my-part" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionLabel n="02" label="What I designed" />
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading>
              Two flows: <span className="italic">getting clothes in</span>, and{" "}
              <span className="italic">finding them again</span>.
            </SectionHeading>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="max-w-[520px] text-[15px] leading-[1.8] text-[var(--portfolio-text-muted)] lg:col-span-5"
          >
            I took My Closet and Add Item from lo-fi to hi-fi: the closet grid, item
            details, the camera flow for adding clothes, a wishlist that takes Pinterest
            links, and the empty and error states around them. I also built shared components (tabs, search, filter chips, buttons, the
            bottom nav) so eight people&apos;s screens would read as one app.
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1 }}
        className="mt-14"
      >
        <div
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 md:px-10 [scrollbar-width:thin]"
          style={{ scrollPaddingLeft: "24px" }}
        >
          {MY_SCREENS.map((s, i) => (
            <div key={s.label} className="snap-start">
              <div className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-accent)]">
                {String(i + 1).padStart(2, "0")}
              </div>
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
        <p className="mx-auto mt-2 max-w-[1400px] px-6 text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-text-muted)]/45 md:px-10">
          Scroll sideways · {MY_SCREENS.length} hi-fi screens
        </p>
      </motion.div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  03 — DESIGN DECISIONS (vertical tabs)                    */
/* ────────────────────────────────────────────────────────── */

type ScreenIcon = ElementType<{ size?: number; strokeWidth?: number; className?: string }>;

type Decision = {
  id: string;
  icon: ScreenIcon;
  problemTitle: string;
  problemBody: string;
  solutionTitle: string;
  solutionBody: string;
  screens: { src: string; alt: string; label: string }[];
};

const DECISIONS: Decision[] = [
  {
    id: "forgotten",
    icon: Shirt,
    problemTitle: "Clothes get forgotten",
    problemBody:
      "Our top finding: people lose track of what they own. If the closet is hard to scan, the app just becomes another place things get forgotten.",
    solutionTitle: "A closet you can scan in seconds",
    solutionBody:
      "My Clothes opens on a photo grid with search and category chips (Collections, Full look, Tops, Bottoms) up top. Each item page shows its color, size, and fabric, how many saved looks it's in, and a Try on avatar button, so a forgotten piece can go straight into an outfit.",
    screens: [
      { src: closetGrid, alt: "My Clothes grid with search and category chips", label: "My Clothes" },
      { src: itemDetail, alt: "Item detail with chips, saved-look count, and Try on avatar", label: "Item detail" },
    ],
  },
  {
    id: "photos",
    icon: Camera,
    problemTitle: "Messy photos, messy closet",
    problemBody:
      "Real clothes get photographed on beds, floors, and carpets. A grid where every item has a different background is hard to scan and doesn't feel like a closet you'd want to open.",
    solutionTitle: "Photo tips up front, then Make Pretty",
    solutionBody:
      "Before the camera opens, quick tips show a bad and a good example of each rule: fit the whole item in frame, use bright light, keep the background plain. Users can turn them off for good. After the shot, Make Pretty puts every item on the same backdrop, so the closet looks consistent no matter where the photo was taken.",
    screens: [
      { src: photoTip, alt: "Photo tip with bad and good examples", label: "Photo tips" },
      { src: reviewPhotoOriginal, alt: "Review photo with the original background", label: "Original" },
      { src: reviewPhoto, alt: "Review photo with the Make Pretty backdrop", label: "Make Pretty" },
    ],
  },
  {
    id: "effort",
    icon: MousePointerClick,
    problemTitle: "Adding items feels like homework",
    problemBody:
      "A closet app only works if people actually add their clothes, and every required field is another reason to stop halfway.",
    solutionTitle: "Everything optional, almost nothing to type",
    solutionBody:
      "Adding starts from one sheet: Camera or Photos. On the New Item form every field is marked optional, and category, color, and size are tap targets instead of text boxes, so saving a piece takes a few taps.",
    screens: [
      { src: addSourceSheet, alt: "Add to my clothes sheet with Camera and Photos", label: "Add item" },
      { src: newItemDetails, alt: "New item form with optional tap-to-select details", label: "New item" },
    ],
  },
  {
    id: "pinterest",
    icon: Link2,
    problemTitle: "Inspiration lives on Pinterest",
    problemBody:
      "Most of what our users wanted to wear started as a pin. A wishlist that couldn't take a Pinterest link would miss where shopping actually begins.",
    solutionTitle: "Paste a link, shop the pieces",
    solutionBody:
      "Paste a Pinterest or shop link and the look lands in your Wishlist. Get the Look marks each piece on the photo and lists them underneath. Each piece opens on a clean product photo instead of a cutout from the pin, so wishlist items match the style of the rest of the closet.",
    screens: [
      { src: wishlistPasteSheet, alt: "Add to wishlist sheet with a paste link field", label: "Paste a link" },
      { src: getTheLook, alt: "Get the Look with hotspots on each piece", label: "Get the look" },
      { src: pieceDetail, alt: "Mini skirt detail with a clean product photo", label: "Piece detail" },
    ],
  },
  {
    id: "states",
    icon: Sparkles,
    problemTitle: "Empty screens and dead ends",
    problemBody:
      "A brand-new closet is empty, and pasted links sometimes fail. Those are the moments people are most likely to give up.",
    solutionTitle: "Empty and error states that point to the next step",
    solutionBody:
      "The empty closet explains the clean-backdrop promise before the first photo, and the empty wishlist says exactly what to paste. When a pin can't load, the error says why (it may be private or gone) and offers one way forward: try a different link.",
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
        <SectionLabel n="03" label="Design decisions" />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex flex-col gap-2" role="tablist" aria-label="Design decisions">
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
                    className={`w-full rounded-sm border px-4 py-4 text-left transition-colors duration-300 ${
                      isActive
                        ? "border-[var(--portfolio-accent)]/45 bg-[var(--portfolio-card)]"
                        : "border-[var(--portfolio-border)] bg-[var(--portfolio-card)]/60 hover:border-[var(--portfolio-text)]/55"
                    }`}
                  >
                    <div className="mb-2 text-[9px] uppercase tracking-[0.24em] text-[var(--portfolio-accent)]">
                      Problem 0{i + 1}
                    </div>
                    <div className="flex items-center gap-3">
                      <Icon
                        size={18}
                        strokeWidth={1.25}
                        className={`shrink-0 ${
                          isActive
                            ? "text-[var(--portfolio-accent)]"
                            : "text-[var(--portfolio-text-muted)]"
                        }`}
                      />
                      <span className="text-[14px] text-[var(--portfolio-text)]">
                        {item.problemTitle}
                      </span>
                    </div>
                    <div className="mt-2 pl-[30px] text-[12.5px] leading-[1.6] text-[var(--portfolio-text-muted)]/60">
                      {item.problemBody}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <MediaFrame>
                  <div className="mb-6 border-b border-[var(--portfolio-border)]/10 pb-6">
                    <div className="text-[11px] uppercase tracking-[0.22em] text-[var(--portfolio-accent)]/80">
                      What I designed
                    </div>
                    <h3 className="mt-3 text-[18px] text-[var(--portfolio-text)] md:text-[20px]">
                      {active.solutionTitle}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.75] text-[var(--portfolio-text-muted)] md:text-[15px]">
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
                            ? "w-[150px] sm:w-[170px]"
                            : "w-[170px] sm:w-[200px]"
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
/*  04 — SCOPE: designing for what the team could build      */
/* ────────────────────────────────────────────────────────── */

const SCOPE_CALLS = [
  {
    icon: Box,
    title: "Ready-made garments",
    body: "The prototype puts pre-made 3D garment templates on the avatar, so Try on avatar works for a demo set of clothes instead of promising it works on any photo.",
  },
  {
    icon: RotateCw,
    title: "A turntable instead of a slider",
    body: "For the look viewer I cut a multi-angle slider and used a front still plus a looping 360° turntable video. People still see every side, and it was far less to build.",
  },
  {
    icon: Layers,
    title: "The closet is one tap from the studio",
    body: "Try on avatar sits at the bottom of every item and piece page, so the closet I designed and the 3D studio stay connected.",
  },
];

function ScopeSection() {
  return (
    <section id="scope" className="relative scroll-mt-24 py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionLabel n="04" label="Scope & tradeoffs" />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading>
              Designed for a team with{" "}
              <span className="italic text-[var(--portfolio-accent)]">one and a half</span>{" "}
              developers.
            </SectionHeading>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.1 }}
              className="mt-6 max-w-[520px] text-[15px] leading-[1.8] text-[var(--portfolio-text-muted)]"
            >
              The app&apos;s Studio tab puts outfits on a 3D avatar that Jenny Li modeled and
              textured in Maya, then exported through Blender. Lynette Hemingway coded every
              screen, with one teammate helping. With that much 3D and that little dev time,
              every interaction I designed had to be worth building.
            </motion.p>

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
                    className="flex gap-4 border-t border-[var(--portfolio-border)]/10 pt-5"
                  >
                    <Icon
                      size={20}
                      strokeWidth={1.25}
                      className="mt-0.5 shrink-0 text-[var(--portfolio-accent)]"
                    />
                    <div>
                      <div className="text-[15px] text-[var(--portfolio-text)]">{c.title}</div>
                      <p className="mt-1 text-[13.5px] leading-[1.65] text-[var(--portfolio-text-muted)]/70">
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
            className="lg:col-span-6"
          >
            <MediaFrame className="h-full">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { src: avatarOutfit1, alt: "3D avatar wearing a light blue romper with ruffled sleeves", label: "Outfit 01" },
                  { src: avatarOutfit2, alt: "3D avatar wearing a white and gold dress", label: "Outfit 02" },
                ].map((a) => (
                  <figure key={a.label}>
                    <div className="overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10">
                      <img
                        src={a.src}
                        alt={a.alt}
                        className="block aspect-[540/957] h-auto w-full object-cover"
                        loading="lazy"
                        draggable={false}
                      />
                    </div>
                    <figcaption className="mt-3 text-center text-[10px] uppercase tracking-[0.24em] text-[var(--portfolio-text-muted)]/60">
                      {a.label}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-6 text-center text-[10px] uppercase tracking-[0.32em] text-[var(--portfolio-text-muted)]/50">
                3D avatar and outfits by Jenny Li
              </p>
            </MediaFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  05 — BRAND (team)                                        */
/* ────────────────────────────────────────────────────────── */

const PALETTE = [
  { hex: "#606D5B", label: "Sage" },
  { hex: "#7B5E4A", label: "Walnut" },
  { hex: "#583E2F", label: "Espresso" },
  { hex: "#EEDFCF", label: "Linen", dark: true },
  { hex: "#FEFCF3", label: "Cream", dark: true },
];

function BrandSection() {
  return (
    <section id="brand" className="relative scroll-mt-24 border-t border-[var(--portfolio-border)]/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionLabel n="05" label="Brand" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1 }}
          className="grid gap-4 md:grid-cols-12"
        >
          <div
            className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10 md:col-span-5 md:h-auto"
            style={{ background: CLOSET_FRAME_BG }}
          >
            <img
              src={dcLogo}
              alt="The Dressing Room logo: a hanger inside a sage circle"
              className="max-h-[62%] max-w-[62%] object-contain drop-shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
            />
            <div className="absolute left-4 top-4 text-[10px] uppercase tracking-[0.32em] text-[var(--portfolio-accent)]">
              Logo
            </div>
            <div className="absolute bottom-4 right-4 text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-text-muted)]/40">
              By Emily Olster
            </div>
          </div>

          <div className="flex flex-col gap-4 md:col-span-7">
            <div className="overflow-hidden rounded-sm border border-[var(--portfolio-border)]/10">
              <div className="flex items-center justify-between border-b border-[var(--portfolio-border)]/10 bg-[var(--portfolio-card)] px-5 py-3">
                <div className="text-[10px] uppercase tracking-[0.32em] text-[var(--portfolio-accent)]">
                  Color palette
                </div>
                <div className="text-[10px] uppercase tracking-[0.28em] text-[var(--portfolio-text-muted)]/40">
                  5 tokens
                </div>
              </div>
              <div className="grid grid-cols-5">
                {PALETTE.map((p) => (
                  <div key={p.hex} className="relative h-28 md:h-36" style={{ background: p.hex }}>
                    <div
                      className={`absolute right-3 top-3 text-[9px] uppercase tracking-[0.24em] ${
                        p.dark ? "text-black/55" : "text-white/75"
                      }`}
                    >
                      {p.label}
                    </div>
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
            </div>
            <div className="rounded-sm border border-[var(--portfolio-border)]/10 bg-[var(--portfolio-card)] p-6">
              <p className="text-[14px] leading-[1.75] text-[var(--portfolio-text-muted)]/80">
                Earthy sage and brown on warm cream, which lets the clothes be the most
                colorful thing on screen.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────── */
/*  CLOSING — reflection, team, next case                     */
/* ────────────────────────────────────────────────────────── */

const TEAM = [
  { name: "Sofia Godoy", role: "Project coordinator · research, persona, sitemap" },
  { name: "Emily Olster", role: "Brand, logo, moodboard" },
  { name: "Natalia Manna", role: "Home, navigation, recommendations" },
  { name: "Catalina Rodriguez", role: "Saved Looks, Wishlist, Item Details" },
  { name: "Gayathri Gunda", role: "Recommend a Look, demo video" },
  { name: "Jenny Li", role: "3D avatar and outfits" },
  { name: "Lynette Hemingway", role: "Front-end build, usability testing" },
  { name: "William Fleckenstein", role: "My Closet and Add Item" },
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
    <section id="closing" className="relative scroll-mt-24 overflow-hidden pb-20 pt-32 md:pt-44">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(96,109,91,0.22), transparent 60%)",
        }}
      />
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionLabel n="06" label="Reflection" />

        <div className="grid gap-12 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="md:col-span-6"
          >
            <p
              className="text-[var(--portfolio-text)]"
              style={{
                fontFamily: "var(--portfolio-display-font)",
                fontSize: "clamp(22px, 2.6vw, 32px)",
                fontWeight: 300,
                lineHeight: 1.3,
              }}
            >
              Eight people in one Figma file is its own design problem. Shared components
              kept our screens consistent, and owning one slice of the app made it clear
              what I was{" "}
              <span className="italic text-[var(--portfolio-accent)]">accountable</span> for.
            </p>
            <p className="mt-6 max-w-[560px] text-[14px] leading-[1.75] text-[var(--portfolio-text-muted)]/75">
              The hardest parts weren&apos;t screens. They were scheduling eight people and
              getting 3D assets to run on a website. Both pushed us to cut scope early,
              break the work into small tasks in Jira, and keep talking on Discord and in the
              file.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.1 }}
            className="md:col-span-6"
          >
            <div className="mb-5 text-[11px] uppercase tracking-[0.22em] text-[var(--portfolio-text-muted)]/55">
              The team
            </div>
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {TEAM.map((m) => (
                <li key={m.name} className="border-t border-[var(--portfolio-border)]/10 pt-3">
                  <div className="text-[14px] text-[var(--portfolio-text)]">{m.name}</div>
                  <div className="mt-1 text-[12.5px] leading-[1.5] text-[var(--portfolio-text-muted)]/60">
                    {m.role}
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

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
