"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TranslationContent } from "@/data/translations";

interface ExtrasProps {
  extra: TranslationContent["extra"];
}

const cardMotion = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: {
    type: "spring" as const,
    stiffness: 300,
    damping: 26,
    delay: i * 0.08,
  },
});

export function StepsSection({ extra }: ExtrasProps) {
  return (
    <section
      aria-labelledby="steps-heading"
      className="mt-9 lg:mt-7 lg:rounded-[32px] lg:border lg:border-[#EAE6DF] lg:bg-[#FAF9F6] lg:p-7 lg:shadow-[0_20px_60px_-34px_rgba(28,25,23,0.12)]"
    >
      <h2
        id="steps-heading"
        className="mb-4 px-1 font-serif text-[26px] font-medium leading-tight tracking-[-0.01em] text-[#1C1917] lg:mb-6 lg:px-0 lg:text-[32px]"
      >
        {extra.steps.sectionTitle}
      </h2>

      <ol className="grid gap-2.5 lg:grid-cols-3 lg:gap-4">
        {extra.steps.items.map((step, i) => (
          <motion.li
            key={step.title}
            {...cardMotion(i)}
            className="relative overflow-hidden rounded-2xl border border-[#EAE6DF] bg-white p-4 lg:p-5"
          >
            <span className="pointer-events-none absolute -top-3 right-3 font-serif text-[64px] leading-none text-[#D6B2A0]/20">
              {i + 1}
            </span>
            <p className="relative pr-10 text-[14.5px] font-medium text-[#1C1917]">
              {step.title}
            </p>
            <p className="relative mt-1 pr-6 text-[12.5px] leading-relaxed text-[#78716C]">
              {step.text}
            </p>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export function ReviewsSection({ extra }: ExtrasProps) {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="mt-9 lg:mt-7 lg:rounded-[32px] lg:border lg:border-[#EAE6DF] lg:bg-[#FAF9F6] lg:p-7 lg:shadow-[0_20px_60px_-34px_rgba(28,25,23,0.12)]"
    >
      <h2
        id="reviews-heading"
        className="mb-4 px-1 font-serif text-[26px] font-medium leading-tight tracking-[-0.01em] text-[#1C1917] lg:mb-6 lg:px-0 lg:text-[32px]"
      >
        {extra.reviews.sectionTitle}
      </h2>

      <div className="grid gap-2.5 lg:grid-cols-3 lg:gap-4">
        {extra.reviews.items.map((review, i) => (
          <motion.figure
            key={review.name}
            {...cardMotion(i)}
            whileHover={{ y: -3 }}
            className="flex h-full flex-col rounded-2xl border border-[#EAE6DF] bg-white p-4 lg:p-5"
          >
            <div className="flex items-center justify-between">
              <Quote className="h-4 w-4 text-[#D6B2A0]" />
              <div className="flex gap-0.5" aria-label="5 / 5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-3 w-3 fill-[#D6B2A0] text-[#D6B2A0]"
                  />
                ))}
              </div>
            </div>
            <blockquote className="mt-3 flex-1 text-[13px] leading-relaxed text-[#1C1917]">
              {review.text}
            </blockquote>
            <figcaption className="mt-4 border-t border-[#EAE6DF]/70 pt-3 text-[12px] leading-snug">
              <span className="block font-medium text-[#1C1917]">{review.name}</span>
              <span className="block text-[#78716C]">{review.service}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
