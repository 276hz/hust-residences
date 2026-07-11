"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Moon, Sun, Phone } from "lucide-react";
import { NAV_LINKS, HOTLINE, PROJECT_SHORT_NAME } from "@/constants/site";
import { useScrolled } from "@/hooks/useScrolled";
import { useTheme } from "./ThemeProvider";
import { cn, toTelHref } from "@/lib/utils";
import { EASE } from "@/lib/motion";

export function Navbar() {
  const scrolled = useScrolled(16);
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-base ease-luxe",
        scrolled || open
          ? "bg-ivory/90 shadow-soft backdrop-blur-md border-b border-line"
          : "bg-transparent",
      )}
    >
      <nav className="container-luxe flex h-20 items-center justify-between" aria-label="Điều hướng chính">
        <a href="#top" className="font-display text-xl font-semibold tracking-wide text-charcoal">
          {PROJECT_SHORT_NAME}
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-charcoal-soft transition-colors duration-fast hover:text-gold"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Chuyển sang chế độ tối" : "Chuyển sang chế độ sáng"}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal transition-colors hover:border-gold hover:text-gold"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <a href="#contact" className="btn-gold">
            Đặt lịch tham quan
          </a>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Đóng menu" : "Mở menu"}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="overflow-hidden border-t border-line bg-ivory md:hidden"
          >
            <ul className="container-luxe flex flex-col gap-1 py-4">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block min-h-[44px] py-3 text-base font-medium text-charcoal"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-3">
                <a href={toTelHref(HOTLINE)} className="btn-outline w-full">
                  <Phone size={16} /> {HOTLINE}
                </a>
                <a href="#contact" onClick={() => setOpen(false)} className="btn-gold w-full">
                  Đặt lịch tham quan
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
