import { Heart, ShieldCheck, Zap } from "lucide-react";
import Image from "next/image";
import DownloadControls from "./download-controls";

export default function HomePage() {
  return (
    <main className="min-h-dvh bg-background px-5 pt-4 pb-10 lg:pb-0 sm:px-8 sm:pt-6 lg:px-12 xl:px-20">
      <div className="mx-auto w-full max-w-384">
        <header className="flex items-center gap-3 sm:gap-5">
          <Image
            width={56}
            height={56}
            src="/Glossy Red R Orbit Icon.webp"
            alt=""
            preload
            className="size-12 rounded-xl object-contain sm:size-14"
          />
          <p className="text-2xl font-semibold sm:text-2xl">Recurly</p>
        </header>

        <section className="grid items-center gap-8 pt-8 sm:pt-12 lg:min-h-[calc(100dvh-6rem)] lg:grid-cols-2 lg:gap-5 lg:pt-0 3xl:gap-16">
          <div className="flex flex-col items-start gap-8 sm:gap-10 lg:py-10">
            <div>
              <h1 className="mb-4 max-w-[12ch] text-[clamp(2.5rem,12.8vw,3.25rem)] font-extrabold leading-[1.02] tracking-tight sm:max-w-none sm:text-5xl md:text-6xl 3xl:text-7xl">
                Your subscriptions, under
                <span className="bg-linear-to-r from-[#f5694f] to-[#ea7a53] bg-clip-text text-transparent">
                  {" "}
                  control.
                </span>
              </h1>
              <p className="max-w-md text-base font-medium leading-relaxed text-gray-700 sm:text-lg">
                Track and manage all your subscriptions in one place,
                effortlessly.
              </p>
            </div>

            <DownloadControls />

            <div className="mt-1 flex w-full flex-wrap items-center justify-between gap-y-3 sm:mt-5 sm:justify-start sm:gap-x-5 lg:gap-x-3 xl:gap-x-5 min-[440px]:flex-nowrap max-[439px]:justify-start max-[439px]:gap-x-3">
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm sm:text-base lg:gap-1 lg:text-sm xl:gap-2 xl:text-base">
                <ShieldCheck
                  aria-hidden="true"
                  className="size-5 shrink-0 sm:size-6 lg:size-5 xl:size-6"
                />
                <span className="min-[530px]:hidden">Secure</span>
                <span className="hidden min-[530px]:inline">
                  Secure and Private
                </span>
              </div>
              <span
                aria-hidden="true"
                className="h-5 w-px shrink-0 bg-gray-800"
              />
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm sm:text-base lg:gap-1 lg:text-sm xl:gap-2 xl:text-base">
                <Zap
                  aria-hidden="true"
                  className="size-5 shrink-0 sm:size-6 lg:size-5 xl:size-6"
                />
                Fast &amp; Lightweight
              </div>
              <span
                aria-hidden="true"
                className="h-5 w-px shrink-0 bg-gray-800"
              />
              <div className="flex shrink-0 items-center gap-2 whitespace-nowrap text-sm sm:text-base lg:gap-1 lg:text-sm xl:gap-2 xl:text-base">
                <Heart
                  aria-hidden="true"
                  className="size-5 shrink-0 sm:size-6 lg:size-5 xl:size-6"
                />
                Built with Care
              </div>
            </div>
          </div>

          <Image
            width={1100}
            height={1000}
            src="/Overlapping Subscription Management Phones.webp"
            alt="Two phone screens showing Recurly subscription management"
            preload
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="mx-auto h-auto max-h-[72dvh] w-full max-w-176 object-contain lg:place-self-center"
          />
        </section>
      </div>
    </main>
  );
}
