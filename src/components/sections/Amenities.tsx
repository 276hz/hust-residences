"use client";

import * as Icons from "lucide-react";
import { motion } from "framer-motion";
import { AMENITIES } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { staggerContainer, fadeUp, viewportOnce, slideInRight } from "@/lib/motion";

export function Amenities() {
  return (
    <section id="amenities" className="py-section-y">
      <div className="container-luxe grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionHeading
            eyebrow="Tiện ích nội khu"
            title="Một hệ sinh thái sống trọn vẹn, không cần rời khỏi nhà"
            description="Từ thư giãn đến rèn luyện, từ kết nối cộng đồng đến chăm sóc sức khỏe — mọi tiện ích được đặt trong bán kính vài bước chân."
          />

          <motion.div
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            variants={staggerContainer(0.06)}
          >
            {AMENITIES.map((amenity) => {
              const Icon = Icons[amenity.icon as keyof typeof Icons] as Icons.LucideIcon;
              return (
                <motion.div
                  key={amenity.title}
                  variants={fadeUp}
                  className="flex items-start gap-3 rounded-md border border-line bg-surface p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gold/10 text-gold">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{amenity.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal-soft">{amenity.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={slideInRight}
          className="grid grid-cols-2 gap-4"
        >
          <ImagePlaceholder label="Bể bơi vô cực" className="col-span-2 aspect-[16/10] rounded-lg" />
          <ImagePlaceholder label="Phòng gym" className="aspect-square rounded-lg" />
          <ImagePlaceholder label="Vườn thiền" className="aspect-square rounded-lg" />
        </motion.div>
      </div>
    </section>
  );
}
