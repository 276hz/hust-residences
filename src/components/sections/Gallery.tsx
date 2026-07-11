"use client";

import { useEffect, useRef } from "react";
import type { LightGallery } from "lightgallery/lightgallery";
import { GALLERY_IMAGES } from "@/constants/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { placeholderImage } from "@/lib/placeholderImage";
import { Reveal } from "@/components/ui/Reveal";
import { Expand } from "lucide-react";

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lgInstance = useRef<LightGallery | null>(null);

  useEffect(() => {
    let mounted = true;

    async function initLightGallery() {
      const { default: lightGallery } = await import("lightgallery");
      const lgZoom = (await import("lightgallery/plugins/zoom")).default;
      const lgThumbnail = (await import("lightgallery/plugins/thumbnail")).default;

      if (!mounted || !containerRef.current) return;

      lgInstance.current = lightGallery(containerRef.current, {
        plugins: [lgZoom, lgThumbnail],
        speed: 350,
        selector: ".gallery-item",
        download: false,
        licenseKey: "non-commercial",
      });
    }

    initLightGallery();

    return () => {
      mounted = false;
      lgInstance.current?.destroy();
    };
  }, []);

  return (
    <section id="gallery" className="py-section-y">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Thư viện hình ảnh"
          title="Từng góc nhìn, một câu chuyện thiết kế"
          description="Khám phá không gian sống qua kiến trúc, nội thất, tiện ích và cảnh quan của dự án."
        />

        <div
          ref={containerRef}
          className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4 [&>*]:break-inside-avoid"
        >
          {GALLERY_IMAGES.map((image, i) => {
            const src = placeholderImage(image.alt, 1200, i % 3 === 0 ? 1500 : 900);
            return (
              <Reveal key={image.id} delay={(i % 6) * 0.04}>
                <a
                  href={src}
                  className="gallery-item group relative block overflow-hidden rounded-lg border border-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                  data-sub-html={`<p>${image.alt}</p>`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full transition-transform duration-slow ease-luxe group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end bg-charcoal/0 p-4 opacity-0 transition-all duration-base group-hover:bg-charcoal/40 group-hover:opacity-100">
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-eyebrow text-ivory">
                      <Expand size={14} aria-hidden="true" /> {image.category}
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
