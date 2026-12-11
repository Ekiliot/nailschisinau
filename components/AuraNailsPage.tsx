"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  CONTACT,
  Language,
  translations,
} from "@/data/translations";
import { PriceListSection } from "./PriceListSection";
import { GallerySection } from "./GallerySection";
import { LocationSection } from "./LocationSection";
import { ReviewsSection, StepsSection } from "./ExtrasSections";

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.075, delayChildren: 0.05 },
  },
};

const heroItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 320, damping: 26 },
  },
};

function LanguageToggle({
  lang,
  setLang,
  layoutId,
}: {
  lang: Language;
  setLang: (l: Language) => void;
  layoutId: string;
}) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="inline-flex items-center rounded-full border border-[#EAE6DF] bg-white p-0.5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
    >
      {(["ru", "ro"] as const).map((code) => {
        const active = lang === code;
        return (
          <motion.button
            key={code}
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => setLang(code)}
            className={`relative z-10 min-h-[40px] min-w-[46px] cursor-pointer rounded-full px-3.5 text-[12px] font-medium uppercase tracking-[0.06em] transition-colors ${
              active ? "text-white" : "text-[#78716C] hover:text-[#1C1917]"
            }`}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 460, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-full bg-[#1C1917]"
              />
            )}
            {code}
          </motion.button>
        );
      })}
    </div>
  );
}

function SheenOverlay({ via = "via-white/10" }: { via?: string }) {
  return (
    <motion.span
      aria-hidden="true"
      animate={{ x: ["-130%", "240%"] }}
      transition={{
        duration: 2.2,
        repeat: Infinity,
        repeatDelay: 4.5,
        ease: "easeInOut",
      }}
      className={`pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent ${via} to-transparent`}
    />
  );
}

