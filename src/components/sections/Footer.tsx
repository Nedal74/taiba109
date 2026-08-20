"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Footer() {
  const phoneNumber = "966533086068";
  const email = "INFO@DIE.SA";

  const whatsappUrl = `https://wa.me/${phoneNumber}`;
  const emailUrl = `mailto:${email}`;

  const mapsUrl = siteConfig.location.googleMapsUrl || "#";
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden bg-deep-navy text-white"
    >
      {/* Top Line */}
      <div className="h-px w-full bg-white/10" />

      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-12 lg:py-20">

        {/* =========================
            MAIN FOOTER GRID
        ========================= */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* =========================
              BRAND / LOGO
          ========================= */}
          <div className="text-right">

            <Link
              href="#hero"
              aria-label="طيبة 109"
              className="inline-flex items-center transition-opacity duration-300 hover:opacity-80"
            >
              <Image
                src="/images/hero/logodiamond.png"
                alt="DIE"
                width={160}
                height={90}
                className="h-auto w-[140px] object-contain"
                priority
              />
            </Link>

            <p className="mt-6 max-w-xs text-base leading-8 text-white/60">
              مشروع سكني يضم وحدات سكنية متنوعة تشمل
              الشقق والدوبلكسات بمساحات وتصاميم مختلفة.
            </p>

            {/* =========================
                SOCIAL MEDIA
            ========================= */}
            <div className="mt-7 flex items-center gap-3">

              {/* Instagram */}
              <a
                href="https://www.instagram.com/die.sa7/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-gold hover:bg-gold"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current text-white/70 transition-colors group-hover:text-deep-navy"
                  strokeWidth="1.7"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="4"
                  />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://www.tiktok.com/@die.sa7?lang=ar"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="group flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-gold hover:bg-gold"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-current text-white/70 transition-colors group-hover:text-deep-navy"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-3.77V2h-3.47v13.24a2.89 2.89 0 1 1-2-2.74V9a6.36 6.36 0 1 0 6.36 6.36V8.85a8.16 8.16 0 0 0 4.77 1.52V6.9a4.84 4.84 0 0 1-1.89-.21Z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="group flex h-11 w-11 items-center justify-center border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-gold hover:bg-gold"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 fill-none stroke-current text-white/70 transition-colors group-hover:text-deep-navy"
                  strokeWidth="1.7"
                >
                  <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.5Z" />

                  <path d="M9 8.5c.2-.4.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.1.2-.1.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6 0l.7-.5c.2-.1.4-.1.6 0l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.5-.5.7-.5.2-1.1.3-1.7.1-1-.3-2.1-.9-3.1-1.9-1-1-1.6-2.1-1.9-3.1-.2-.6-.1-1.2.1-1.7Z" />
                </svg>
              </a>

            </div>
          </div>


          {/* =========================
              NAVIGATION
          ========================= */}
          <div className="text-right">

            <h3 className="mb-6 text-lg font-semibold text-gold">
              التنقل
            </h3>

            <nav className="flex flex-col gap-4">

              <Link
                href="#hero"
                className="text-white/65 transition-colors hover:text-gold"
              >
                الرئيسية
              </Link>

              <Link
                href="#about"
                className="text-white/65 transition-colors hover:text-gold"
              >
                عن المشروع
              </Link>

              <Link
                href="#units"
                className="text-white/65 transition-colors hover:text-gold"
              >
                الوحدات
              </Link>

              <Link
                href="#location"
                className="text-white/65 transition-colors hover:text-gold"
              >
                الموقع
              </Link>

              <Link
                href="#warranties"
                className="text-white/65 transition-colors hover:text-gold"
              >
                الضمانات
              </Link>

            </nav>
          </div>


          {/* =========================
              CONTACT
          ========================= */}
          <div className="text-right">

            <h3 className="mb-6 text-lg font-semibold text-gold">
              تواصل معنا
            </h3>

            <div className="flex flex-col gap-5">

              {/* Phone */}
              <a
                href={`tel:+${phoneNumber}`}
                dir="ltr"
                className="flex items-center gap-3 text-white/65 transition-colors hover:text-gold"
              >
                <Phone className="h-5 w-5 shrink-0 text-gold" />
                <span>+966 53 308 6068</span>
              </a>


              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/65 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-5 w-5 shrink-0 text-gold" />
                <span>التواصل عبر واتساب</span>
              </a>


              {/* Email */}
              <a
                href={emailUrl}
                dir="ltr"
                className="flex items-center gap-3 text-white/65 transition-colors hover:text-gold"
              >
                <Mail className="h-5 w-5 shrink-0 text-gold" />
                <span>{email}</span>
              </a>


              {/* Google Maps */}
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-white/65 transition-colors hover:text-gold"
              >
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />

                <span>
                  الموقع على خرائط جوجل
                </span>
              </a>

            </div>


            {/* WhatsApp CTA */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 bg-gold px-7 py-3.5 font-medium text-deep-navy transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
            >
              <MessageCircle className="h-5 w-5" />

              <span>
                تواصل عبر واتساب
              </span>

              <ArrowUpRight className="h-4 w-4" />
            </a>

          </div>


          {/* =========================
              PROJECT INFO
          ========================= */}
          <div className="text-right">

            <h3 className="mb-6 text-lg font-semibold text-gold">
              عن المشروع
            </h3>

            <p className="text-base leading-8 text-white/60">
              طيبة 109 مشروع سكني تحت الإنشاء،
              يضم 14 وحدة سكنية بتصاميم متنوعة
              تشمل الشقق والدوبلكسات.
            </p>

            {/* Project Info */}
            <div className="mt-7 grid grid-cols-2 gap-3">

              <div className="border border-white/10 bg-white/[0.02] p-4 text-center">
                <div className="text-2xl font-semibold text-gold">
                  14
                </div>

                <div className="mt-1 text-xs text-white/50">
                  وحدة سكنية
                </div>
              </div>


              <div className="border border-white/10 bg-white/[0.02] p-4 text-center">
                <div className="text-2xl font-semibold text-gold">
                  300K
                </div>

                <div className="mt-1 text-xs text-white/50">
                  يبدأ السعر
                </div>
              </div>

            </div>

            <div className="mt-7 flex items-center gap-3 text-sm text-white/40">

              <span className="h-px w-8 bg-gold" />

              <span>
                مشروع سكني تحت الإنشاء
              </span>

            </div>

          </div>

        </div>


        {/* =========================
            BOTTOM BAR
        ========================= */}
        <div className="mt-16 border-t border-white/10 pt-7">

          <div className="flex flex-col items-center justify-between gap-4 text-sm text-white/40 md:flex-row">

            <p>
              © {new Date().getFullYear()} طيبة 109. جميع الحقوق محفوظة.
            </p>

            <p>
              تصميم وتطوير الموقع
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}