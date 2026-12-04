import { AppScreenshotDialog, type AppScreenshot } from "./AppScreenshotDialog";

export type ScreenshotGallery = {
  screenshots: readonly AppScreenshot[];
  size: { width: number; height: number };
};

export function AppScreenshotGallery({ screenshots, size }: ScreenshotGallery) {
  return (
    <div className="flex gap-[clamp(1rem,2.5vw,1.25rem)] overflow-x-auto pb-4">
      {screenshots.map((screenshot) => (
        <div key={screenshot.src} className="w-[clamp(9.6875rem,24vw,11.5625rem)] shrink-0">
          <AppScreenshotDialog screenshot={screenshot}>
            <button
              type="button"
              aria-label={`View ${screenshot.caption} screenshot`}
              className="group w-full text-left"
            >
              <div className="overflow-hidden rounded-[2rem] border border-[#272727] shadow-[0_8px_40px_rgba(0,0,0,0.55)] transition-[border-color] group-hover:border-[#fbbf24]/40">
                <img
                  src={screenshot.src}
                  alt={screenshot.alt}
                  loading="lazy"
                  decoding="async"
                  {...size}
                  className="block w-full"
                />
              </div>
              <p className="mt-2.5 text-center text-xs text-[#f5f5f5]/40 transition-colors group-hover:text-[#f5f5f5]/60">
                {screenshot.caption}
              </p>
            </button>
          </AppScreenshotDialog>
        </div>
      ))}
    </div>
  );
}
