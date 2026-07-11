"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PRICING_PLANS } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

export function Pricing() {
  return (
    <section id="pricing" className="bg-ivory-deep py-section-y">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Chính sách giá"
          title="Đầu tư cho một chuẩn sống xứng tầm"
          description="Bảng giá dưới đây mang tính tham khảo tại thời điểm mở bán giai đoạn 1. Liên hệ đội ngũ tư vấn để nhận báo giá và chính sách ưu đãi mới nhất."
          align="center"
          className="mx-auto"
        />

        <motion.div
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          variants={staggerContainer(0.1)}
        >
          {PRICING_PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              variants={fadeUp}
              className={cn(
                "flex flex-col rounded-lg border p-8",
                plan.highlight
                  ? "border-gold bg-charcoal text-ivory shadow-floating lg:-translate-y-4"
                  : "border-line bg-surface text-charcoal",
              )}
            >
              {plan.highlight && (
                <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-eyebrow text-charcoal">
                  Phổ biến nhất
                </span>
              )}
              <h3 className="font-display text-2xl">{plan.name}</h3>
              <p className={cn("mt-1 text-sm", plan.highlight ? "text-ivory/70" : "text-charcoal-soft")}>
                {plan.type}
              </p>
              <p className="mt-6 font-display text-3xl text-gold">{plan.priceFrom}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    <span className={plan.highlight ? "text-ivory/85" : "text-charcoal-soft"}>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn("mt-8 w-full", plan.highlight ? "btn-gold" : "btn-outline")}
              >
                Yêu cầu báo giá
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
