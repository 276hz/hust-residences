"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { HERO } from "@/constants/site";
import { EASE } from "@/lib/motion";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-end overflow-hidden">
      <div className="absolute inset-0">
        <ImagePlaceholder
          label="Ảnh toàn cảnh dự án — thay bằng ảnh thật"
          variant="dark"
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
      </div>

      <motion.div
        className="container-luxe relative z-10 pb-24 pt-40 sm:pb-32"
        initial="hidden"
        animate="show"
        variants={container}
      >
        <motion.p variants={item} className="eyebrow text-gold-light">
          {HERO.eyebrow}
        </motion.p>
        <motion.h1
          variants={item}
          className="mt-6 max-w-4xl text-4xl leading-[1.08] text-ivory xs:text-5xl md:text-6xl lg:text-7xl"
        >
          {HERO.title}
        </motion.h1>
        <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
          {HERO.subtitle}
        </motion.p>
        <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
          <a href={HERO.primaryCta.href} className="btn-gold">
            {HERO.primaryCta.label}
          </a>
          <a
            href={HERO.secondaryCta.href}
            className="btn border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal"
          >
            {HERO.secondaryCta.label}
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#overview"
        aria-label="Cuộn xuống để xem thêm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-ivory/70 transition-colors hover:text-ivory"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <ChevronDown size={22} />
        </motion.span>
      </motion.a>
    </section>
  );
}
