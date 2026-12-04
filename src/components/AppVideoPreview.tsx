import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type VideoPreview = {
  youtubeId: string;
  poster: string;
  title: string;
  description: string;
};

export function AppVideoPreview({ icon, video }: { icon: string; video?: VideoPreview }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (showPlayer) playerRef.current?.focus();
  }, [showPlayer]);

  return (
    <div className="mt-8 max-w-3xl">
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#081929] ring-1 ring-[#2a2a2a]">
        {!video ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4">
            <img
              src={icon}
              alt=""
              width={192}
              height={192}
              loading="lazy"
              className="size-[clamp(3rem,12vw,5rem)] rounded-2xl object-contain"
            />
            <p className="text-sm font-semibold text-[#f5f5f5]/75">Video preview coming soon</p>
          </div>
        ) : showPlayer ? (
          <iframe
            ref={playerRef}
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&playsinline=1`}
            title={video.title}
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowPlayer(true)}
            className="group absolute inset-0 flex size-full cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#fbbf24]"
          >
            <img
              src={video.poster}
              alt=""
              loading="lazy"
              className="absolute inset-0 size-full object-contain opacity-70"
            />
            <span className="relative inline-flex items-center gap-2 rounded-full bg-[#fbbf24] px-4 py-2.5 text-sm font-bold text-[#0a0a0a] transition-colors group-hover:bg-[#fcd34d]">
              <Play size={16} aria-hidden="true" />
              Play preview
            </span>
          </button>
        )}
      </div>
      {video && (
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
          <p className="text-[#f5f5f5]/60">{video.description}</p>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            className="font-semibold text-[#fbbf24] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbbf24]"
          >
            Watch on YouTube
          </a>
        </div>
      )}
    </div>
  );
}
