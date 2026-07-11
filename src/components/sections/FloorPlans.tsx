"use client";

import { motion } from "framer-motion";
import { BedDouble, Bath, Ruler } from "lucide-react";
import { FLOOR_PLANS } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

export function FloorPlans() {
  return (
    <section id="floor-plans" className="py-section-y">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Mặt bằng căn hộ"
          title="Bốn loại hình, một chuẩn thiết kế tối ưu"
          description="Mỗi mặt bằng được nghiên cứu kỹ lưỡng để tối đa hóa ánh sáng tự nhiên, luồng gió và sự riêng tư giữa các không gian sinh hoạt."
        />

        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer(0.08)}
        >
          {FLOOR_PLANS.map((plan) => (
            <motion.article key={plan.id} variants={fadeUp} className="card-luxe flex flex-col overflow-hidden">
              <ImagePlaceholder label={`Mặt bằng ${plan.type}`} className="aspect-[4/3]" />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg text-charcoal">{plan.type}</h3>
                <p className="mt-1 font-display text-2xl text-gold">{plan.price}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal-soft">{plan.description}</p>

                <dl className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-line pt-4 text-xs text-charcoal-soft">
                  <div className="flex items-center gap-1.5">
                    <Ruler size={14} aria-hidden="true" />
                    <dt className="sr-only">Diện tích</dt>
                    <dd>{plan.area}</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BedDouble size={14} aria-hidden="true" />
                    <dt className="sr-only">Phòng ngủ</dt>
                    <dd>{plan.bedrooms} PN</dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bath size={14} aria-hidden="true" />
                    <dt className="sr-only">Phòng tắm</dt>
                    <dd>{plan.bathrooms} WC</dd>
                  </div>
                </dl>

                <a href="#contact" className="btn-outline mt-5 w-full">
                  Yêu cầu tư vấn
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