export function AuraNailsPage() {
  const [lang, setLang] = useState<Language>("ru");
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F3F0EA] sm:px-4 sm:py-8 lg:px-8 lg:py-8">
      {/* Ambient warm glows on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden overflow-hidden lg:block"
      >
        <div className="absolute -top-36 -left-24 h-[460px] w-[460px] rounded-full bg-[#D6B2A0]/16 blur-[110px]" />
        <div className="absolute right-[-120px] bottom-[-140px] h-[520px] w-[520px] rounded-full bg-[#D6B2A0]/14 blur-[120px]" />
      </div>

      {/* Desktop masthead: logo, language, one CTA */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-20 mx-auto mb-7 hidden max-w-[1240px] items-center justify-between rounded-full border border-[#EAE6DF] bg-[#FAF9F6]/85 px-6 py-2.5 shadow-[0_10px_30px_-24px_rgba(28,25,23,0.18)] backdrop-blur-md lg:flex"
      >
        <div className="flex items-center gap-3">
          <motion.span
            animate={{ rotate: [0, 14, -8, 0], scale: [1, 1.12, 1] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatDelay: 2.5,
              ease: "easeInOut",
            }}
            className="inline-flex"
          >
            <Sparkles className="h-4 w-4 text-[#D6B2A0]" />
          </motion.span>
          <span className="font-serif text-[20px] font-medium tracking-[-0.01em] text-[#1C1917]">
            Aura Nails
          </span>
          <span className="h-3.5 w-px bg-[#EAE6DF]" />
          <span className="text-[12px] uppercase tracking-[0.06em] text-[#78716C]">
            {t.extra.cityTag}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <LanguageToggle
            lang={lang}
            setLang={setLang}
            layoutId="langPillDesktop"
          />
          <motion.a
            href={buildWhatsAppUrl(t.quickActions.whatsappDefaultMessage)}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#1C1917] px-5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#2E2A27]"
          >
            <span>{t.quickActions.whatsapp}</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#D6B2A0]" />
          </motion.a>
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col bg-[#FAF9F6] sm:min-h-0 sm:rounded-[34px] sm:border sm:border-[#EAE6DF] sm:shadow-[0_28px_80px_-28px_rgba(28,25,23,0.16)] lg:grid lg:max-w-[1240px] lg:grid-cols-12 lg:items-start lg:gap-7 lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none xl:gap-8">
        {/* Mobile top bar */}
        <motion.header
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="flex items-center justify-between px-5 pt-4 lg:hidden"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#78716C]">
            <motion.span
              animate={{ rotate: [0, 14, -8, 0], scale: [1, 1.12, 1] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatDelay: 2.5,
                ease: "easeInOut",
              }}
              className="inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D6B2A0]" />
            </motion.span>
            <span>{t.extra.cityTag}</span>
          </div>

          <LanguageToggle
            lang={lang}
            setLang={setLang}
            layoutId="langPillMobile"
          />
        </motion.header>

        {/* LEFT: sticky profile card only (desktop) / hero (mobile) */}
        <aside className="px-5 lg:sticky lg:top-6 lg:col-span-4 lg:self-start lg:px-0">
          <div className="lg:rounded-[32px] lg:border lg:border-[#EAE6DF] lg:bg-[#FAF9F6] lg:p-7 lg:shadow-[0_20px_60px_-34px_rgba(28,25,23,0.14)]">
            <motion.section
              variants={heroContainerVariants}
              initial="hidden"
              animate="visible"
              className="mt-5 flex flex-col items-center text-center lg:mt-1"
            >
              <motion.div
                variants={heroItemVariants}
                whileHover={{ scale: 1.03 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="relative"
              >
                {/* Rating chip (desktop) */}
                <motion.div
                  aria-label={`${t.extra.ratingLabel} 4.9`}
                  animate={{ y: [0, -4, 0] }}
                  transition={{
                    duration: 4.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute top-2 -left-20 hidden items-center gap-1 rounded-full border border-[#EAE6DF] bg-white px-2.5 py-1 text-[11px] font-medium text-[#1C1917] shadow-[0_8px_20px_-10px_rgba(28,25,23,0.16)] lg:flex"
                >
                  <Star className="h-3 w-3 fill-[#D6B2A0] text-[#D6B2A0]" />
                  <span>4.9</span>
                </motion.div>

                <div className="relative h-[102px] w-[102px] rounded-full p-[3px] shadow-[0_14px_32px_-14px_rgba(28,25,23,0.22)] lg:h-[116px] lg:w-[116px]">
                  <motion.div
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 18,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#D6B2A0,#EAE6DF,#FAF9F6,#D6B2A0)]"
                  />
                  <div className="relative h-full w-full overflow-hidden rounded-full border-[2.5px] border-[#FAF9F6] bg-[#EAE6DF]">
                    <Image
                      src={CONTACT.avatarUrl}
                      alt={t.hero.name}
                      fill
                      sizes="116px"
                      priority
                      className="object-cover"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.h1
                variants={heroItemVariants}
                className="mt-4 font-serif text-[36px] font-medium leading-[1.08] tracking-[-0.015em] text-[#1C1917] lg:hidden"
              >
                {t.hero.name}
              </motion.h1>
              <motion.p
                variants={heroItemVariants}
                className="mt-4 hidden font-serif text-[26px] font-medium leading-tight text-[#1C1917] lg:block"
              >
                {t.hero.name}
              </motion.p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={lang}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  className="flex flex-col items-center"
                >
                  <p className="mt-1.5 text-[13.5px] font-normal text-[#78716C]">
                    {t.hero.subtitle}
                  </p>

                  <div className="relative mt-3.5 inline-flex items-center gap-1.5 overflow-hidden rounded-full border border-[#EAE6DF] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1C1917] shadow-[0_2px_10px_-6px_rgba(28,25,23,0.12)]">
                    <SheenOverlay via="via-[#D6B2A0]/20" />
                    <ShieldCheck className="relative h-3.5 w-3.5 shrink-0 text-[#D6B2A0]" />
                    <span className="relative">{t.hero.badge}</span>
                  </div>

                  <p className="mt-3.5 max-w-[320px] text-[13px] leading-relaxed text-[#78716C]">
                    {t.hero.bio}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.section>

            {/* Quick actions: full-width WhatsApp + compact Instagram on mobile */}
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
              aria-label="Quick actions"
              className="mt-6 grid grid-cols-[1fr_auto] gap-2.5 lg:grid-cols-1"
            >
              <motion.a
                href={buildWhatsAppUrl(t.quickActions.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="group flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-[#1C1917] px-4 text-[13.5px] font-medium text-white shadow-[0_10px_24px_-12px_rgba(28,25,23,0.45)] transition-colors duration-200 hover:bg-[#2C2825]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#D6B2A0] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
                <span>{t.quickActions.whatsapp}</span>
              </motion.a>

              <motion.a
                href={CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
                className="group flex min-h-[52px] min-w-[52px] items-center justify-center gap-2 rounded-2xl border border-[#EAE6DF] bg-white px-4 text-[13.5px] font-medium text-[#1C1917] transition-colors duration-200 hover:border-[#D6B2A0]"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0 text-[#D6B2A0] transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span className="hidden lg:inline">
                  {t.quickActions.instagram}
                </span>
              </motion.a>
            </motion.section>
          </div>
        </aside>

        {/* RIGHT: editorial hero, price, lookbook, steps, reviews, location */}
        <main className="flex-1 px-5 pb-8 lg:col-span-8 lg:px-0 lg:pb-4">
          {/* Desktop editorial hero */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-7 hidden px-2 pt-2 lg:block"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={lang}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.22em] text-[#D6B2A0]">
                  {t.extra.heroKicker}
                </p>
                <p
                  aria-hidden="true"
                  className="mt-2 font-serif text-[76px] font-medium leading-[0.95] tracking-[-0.025em] text-[#1C1917] xl:text-[88px]"
                >
                  Aura <span className="italic text-[#D6B2A0]">Nails</span>
                </p>
                <p className="mt-5 max-w-[520px] text-[15px] leading-relaxed text-[#78716C]">
                  {t.extra.heroLead}
                </p>
                <dl className="mt-6 flex gap-8">
                  {t.extra.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="font-serif text-[30px] font-medium leading-none text-[#1C1917]">
                        {s.value}
                      </dt>
                      <dd className="mt-1 text-[12px] text-[#78716C]">
                        {s.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </motion.div>
            </AnimatePresence>
          </motion.section>

          <PriceListSection pricing={t.pricing} />
          <GallerySection gallery={t.gallery} />
          <StepsSection extra={t.extra} />
          <ReviewsSection extra={t.extra} />
          <LocationSection location={t.location} />
        </main>

        {/* Footer spans the full grid width on desktop */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="px-5 pb-28 text-center lg:col-span-12 lg:pb-16 lg:pt-4"
        >
          <p className="text-[11.5px] leading-relaxed text-[#78716C]/85 lg:text-[12px]">
            {t.footer.note}
          </p>
        </motion.footer>

        {/* Mobile sticky CTA with solid backing, appears after scrolling past hero */}
        <AnimatePresence>
          {scrolled && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-md border-t border-[#EAE6DF] bg-[#FAF9F6]/92 px-5 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
            >
              <motion.a
                href={buildWhatsAppUrl(t.stickyCta.message)}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="group relative flex min-h-[52px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#1C1917] px-5 text-[14px] font-medium text-white shadow-[0_14px_32px_-12px_rgba(28,25,23,0.5)] transition-colors duration-200 hover:bg-[#2E2A27]"
              >
                <SheenOverlay />
                <CalendarCheck className="relative h-4 w-4 text-[#D6B2A0]" />
                <span className="relative">{t.stickyCta.label}</span>
                <ArrowRight className="relative h-4 w-4 text-[#D6B2A0]/80 transition-transform duration-200 group-hover:translate-x-1" />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop floating CTA: appears after scrolling, sits under the lightbox */}
      <AnimatePresence>
        {scrolled && (
          <motion.a
            href={buildWhatsAppUrl(t.stickyCta.message)}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            whileHover={{ y: -3, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="group fixed right-8 bottom-8 z-30 hidden items-center gap-2.5 overflow-hidden rounded-full border border-[#D6B2A0]/30 bg-[#1C1917] px-5 py-3.5 text-[13.5px] font-medium text-white shadow-[0_18px_40px_-14px_rgba(28,25,23,0.55)] transition-colors hover:bg-[#2E2A27] lg:flex"
          >
            <SheenOverlay via="via-white/10" />
            <CalendarCheck className="relative h-4 w-4 text-[#D6B2A0] transition-transform duration-200 group-hover:scale-110" />
            <span className="relative">{t.stickyCta.label}</span>
            <ArrowRight className="relative h-4 w-4 text-[#D6B2A0]/80 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
