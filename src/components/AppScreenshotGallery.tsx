import * as Dialog from "@radix-ui/react-dialog";

export type ScreenshotGallery = {
  description: string;
  screenshots: readonly { src: string; alt: string; caption: string }[];
  size: { width: number; height: number };
};

export function AppScreenshotGallery({
  screenshots,
  size,
}: Pick<ScreenshotGallery, "screenshots" | "size">) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 sm:gap-5">
      {screenshots.map(({ src, alt, caption }) => (
        <div key={src} className="w-[155px] shrink-0 sm:w-[185px]">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={`View ${caption} screenshot`}
                className="group w-full text-left"
              >
                <div className="overflow-hidden rounded-[2rem] border border-[#272727] shadow-[0_8px_40px_rgba(0,0,0,0.55)] transition-[border-color] group-hover:border-[#fbbf24]/40">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    {...size}
                    className="block w-full"
                  />
                </div>
                <p className="mt-2.5 text-center text-xs text-[#f5f5f5]/40 transition-colors group-hover:text-[#f5f5f5]/60">
                  {caption}
                </p>
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <Dialog.Overlay className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
                <Dialog.Content
                  aria-describedby={undefined}
                  className="relative z-10 flex max-h-[90dvh] w-full max-w-xs flex-col items-center gap-4 text-[#f5f5f5] sm:max-w-sm"
                >
                  <Dialog.Close
                    aria-label="Close screenshot"
                    className="self-end rounded-full border border-[#2a2a2a] bg-[#111] p-2 text-[#f5f5f5]/60 transition-colors hover:border-[#fbbf24]/40 hover:text-[#fbbf24]"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="18" y1="6" x2="6" y2="18" />
                      <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                  </Dialog.Close>
                  <div className="overflow-hidden rounded-[2.5rem] border border-[#272727] shadow-[0_16px_60px_rgba(0,0,0,0.8)]">
                    <img
                      src={src}
                      alt={alt}
                      className="block max-h-[min(75dvh,calc(90dvh_-_6rem))] w-auto object-contain"
                    />
                  </div>
                  <Dialog.Title asChild>
                    <p className="text-sm font-medium text-[#f5f5f5]/60">
                      {caption}
                      <span className="sr-only"> screenshot</span>
                    </p>
                  </Dialog.Title>
                </Dialog.Content>
              </div>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      ))}
    </div>
  );
}
