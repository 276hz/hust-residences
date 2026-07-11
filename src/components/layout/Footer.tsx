import { Facebook, Youtube, Linkedin, MessageCircle, MapPin, Phone, Mail } from "lucide-react";
import {
  NAV_LINKS,
  PROJECT_NAME,
  PROJECT_SHORT_NAME,
  LOCATION,
  HOTLINE,
  EMAIL,
  DEVELOPER_NAME,
  SOCIAL_LINKS,
} from "@/constants/site";
import { toMailHref, toTelHref } from "@/lib/utils";

const ICONS = { Facebook, Youtube, Linkedin, MessageCircle } as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ivory-deep">
      <div className="container-luxe grid grid-cols-1 gap-12 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-2xl font-semibold text-charcoal">{PROJECT_SHORT_NAME}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal-soft">
            {PROJECT_NAME} là dự án căn hộ cao cấp do {DEVELOPER_NAME} phát triển, kiến tạo chuẩn sống mới
            tại {LOCATION}.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIAL_LINKS.map((social) => {
              const Icon = ICONS[social.icon as keyof typeof ICONS];
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-charcoal-soft transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon size={18} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-bronze">Điều hướng</p>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-charcoal-soft hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-eyebrow text-bronze">Liên hệ</p>
          <ul className="mt-4 space-y-3 text-sm text-charcoal-soft">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{LOCATION}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0" aria-hidden="true" />
              <a href={toTelHref(HOTLINE)} className="hover:text-gold">
                {HOTLINE}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0" aria-hidden="true" />
              <a href={toMailHref(EMAIL)} className="hover:text-gold">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6">
        <div className="container-luxe flex flex-col items-center justify-between gap-2 text-xs text-charcoal-soft sm:flex-row">
          <p>
            © {year} {DEVELOPER_NAME}. Bảo lưu mọi quyền.
          </p>
          <p>Thông tin trên trang chỉ mang tính minh họa và có thể thay đổi theo thiết kế thực tế.</p>
        </div>
      </div>
    </footer>
  );
}
