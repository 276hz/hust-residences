"use client";

import * as Icons from "lucide-react";
import { OVERVIEW_INTRO, OVERVIEW_STATS } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";
import { motion } from "framer-motion";

export function Overview() {
  return (
    <section id="overview" className="section-y py-section-y">
      <div className="container-luxe">
        <SectionHeading
          eyebrow={OVERVIEW_INTRO.eyebrow}
          title={OVERVIEW_INTRO.title}
          description={OVERVIEW_INTRO.body}
        />

        <motion.div
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer(0.08)}
        >
          {OVERVIEW_STATS.map((stat) => {
            const Icon = Icons[stat.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <motion.div key={stat.label} variants={fadeUp} className="bg-ivory p-6 sm:p-8">
                <Icon className="text-gold" size={24} aria-hidden="true" />
                <p className="mt-4 text-xs font-semibold uppercase tracking-eyebrow text-charcoal-soft">
                  {stat.label}
                </p>
                <p className="mt-1 font-display text-lg text-charcoal sm:text-xl">{stat.value}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
