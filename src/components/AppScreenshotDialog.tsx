import * as Dialog from "@radix-ui/react-dialog";
import type { ReactElement } from "react";

export type AppScreenshot = { src: string; alt: string; caption: string };

export function AppScreenshotDialog({
  screenshot: { src, alt, caption },
  children,
}: {
  screenshot: AppScreenshot;
  children: ReactElement;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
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
            <div className="max-w-full overflow-hidden rounded-[2.5rem] border border-[#272727] shadow-[0_16px_60px_rgba(0,0,0,0.8)]">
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
  );
}
