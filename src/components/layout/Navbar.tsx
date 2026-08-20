"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // WhatsApp
  const whatsappLink =
    "https://wa.me/966533086068?text=" +
    encodeURIComponent(
      "مرحبًا، أرغب في الاستفسار عن مشروع طيبة 109"
    );

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 32);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-500",
        isScrolled
          ? "border-white/10 bg-navy/95 py-4 backdrop-blur-md"
          : "border-transparent bg-transparent py-6"
      )}
    >
      <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between px-6 lg:px-12">

        {/* =====================================================
            LOGO
        ===================================================== */}

        <Link
          href="#hero"
          className="flex items-center"
          aria-label="طيبة 109"
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src="/images/hero/logodiamond.png"
            alt="شعار طيبة 109"
            width={120}
            height={65}
            priority
            unoptimized
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* =====================================================
            DESKTOP NAVIGATION
        ===================================================== */}

        <nav className="hidden items-center gap-10 lg:flex">
          {siteConfig.nav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/75 transition-colors duration-300 hover:text-gold"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* =====================================================
            DESKTOP BOOKING BUTTON
        ===================================================== */}

        <div className="hidden lg:block">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-gold px-6 py-3 text-sm font-medium text-deep-navy transition-all duration-300 hover:bg-[#d8b86b] hover:shadow-lg"
          >
            احجز وحدتك
          </a>
        </div>

        {/* =====================================================
            MOBILE MENU BUTTON
        ===================================================== */}

        <button
          type="button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="فتح القائمة"
          className="text-white transition-colors hover:text-gold lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* =======================================================
          MOBILE MENU
      ======================================================= */}

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[60] bg-deep-navy lg:hidden"
          >
            {/* =================================================
                MOBILE HEADER
            ================================================= */}

            <div className="flex items-center justify-between px-6 py-6">

              {/* MOBILE LOGO */}

              <Link
                href="#hero"
                onClick={() => setIsMenuOpen(false)}
                aria-label="طيبة 109"
                className="flex items-center"
              >
                <Image
                  src="/images/hero/logodiamond.png"
                  alt="شعار طيبة 109"
                  width={120}
                  height={65}
                  priority
                  unoptimized
                  className="h-14 w-auto object-contain"
                />
              </Link>

              {/* CLOSE BUTTON */}

              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="إغلاق القائمة"
                className="text-white transition-colors hover:text-gold"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* =================================================
                MOBILE NAVIGATION
            ================================================= */}

            <nav className="flex flex-col items-center gap-8 pt-16">

              {siteConfig.nav.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{
                    opacity: 0,
                    y: 12,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: 0.08 * index,
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-2xl font-medium text-white transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* =================================================
                  MOBILE BOOKING BUTTON
              ================================================= */}

              <motion.div
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.08 * siteConfig.nav.length,
                  duration: 0.5,
                }}
                className="pt-4"
              >
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                  className="inline-flex items-center justify-center bg-gold px-10 py-4 text-base font-medium text-deep-navy transition-all duration-300 hover:bg-[#d8b86b] hover:shadow-lg"
                >
                  احجز وحدتك
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}