"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  return (
    <section id="testimonials" className="py-section-y">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Cư dân nói gì"
          title="Những trải nghiệm sống thực tế"
          align="center"
          className="mx-auto"
        />

        <div className="mt-14">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {TESTIMONIALS.map((testimonial) => (
                <div key={testimonial.name} className="min-w-0 flex-[0_0_100%] px-2 sm:flex-[0_0_60%] lg:flex-[0_0_44%]">
                  <motion.figure
                    initial={{ opacity: 0.4, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="card-luxe flex h-full flex-col p-8"
                  >
                    <Quote className="text-gold" size={28} aria-hidden="true" />
                    <blockquote className="mt-4 flex-1 text-base leading-relaxed text-charcoal">
                      "{testimonial.quote}"
                    </blockquote>
                    <figcaption className="mt-6 border-t border-line pt-4">
                      <p className="text-sm font-semibold text-charcoal">{testimonial.name}</p>
                      <p className="text-xs text-charcoal-soft">{testimonial.role}</p>
                    </figcaption>
                  </motion.figure>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Đánh giá trước"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Chọn đánh giá">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={selectedIndex === i}
                  aria-label={`Đánh giá của ${t.name}`}
                  onClick={() => scrollTo(i)}
                  className={cn(
                    "h-2.5 w-2.5 rounded-full transition-all duration-base",
                    selectedIndex === i ? "w-6 bg-gold" : "bg-line",
                  )}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={scrollNext}
              aria-label="Đánh giá tiếp theo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
