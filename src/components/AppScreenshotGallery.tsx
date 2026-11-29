import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";

export type ScreenshotGallery = {
  description: string;
  screenshots: readonly { src: string; alt: string; caption: string }[];
  size: { width: number; height: number };
};

export function AppScreenshotGallery({ screenshots, size }: ScreenshotGallery) {
  return (
    <ul className="flex gap-4 overflow-x-auto px-1 py-2 sm:gap-5">
      {screenshots.map(({ src, alt, caption }) => (
        <li key={src} className="w-[155px] shrink-0 sm:w-[185px]">
          <Dialog.Root>
            <Dialog.Trigger asChild>
              <button
                type="button"
                aria-label={`View ${caption} screenshot`}
                className="group w-full cursor-pointer rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbbf24]"
              >
                <span className="block overflow-hidden rounded-[2rem] border border-[#272727] transition-colors group-hover:border-[#fbbf24]/40">
                  <img
                    src={src}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    {...size}
                    className="block w-full"
                  />
                </span>
                <span className="mt-2.5 block text-center text-sm text-[#f5f5f5]/65 group-hover:text-[#f5f5f5]">
                  {caption}
                </span>
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm" />
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed left-1/2 top-1/2 z-50 flex w-[calc(100%_-_2rem)] max-w-sm -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 text-[#f5f5f5]"
              >
                <Dialog.Close
                  aria-label="Close screenshot"
                  className="flex size-11 cursor-pointer items-center justify-center self-end rounded-full border border-[#2a2a2a] bg-[#111] hover:text-[#fbbf24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#fbbf24]"
                >
                  <X size={20} aria-hidden="true" />
                </Dialog.Close>
                <img
                  src={src}
                  alt={alt}
                  {...size}
                  className="max-h-[min(72dvh,calc(100dvh_-_7rem))] w-auto max-w-full rounded-[2rem] border border-[#272727] object-contain shadow-2xl"
                />
                <Dialog.Title className="text-center text-sm font-medium">{caption}</Dialog.Title>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </li>
      ))}
    </ul>
  );
}
