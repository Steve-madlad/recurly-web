"use client";

import confetti from "canvas-confetti";
import {
  ArrowDownToLine,
  Box,
  Check,
  ChevronDown,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const versions = ["1.0.1", "1.0.0"] as const;
type Version = (typeof versions)[number];

type Download = {
  name: string;
  file: string;
  label: string;
};

const downloads: Record<Version, Download[]> = {
  "1.0.1": [
    {
      name: "arm64-v8a",
      file: "/recurly-arm64-v8a-v1.0.1.apk",
      label: "Android · ARM 64-bit",
    },
    {
      name: "Universal",
      file: "https://github.com/Steve-madlad/native-subscription/releases/download/v1.0.1/recurly-universal.apk",
      label: "Android · Universal",
    },
  ],
  "1.0.0": [
    {
      name: "arm64-v8a",
      file: "/recurly-arm64-v8a-v1.0.0.apk",
      label: "Android · ARM 64-bit",
    },
  ],
};
const githubUrl = "https://github.com/Steve-madlad/native-subscription.git";

export default function DownloadControls() {
  const [version, setVersion] = useState<Version>("1.0.1");
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [versionOpen, setVersionOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const downloadMenuRef = useRef<HTMLDivElement>(null);
  const versionMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (!downloadMenuRef.current?.contains(target)) setDownloadOpen(false);
      if (!versionMenuRef.current?.contains(target)) setVersionOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDownloaded(false);
        setDownloadOpen(false);
        setVersionOpen(false);
      }
      if (downloaded && event.key === "Tab") {
        const dialog = document.querySelector('[role="dialog"]');
        const focusable = dialog?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    if (downloaded) closeButtonRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [downloaded]);

  function startDownload(file: string) {
    const anchor = document.createElement("a");
    const url = new URL(file, window.location.href);
    anchor.href = url.href;
    if (url.origin === window.location.origin) {
      anchor.download = file.split("/").pop() ?? "recurly.apk";
    } else {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
    }
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setDownloadOpen(false);
    setDownloaded(true);
  }

  function celebrateAndVisitGithub() {
    confetti({
      particleCount: 150,
      spread: 90,
      startVelocity: 38,
      origin: { y: 0.65 },
      colors: ["#f5694f", "#ffbf3f", "#243b6b", "#78b77b"],
      disableForReducedMotion: true,
    });
    window.setTimeout(() => {
      window.open(githubUrl, "_blank", "noopener,noreferrer");
    }, 1200);
  }

  return (
    <>
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-5">
        <div
          ref={downloadMenuRef}
          className="relative flex w-full rounded-full bg-accent text-white shadow-[0_10px_30px_rgba(245,105,79,0.28)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(245,105,79,0.36)] min-[480px]:w-auto"
        >
          <button
            type="button"
            onClick={() => startDownload(downloads[version][0].file)}
            className="flex min-h-14 flex-1 items-center justify-center gap-3 rounded-l-full px-5 text-sm font-medium sm:text-base"
          >
            <ArrowDownToLine aria-hidden="true" className="size-5 shrink-0" />
            Download Recurly
          </button>
          <button
            type="button"
            aria-label="Choose Android architecture"
            aria-controls="download-options"
            aria-expanded={downloadOpen}
            onClick={() => {
              setDownloadOpen((open) => !open);
              setVersionOpen(false);
            }}
            className="flex min-h-14 items-center justify-center rounded-r-full border-l border-white/40 px-4"
          >
            <ChevronDown aria-hidden="true" className="size-5 shrink-0" />
          </button>

          {downloadOpen && (
            <div
              id="download-options"
              aria-label="Android downloads"
              className="absolute left-0 top-full z-20 min-w-full overflow-hidden rounded-2xl border border-black/10 bg-white p-2 text-gray-900 shadow-xl"
            >
              {downloads[version].map((architecture) => (
                <button
                  key={architecture.name}
                  type="button"
                  onClick={() => startDownload(architecture.file)}
                  className="group flex w-full items-center rounded-xl px-4 py-3 text-left hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="flex flex-col items-start">
                    <span className="font-semibold">{architecture.name}</span>
                    <span className="text-xs text-gray-600">
                      {architecture.label}
                    </span>
                    {architecture.name === "arm64-v8a" && (
                      <span className="mt-1 flex items-center gap-1 text-xs font-medium text-accent">
                        Recommended
                        <Check aria-hidden="true" className="size-3.5" />
                      </span>
                    )}
                  </span>
                  <ArrowDownToLine
                    aria-hidden="true"
                    className="ml-auto size-5 shrink-0 text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div
          ref={versionMenuRef}
          className="relative w-full min-[480px]:w-auto"
        >
          <button
            type="button"
            aria-controls="version-options"
            aria-expanded={versionOpen}
            onClick={() => {
              setVersionOpen((open) => !open);
              setDownloadOpen(false);
            }}
            className="flex min-h-14 w-full items-center justify-start gap-3 rounded-full border border-gray-500 bg-background px-5 text-sm shadow-[0_8px_24px_rgba(68,64,60,0.12)] transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(68,64,60,0.18)] sm:text-base min-[480px]:min-w-60"
          >
            <Box aria-hidden="true" className="size-5 shrink-0" />
            <span>Version {version}</span>
            <ChevronDown
              aria-hidden="true"
              className="ml-auto size-5 shrink-0"
            />
          </button>
          {versionOpen && (
            <div
              id="version-options"
              aria-label="App version"
              className="absolute left-0 top-full z-20 w-full rounded-2xl border border-black/10 bg-white p-2 text-gray-900 shadow-xl"
            >
              {versions.map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={version === item}
                  onClick={() => {
                    setVersion(item);
                    setVersionOpen(false);
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left hover:bg-orange-50 focus-visible:outline-2 focus-visible:outline-accent"
                >
                  Version {item}
                  {version === item && (
                    <Check aria-hidden="true" className="ml-auto size-4" />
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {downloaded && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDownloaded(false);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="thanks-title"
            aria-describedby="thanks-copy"
            className="relative w-full max-w-md rounded-3xl bg-background p-7 text-center shadow-2xl sm:p-9"
          >
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close dialog"
              onClick={() => setDownloaded(false)}
              className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-accent"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
            <div className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-accent/15 text-accent">
              <Check aria-hidden="true" className="size-7" />
            </div>
            <h2 id="thanks-title" className="text-2xl font-bold">
              Thanks for downloading Recurly!
            </h2>
            <p id="thanks-copy" className="mt-3 text-gray-700">
              We hope it makes keeping track of subscriptions a little easier.
              If you like the project, please consider giving it a star on
              GitHub.
            </p>
            <button
              type="button"
              onClick={celebrateAndVisitGithub}
              className="mt-6 inline-flex gap-3 group min-h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-white hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Star the project on GitHub{" "}
              <Star
                color="yellow"
                fill="yellow"
                className="group-hover:-translate-y-1 group-hover:rotate-9 group-hover:scale-110 duration-200"
              />
            </button>
          </section>
        </div>
      )}
    </>
  );
}
