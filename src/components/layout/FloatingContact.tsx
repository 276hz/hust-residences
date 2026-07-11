"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone, MessageCircle, ArrowUp } from "lucide-react";
import { HOTLINE } from "@/constants/site";
import { useScrolled } from "@/hooks/useScrolled";
import { toTelHref } from "@/lib/utils";

export function FloatingContact() {
  const scrolled = useScrolled(480);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      <AnimatePresence>
        {scrolled && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Lên đầu trang"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-ivory text-charcoal shadow-elevated transition-colors hover:border-gold hover:text-gold"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href="https://zalo.me"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Nhắn tin qua Zalo"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-charcoal text-ivory shadow-floating transition-transform duration-base ease-luxe hover:scale-105"
      >
        <MessageCircle size={22} />
      </a>

      <a
        href={toTelHref(HOTLINE)}
        aria-label={`Gọi hotline ${HOTLINE}`}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-charcoal shadow-floating transition-transform duration-base ease-luxe hover:scale-105"
      >
        <Phone size={22} />
      </a>
    </div>
  );
}
