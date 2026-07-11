"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, CheckCircle2, MapPin, Phone, Mail, Clock } from "lucide-react";
import { contactFormSchema, type ContactFormSchema } from "@/lib/validation";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EMAIL, HOTLINE, LOCATION, GOOGLE_MAPS_LINK, FLOOR_PLANS } from "@/constants/site";
import { cn, toMailHref, toTelHref } from "@/lib/utils";
import { EASE } from "@/lib/motion";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormSchema>({ resolver: zodResolver(contactFormSchema) });

  const onSubmit = async (data: ContactFormSchema) => {
    setStatus("submitting");
    // Wire this up to NEXT_PUBLIC_CONTACT_ENDPOINT / your CRM or email API route.
    await new Promise((resolve) => setTimeout(resolve, 900));
    console.log("Contact form submission:", data);
    setStatus("success");
    reset();
  };

  return (
    <section id="contact" className="py-section-y">
      <div className="container-luxe grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionHeading
            eyebrow="Liên hệ tư vấn"
            title="Đặt lịch tham quan nhà mẫu"
            description="Để lại thông tin, đội ngũ tư vấn viên sẽ liên hệ trong vòng 24 giờ để sắp xếp lịch tham quan phù hợp."
          />

          <ul className="mt-10 space-y-5">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-charcoal">Địa chỉ</p>
                <a href={GOOGLE_MAPS_LINK} target="_blank" rel="noopener noreferrer" className="text-sm text-charcoal-soft hover:text-gold">
                  {LOCATION}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-charcoal">Hotline</p>
                <a href={toTelHref(HOTLINE)} className="text-sm text-charcoal-soft hover:text-gold">
                  {HOTLINE}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-charcoal">Email</p>
                <a href={toMailHref(EMAIL)} className="text-sm text-charcoal-soft hover:text-gold">
                  {EMAIL}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-charcoal">Giờ làm việc</p>
                <p className="text-sm text-charcoal-soft">8:00 – 20:00, tất cả các ngày trong tuần</p>
              </div>
            </li>
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="card-luxe p-6 sm:p-10"
        >
          {status === "success" ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <CheckCircle2 className="text-success" size={48} aria-hidden="true" />
              <h3 className="mt-4 text-xl text-charcoal">Cảm ơn bạn đã liên hệ!</h3>
              <p className="mt-2 max-w-sm text-sm text-charcoal-soft">
                Chúng tôi đã nhận được thông tin và sẽ liên hệ lại trong vòng 24 giờ làm việc.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-6">
                Gửi yêu cầu khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Họ và tên
                  </label>
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={cn(
                      "min-h-[44px] w-full rounded-md border bg-surface px-4 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-gold",
                      errors.name ? "border-error" : "border-line",
                    )}
                    {...register("name")}
                  />
                  {errors.name && (
                    <p id="name-error" role="alert" className="mt-1.5 text-xs text-error">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
                    Số điện thoại
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={cn(
                      "min-h-[44px] w-full rounded-md border bg-surface px-4 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-gold",
                      errors.phone ? "border-error" : "border-line",
                    )}
                    {...register("phone")}
                  />
                  {errors.phone && (
                    <p id="phone-error" role="alert" className="mt-1.5 text-xs text-error">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={cn(
                    "min-h-[44px] w-full rounded-md border bg-surface px-4 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-gold",
                    errors.email ? "border-error" : "border-line",
                  )}
                  {...register("email")}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-1.5 text-xs text-error">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="interest" className="mb-1.5 block text-sm font-medium text-charcoal">
                  Loại căn hộ quan tâm
                </label>
                <select
                  id="interest"
                  defaultValue=""
                  aria-invalid={!!errors.interest}
                  aria-describedby={errors.interest ? "interest-error" : undefined}
                  className={cn(
                    "min-h-[44px] w-full rounded-md border bg-surface px-4 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-gold",
                    errors.interest ? "border-error" : "border-line",
                  )}
                  {...register("interest")}
                >
                  <option value="" disabled>
                    Chọn loại căn hộ
                  </option>
                  {FLOOR_PLANS.map((plan) => (
                    <option key={plan.id} value={plan.type}>
                      {plan.type}
                    </option>
                  ))}
                </select>
                {errors.interest && (
                  <p id="interest-error" role="alert" className="mt-1.5 text-xs text-error">
                    {errors.interest.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
                  Lời nhắn <span className="font-normal text-charcoal-soft">(không bắt buộc)</span>
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full rounded-md border border-line bg-surface px-4 py-2.5 text-sm text-charcoal outline-none transition-colors focus:border-gold"
                  {...register("message")}
                />
              </div>

              <button type="submit" disabled={status === "submitting"} className="btn-gold w-full">
                {status === "submitting" ? (
                  <>
                    <Loader2 className="animate-spin" size={18} aria-hidden="true" />
                    Đang gửi...
                  </>
                ) : (
                  "Gửi yêu cầu tư vấn"
                )}
              </button>

              <p className="text-center text-xs text-charcoal-soft">
                Bằng việc gửi biểu mẫu, bạn đồng ý để chúng tôi liên hệ tư vấn theo thông tin đã cung cấp.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
