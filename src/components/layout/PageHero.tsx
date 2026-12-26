import Image from "next/image";
import type { ReactNode } from "react";
import MotionReveal from "@/components/motion/MotionReveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  children?: ReactNode;
};

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  children,
}: PageHeroProps) {
  return (
    <section className="iso-hero relative isolate mb-12 overflow-hidden rounded-[30px] border border-white/[0.07] bg-[#0d1322] px-6 py-8 sm:px-8 lg:min-h-82 lg:px-10 lg:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_45%,rgba(56,189,248,.12),transparent_32%),radial-gradient(circle_at_100%_0%,rgba(99,102,241,.10),transparent_28%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] bg-size-[44px_44px]" />

      <div className="relative grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_38%]">
        <MotionReveal className="max-w-2xl space-y-4">
          <span className="iso-chip inline-flex items-center rounded-full border border-sky-400/15 bg-sky-400/[0.07] px-3 py-1 text-xs text-sky-300">
            {eyebrow}
          </span>
          <h1 className="text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            {title}
          </h1>
          <p className="max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
            {description}
          </p>
          {children}
        </MotionReveal>

        <MotionReveal
          className="relative mx-auto h-52 w-full max-w-105 lg:h-64"
          delay={0.12}
        >
          <div className="absolute inset-8 rounded-full bg-sky-400/10 blur-3xl" />
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 1024px) 80vw, 38vw"
            className="iso-art object-contain"
          />
        </MotionReveal>
      </div>
    </section>
  );
}
