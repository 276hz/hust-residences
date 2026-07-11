"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { WHY_CHOOSE } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

export function WhyChoose() {
  return (
    <section id="why-choose" className="bg-ivory-deep py-section-y">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Vì sao chọn nơi đây"
          title="Sáu lý do định hình một chuẩn sống khác biệt"
          align="center"
          className="mx-auto"
        />

        <motion.div
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer(0.08)}
        >
          {WHY_CHOOSE.map((item) => {
            const Icon = Icons[item.icon as keyof typeof Icons] as Icons.LucideIcon;
            return (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className="card-luxe group p-8 transition-transform duration-base ease-luxe hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-gold/10 text-gold transition-colors group-hover:bg-gold group-hover:text-charcoal">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl text-charcoal">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
