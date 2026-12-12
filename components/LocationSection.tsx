"use client";

import { motion } from "framer-motion";
import { Clock, ExternalLink, MapPin } from "lucide-react";
import { CONTACT, Language, TranslationContent } from "@/data/translations";
import { SwapBlock, SwapText } from "./Swap";

interface LocationSectionProps {
  location: TranslationContent["location"];
  lang: Language;
}

export function LocationSection({ location, lang }: LocationSectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      aria-labelledby="location-heading"
      className="mt-9 lg:mt-7 lg:rounded-[32px] lg:border lg:border-[#EAE6DF] lg:bg-[#FAF9F6] lg:p-7 lg:shadow-[0_20px_60px_-34px_rgba(28,25,23,0.12)]"
    >
      <SwapBlock swapKey={`loc-h-${lang}`} className="mb-4 px-1 lg:mb-6 lg:px-0">
        <h2
          id="location-heading"
          className="font-serif text-[26px] font-medium leading-tight tracking-[-0.01em] text-[#1C1917] lg:text-[32px]"
        >
          {location.sectionTitle}
        </h2>
      </SwapBlock>

      <div className="rounded-3xl border border-[#EAE6DF] bg-white p-5 shadow-[0_6px_24px_-18px_rgba(28,25,23,0.16)] lg:grid lg:grid-cols-[1.3fr_1fr_auto] lg:items-center lg:gap-6 lg:p-6">
        <div className="group flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAF9F6] ring-1 ring-[#EAE6DF] transition-colors duration-200 group-hover:bg-[#D6B2A0]/15 group-hover:ring-[#D6B2A0]/50">
            <MapPin className="h-4 w-4 text-[#D6B2A0] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:scale-110" />
          </div>
          <SwapBlock swapKey={`loc-addr-${lang}`}>
            <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#78716C]">
              {location.addressLabel}
            </p>
            <p className="mt-0.5 text-[15px] font-medium text-[#1C1917]">
              {location.address}
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[#78716C]">
              {location.landmark}
            </p>
          </SwapBlock>
        </div>

        <div className="my-4 h-px w-full bg-[#EAE6DF]/80 lg:hidden" />

        <div className="group flex items-center gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#FAF9F6] ring-1 ring-[#EAE6DF] transition-colors duration-200 group-hover:bg-[#D6B2A0]/15 group-hover:ring-[#D6B2A0]/50">
            <Clock className="h-4 w-4 text-[#D6B2A0] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
          </div>
          <SwapBlock swapKey={`loc-hrs-${lang}`}>
            <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#78716C]">
              {location.hoursLabel}
            </p>
            <p className="mt-0.5 text-[15px] font-medium text-[#1C1917]">
              {location.hours}
            </p>
          </SwapBlock>
        </div>

        <motion.a
          href={CONTACT.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 420, damping: 24 }}
          className="group mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#EAE6DF] bg-[#FAF9F6] px-5 py-3.5 text-[13.5px] font-medium text-[#1C1917] transition-colors duration-200 hover:border-[#D6B2A0] hover:bg-white lg:mt-0 lg:w-auto"
        >
          <SwapText swapKey={`loc-btn-${lang}`}>{location.mapsButton}</SwapText>
          <ExternalLink className="h-3.5 w-3.5 text-[#78716C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1917]" />
        </motion.a>
      </div>
    </motion.section>
  );
}
