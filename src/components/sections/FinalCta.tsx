"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { fadeUpSlow, viewportOnce } from "@/lib/animations";

export function FinalCta() {
  const phoneNumber = "966533086068";

  const whatsappLink =
    "https://wa.me/966533086068?text=" +
    encodeURIComponent(
      "مرحبًا، أرغب بالتواصل بخصوص مشروع طيبة 109 ومعرفة الوحدات المتاحة."
    );

  const phoneLink = `tel:+${phoneNumber}`;

  return (
    <section className="bg-deep-navy py-32 text-center sm:py-40">
      <Container>
        <motion.div
          variants={fadeUpSlow}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mx-auto flex max-w-2xl flex-col items-center gap-8"
        >
          {/* Gold divider */}
          <span className="gold-rule" />

          {/* Title */}
          <h2 className="text-4xl font-semibold leading-[1.2] text-gold sm:text-5xl lg:text-6xl">
            قد تكون وحدتك القادمة هنا.
          </h2>

          {/* Description */}
          <p className="text-lg text-white/70">
            اكتشف خيارات {siteConfig.projectName} وتواصل معنا لمعرفة الوحدات
            المتاحة.
          </p>

          {/* CTA Buttons */}
          <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
            
            {/* WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="التواصل عبر واتساب"
              className="inline-flex"
            >
              <Button
                variant="gold"
                size="lg"
                type="button"
                className="min-w-[180px]"
              >
                <MessageCircle className="h-5 w-5" />
                <span>واتساب</span>
              </Button>
            </a>

            {/* Phone */}
            <a
              href={phoneLink}
              aria-label="الاتصال بنا"
              className="inline-flex"
            >
              <Button
                variant="outline-light"
                size="lg"
                type="button"
                className="min-w-[180px] text-white [&_svg]:text-white"
              >
                <Phone className="h-5 w-5 text-white" />
                <span>اتصال</span>
              </Button>
            </a>

          </div>
        </motion.div>
      </Container>
    </section>
  );
}