import { motion } from "motion/react";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { analytics } from "../../lib/analytics";
import aboutMeVideo from "../../../imports/motion/about-me-video.mp4";
import aboutMePoster from "../../../imports/motion/about-me-poster.jpg";
import oceanBlueVideo from "../../../imports/motion/ocean-blue-product-video.mp4";
import oceanBluePoster from "../../../imports/motion/ocean-blue-poster.jpg";
import kidneyStonesVideo from "../../../imports/motion/kidney-stones-explainer.mp4";
import kidneyStonesPoster from "../../../imports/motion/kidney-stones-poster.jpg";

type MotionVideo = {
  slug: string;
  title: string;
  meta: string;
  /** YouTube video id — plays in a privacy-enhanced embed on click. */
  youtubeId?: string;
  /** Self-hosted clip — previews muted on hover, plays with sound on click. */
  src?: string;
  poster?: string;
};

const VIDEOS: MotionVideo[] = [
  {
    slug: "about-me",
    title: "About Me",
    meta: "Motion graphics · class project",
    src: aboutMeVideo,
    poster: aboutMePoster,
  },
  {
    slug: "azuki-documentary",
    title: "Azuki documentary",
    meta: "Client work · my section",
    youtubeId: "qQLbioBtXyI",
  },
  {
    slug: "ocean-blue",
    title: "Ocean Blue",
    meta: "Product video · class project",
    src: oceanBlueVideo,
    poster: oceanBluePoster,
  },
  {
    slug: "crypto-creator",
    title: "Crypto creator edit",
    meta: "Client work · my section",
    youtubeId: "QN8ggFTy-6I",
  },
  {
    slug: "cod-ghost-documentary",
    title: "CoD Ghost documentary",
    meta: "Class project",
    youtubeId: "oTfxxzWTV1s",
  },
  {
    slug: "kidney-stones",
    title: "Kidney Stones",
    meta: "Motion graphics · explainer",
    src: kidneyStonesVideo,
    poster: kidneyStonesPoster,
  },
];

export function MotionWork() {
  const { colors, displayFont } = useTheme();

  return (
    <section id="motion" className="relative scroll-mt-24 pb-32 md:pb-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <h2
          className="mb-12 md:mb-16"
          style={{
            fontFamily: displayFont,
            fontSize: "clamp(36px, 5vw, 56px)",
            fontWeight: 400,
            color: `${colors.text}99`,
            letterSpacing: "-0.02em",
          }}
        >
          Motion
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {VIDEOS.map((v, i) => (
            <motion.div
              key={v.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}
            >
              <VideoTile video={v} featured={i === 0} displayFont={displayFont} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function youtubeThumb(id: string, quality: "maxresdefault" | "hqdefault") {
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

function youtubeEmbed(id: string) {
  const params = new URLSearchParams({ autoplay: "1", rel: "0", playsinline: "1" });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}

function VideoTile({
  video,
  featured,
  displayFont,
}: {
  video: MotionVideo;
  featured: boolean;
  displayFont: string;
}) {
  const [playing, setPlaying] = useState(false);
  const previewRef = useRef<HTMLVideoElement>(null);

  const start = () => {
    analytics.motionVideoPlay(video.slug);
    setPlaying(true);
  };

  return (
    <div
      className={`group relative w-full overflow-hidden bg-black ${
        featured ? "aspect-video lg:aspect-auto lg:h-full" : "aspect-video"
      }`}
    >
      {playing ? (
        video.youtubeId ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={youtubeEmbed(video.youtubeId)}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <video
            className="absolute inset-0 h-full w-full bg-black object-contain"
            src={video.src}
            poster={video.poster}
            autoPlay
            controls
            playsInline
          />
        )
      ) : (
        <button
          type="button"
          onClick={start}
          onMouseEnter={() => previewRef.current?.play().catch(() => {})}
          onMouseLeave={() => {
            const el = previewRef.current;
            if (el) {
              el.pause();
              el.currentTime = 0;
            }
          }}
          data-cursor="hover"
          aria-label={`Play ${video.title}`}
          className="absolute inset-0 h-full w-full text-left"
        >
          {video.youtubeId ? (
            <img
              src={youtubeThumb(video.youtubeId, "maxresdefault")}
              alt=""
              loading="lazy"
              onError={(e) => {
                const fallback = youtubeThumb(video.youtubeId!, "hqdefault");
                if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
                else e.currentTarget.style.visibility = "hidden";
              }}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <video
              ref={previewRef}
              src={video.src}
              poster={video.poster}
              muted
              loop
              playsInline
              preload="none"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

          <div className="absolute inset-0 flex items-center justify-center">
            <div
              className={`flex items-center justify-center rounded-full border border-white/50 bg-black/35 backdrop-blur-md transition-transform duration-300 group-hover:scale-110 ${
                featured ? "h-16 w-16" : "h-12 w-12"
              }`}
            >
              <Play
                className={`ml-0.5 fill-white text-white ${featured ? "h-6 w-6" : "h-5 w-5"}`}
              />
            </div>
          </div>

          <div className="absolute bottom-4 left-5 right-5 md:bottom-5">
            <div
              className="leading-tight tracking-[-0.01em] text-white"
              style={{
                fontFamily: displayFont,
                fontSize: featured ? "clamp(22px, 2.4vw, 32px)" : "18px",
                fontWeight: 400,
              }}
            >
              {video.title}
            </div>
            <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/65">
              {video.meta}
            </div>
          </div>
        </button>
      )}
    </div>
  );
}
