"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
  ZoomIn,
} from "lucide-react";
import {
  buildWhatsAppUrl,
  Language,
  TranslationContent,
} from "@/data/translations";
import { SwapBlock } from "./Swap";

interface GallerySectionProps {
  gallery: TranslationContent["gallery"];
  lang: Language;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 48 : -48,
    opacity: 0,
    scale: 0.98,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 340,
      damping: 30,
    },
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -48 : 48,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.16, ease: "easeIn" as const },
  }),
};

// Asymmetric magazine lookbook spans on desktop (lg+), staying crisp 2x3 on mobile
const desktopCardClasses = [
  "lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:h-full",
  "lg:col-span-5 lg:row-span-1 lg:aspect-auto lg:h-full",
  "lg:col-span-5 lg:row-span-1 lg:aspect-auto lg:h-full",
  "lg:col-span-4 lg:row-span-1 lg:aspect-auto lg:h-full",
  "lg:col-span-4 lg:row-span-1 lg:aspect-auto lg:h-full",
  "lg:col-span-4 lg:row-span-1 lg:aspect-auto lg:h-full",
];

export function GallerySection({ gallery, lang }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);

  const selectedItem =
    selectedIndex !== null ? gallery.items[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setDirection(1);
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % gallery.items.length
        );
      } else if (e.key === "ArrowLeft") {
        setDirection(-1);
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + gallery.items.length) % gallery.items.length
        );
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, gallery.items.length]);

  const openPhoto = (idx: number) => {
    setDirection(0);
    setSelectedIndex(idx);
  };

  const showPrev = () => {
    setDirection(-1);
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + gallery.items.length) % gallery.items.length
    );
  };

  const showNext = () => {
    setDirection(1);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % gallery.items.length
    );
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      aria-labelledby="gallery-heading"
      className="mt-9 lg:mt-7 lg:rounded-[32px] lg:border lg:border-[#EAE6DF] lg:bg-[#FAF9F6] lg:p-7 lg:shadow-[0_20px_60px_-34px_rgba(28,25,23,0.12)]"
    >
      <div className="mb-4 px-1 lg:mb-6 lg:flex lg:items-end lg:justify-between lg:px-0">
        <SwapBlock swapKey={lang}>
          <h2
            id="gallery-heading"
            className="font-serif text-[26px] font-medium leading-tight tracking-[-0.01em] text-[#1C1917] lg:text-[32px]"
          >
            {gallery.sectionTitle}
          </h2>
          <p className="mt-1 text-[13px] text-[#78716C] lg:text-[13.5px]">
            {gallery.sectionSubtitle}
          </p>
        </SwapBlock>
        <span className="hidden font-serif text-[13px] italic tracking-[0.04em] text-[#78716C] lg:inline-block">
          01 — 0{gallery.items.length} Lookbook
        </span>
      </div>

      {/* 2x3 Grid on mobile, Editorial Asymmetric Bento Lookbook on desktop */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-12 lg:grid-rows-[205px_205px_235px] lg:gap-4">
        {gallery.items.map((item, idx) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => openPhoto(idx)}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 26,
              delay: idx * 0.055,
            }}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.97 }}
            className={`group relative aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-2xl border border-[#EAE6DF] bg-white text-left shadow-[0_6px_20px_-14px_rgba(28,25,23,0.18)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-16px_rgba(28,25,23,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B2A0] lg:rounded-[22px] ${
              desktopCardClasses[idx] ?? ""
            }`}
          >
            <Image
              src={item.src}
              alt={item.title}
              fill
              sizes={
                idx === 0
                  ? "(max-width: 1024px) 46vw, 460px"
                  : "(max-width: 1024px) 46vw, 320px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/20 to-transparent opacity-95 transition-opacity duration-300 group-hover:opacity-100" />

            {/* Subtle editorial index tag on desktop */}
            <span className="pointer-events-none absolute top-3 left-3 hidden rounded-full bg-[#FAF9F6]/85 px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.08em] text-[#1C1917] backdrop-blur-sm lg:inline-block">
              0{idx + 1}
            </span>

            <div className="absolute top-2.5 right-2.5 flex h-7 w-7 scale-90 items-center justify-center rounded-full bg-white/85 text-[#1C1917] opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:scale-100 group-hover:opacity-100 lg:top-3 lg:right-3 lg:h-8 lg:w-8">
              <ZoomIn className="h-3.5 w-3.5" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-3 transition-transform duration-300 group-hover:-translate-y-0.5 lg:p-4">
              <p
                className={`font-serif font-medium leading-tight text-white [text-shadow:0_1px_8px_rgba(0,0,0,0.45)] ${
                  idx === 0
                    ? "text-[16.5px] lg:text-[26px]"
                    : "text-[16.5px] lg:text-[19px]"
                }`}
              >
                {item.title}
              </p>
              <p className="mt-0.5 line-clamp-1 text-[11px] text-white/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:text-[12px]">
                {item.caption}
              </p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox Modal (portal: escapes transformed ancestors so it sits above all fixed UI) */}
      {typeof document !== "undefined" &&
        createPortal(
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1C1917]/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 10 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-[#EAE6DF]/80 bg-[#FAF9F6] shadow-2xl lg:max-w-md"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.92 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                onClick={() => setSelectedIndex(null)}
                aria-label={gallery.closeLabel}
                className="absolute top-3 right-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1C1917]/60 text-white backdrop-blur-md transition-colors hover:bg-[#1C1917]/80"
              >
                <X className="h-4 w-4" />
              </motion.button>

              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EAE6DF]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={selectedItem.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="relative h-full w-full"
                  >
                    <Image
                      src={selectedItem.src}
                      alt={selectedItem.title}
                      fill
                      sizes="(max-width: 448px) 92vw, 448px"
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Controls */}
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={showPrev}
                  aria-label={gallery.prevLabel}
                  className="absolute top-1/2 left-2.5 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#1C1917] shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  onClick={showNext}
                  aria-label={gallery.nextLabel}
                  className="absolute top-1/2 right-2.5 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-[#1C1917] shadow-sm backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </motion.button>

                {/* Counter */}
                <div className="absolute bottom-3 left-3 rounded-full bg-[#1C1917]/55 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
                  {selectedIndex + 1} / {gallery.items.length}
                </div>
              </div>

              <div className="p-4 lg:p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selectedItem.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                  >
                    <h3 className="font-serif text-[22px] font-medium leading-tight text-[#1C1917] lg:text-[26px]">
                      {selectedItem.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#78716C]">
                      {selectedItem.caption}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <motion.a
                  href={buildWhatsAppUrl(
                    `${gallery.wantThisMessagePrefix} «${selectedItem.title}».`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="group mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1C1917] px-4 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#2E2A27]"
                >
                  <MessageCircle className="h-4 w-4 text-[#D6B2A0] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
                  {gallery.wantThisButton}
                </motion.a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body
        )}
    </motion.section>
  );
}
