"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  buildWhatsAppUrl,
  Language,
  ServiceCategoryKey,
  TranslationContent,
} from "@/data/translations";
import { SwapBlock, SwapText } from "./Swap";

interface PriceListSectionProps {
  pricing: TranslationContent["pricing"];
  lang: Language;
}

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: 0.14 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 360,
      damping: 28,
    },
  },
};

export function PriceListSection({ pricing, lang }: PriceListSectionProps) {
  const [activeTab, setActiveTab] = useState<ServiceCategoryKey>("manicure");
  const currentServices = pricing.services[activeTab];

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      aria-labelledby="pricing-heading"
      className="mt-8 lg:mt-0 lg:rounded-[32px] lg:border lg:border-[#EAE6DF] lg:bg-[#FAF9F6] lg:p-7 lg:shadow-[0_20px_60px_-34px_rgba(28,25,23,0.12)]"
    >
      <div className="mb-4 px-1 lg:mb-6 lg:flex lg:items-end lg:justify-between lg:gap-6 lg:px-0">
        <SwapBlock swapKey={lang}>
          <h2
            id="pricing-heading"
            className="font-serif text-[26px] font-medium leading-tight tracking-[-0.01em] text-[#1C1917] lg:text-[32px]"
          >
            {pricing.sectionTitle}
          </h2>
          <p className="mt-1 text-[13px] text-[#78716C] lg:text-[13.5px]">
            {pricing.sectionSubtitle}
          </p>
        </SwapBlock>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label={pricing.sectionTitle}
          className="mt-4 grid grid-cols-3 rounded-2xl border border-[#EAE6DF] bg-white p-1 lg:mt-0 lg:w-[340px] lg:shrink-0"
        >
          {pricing.tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <motion.button
                key={tab.key}
                role="tab"
                aria-selected={isActive}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveTab(tab.key)}
                className={`relative z-10 cursor-pointer rounded-xl px-1 py-3 text-[12.5px] font-medium transition-colors duration-200 sm:text-[13px] ${
                  isActive
                    ? "text-[#1C1917]"
                    : "text-[#78716C] hover:text-[#1C1917]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activePriceTab"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-[#FAF9F6] shadow-[0_1px_3px_rgba(28,25,23,0.06)] ring-1 ring-[#EAE6DF]"
                  />
                )}
                <SwapText swapKey={`${tab.key}-${lang}`}>{tab.label}</SwapText>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Services List — 1 col on mobile, editorial 2-col grid on desktop */}
      <div className="mt-3.5 min-h-[260px] lg:mt-0 lg:min-h-[220px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid grid-cols-1 gap-2.5 lg:grid-cols-2 lg:gap-3.5"
          >
            {currentServices.map((service) => {
              const waHref = buildWhatsAppUrl(
                `${pricing.bookingMessagePrefix} «${service.name}» (${service.price}).`
              );

              return (
                <motion.a
                  key={service.id}
                  variants={cardVariants}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.985 }}
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-2xl border border-[#EAE6DF] bg-white px-4 py-3.5 transition-[border-color,box-shadow] duration-200 hover:border-[#D6B2A0] hover:shadow-[0_12px_28px_-16px_rgba(28,25,23,0.2)] lg:p-4.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <SwapBlock
                      swapKey={`${service.id}-${lang}`}
                      className="min-w-0 flex-1"
                    >
                      <h3 className="text-[14.5px] font-medium leading-snug text-[#1C1917] lg:text-[15px]">
                        {service.name}
                      </h3>
                      {service.description && (
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#78716C]">
                          {service.description}
                        </p>
                      )}
                    </SwapBlock>

                    <div className="shrink-0 text-right">
                      <span className="inline-block rounded-full bg-[#FAF9F6] px-2.5 py-1 text-[13px] font-semibold tracking-[-0.01em] text-[#1C1917] ring-1 ring-[#EAE6DF] transition-colors duration-200 group-hover:bg-[#D6B2A0]/15 group-hover:ring-[#D6B2A0]/50">
                        {service.price}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#EAE6DF]/60 pt-2.5 text-[12px] text-[#78716C]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#D6B2A0] transition-transform duration-300 group-hover:rotate-12" />
                      <SwapText swapKey={`${service.id}-dur-${lang}`}>
                        {service.duration}
                      </SwapText>
                    </span>
                    <span className="inline-flex items-center gap-0.5 font-medium text-[#1C1917]/70 opacity-80 transition-all duration-200 group-hover:text-[#1C1917] group-hover:opacity-100">
                      <SwapText swapKey={`hint-${lang}`}>
                        {pricing.tapHint}
                      </SwapText>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#D6B2A0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
