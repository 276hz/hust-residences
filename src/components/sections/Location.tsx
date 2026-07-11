"use client";

import { motion } from "framer-motion";
import { Navigation2 } from "lucide-react";
import {
  GOOGLE_MAPS_EMBED_URL,
  GOOGLE_MAPS_LINK,
  LOCATION,
  NEARBY_PLACES,
} from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerContainer, fadeUp, viewportOnce, slideInLeft } from "@/lib/motion";

export function Location() {
  return (
    <section id="location" className="bg-ivory-deep py-section-y">
      <div className="container-luxe grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-start">
        <div>
          <SectionHeading
            eyebrow="Vị trí kết nối"
            title="Trung tâm của mọi tiện ích thành phố"
            description={`${LOCATION} — nơi giao thoa giữa nhịp sống học thuật và tiện nghi đô thị, chỉ vài phút tới các điểm đến quan trọng nhất Hà Nội.`}
          />

          <motion.ul
            className="mt-10 divide-y divide-line rounded-lg border border-line bg-surface"
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.05)}
          >
            {NEARBY_PLACES.map((place) => (
              <motion.li key={place.name} variants={fadeUp} className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-sm font-semibold text-charcoal">{place.name}</p>
                  <p className="text-xs uppercase tracking-wide text-charcoal-soft">{place.category}</p>
                </div>
                <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gold/10 px-3 py-1.5 text-xs font-semibold text-bronze">
                  <Navigation2 size={12} aria-hidden="true" />
                  {place.time}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={slideInLeft}
          className="overflow-hidden rounded-lg border border-line shadow-elevated"
        >
          <iframe
            title={`Bản đồ vị trí ${LOCATION}`}
            src={GOOGLE_MAPS_EMBED_URL}
            width="100%"
            height="480"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[360px] w-full sm:h-[480px]"
          />
          <div className="flex items-center justify-between bg-surface p-4">
            <p className="text-sm text-charcoal-soft">{LOCATION}</p>
            <a
              href={GOOGLE_MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-gold hover:text-bronze"
            >
              Chỉ đường →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
