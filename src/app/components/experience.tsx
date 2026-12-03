"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { EDUCATION, EXPERIENCES } from "../data";
import { EASE, FadeUp, GhostLetter, SectionHeading } from "./motion";

export default function Experience() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section id="experience" className="shell relative py-[clamp(6rem,14vh,10rem)]">
            <SectionHeading title="Experience" index="04" />

            <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[minmax(0,14rem)_1fr] lg:gap-[clamp(2rem,4vw,5rem)]">
                <GhostLetter letter="e" className="hidden text-[clamp(13rem,17vw,22rem)] lg:block" />

                <div className="border-t border-line">
                    {EXPERIENCES.map((exp, i) => {
                        const isOpen = open === i;
                        return (
                            <FadeUp key={exp.company + exp.period} delay={i * 0.06} y={20}>
                                <div className="border-b border-line">
                                    <button
                                        onClick={() => setOpen(isOpen ? null : i)}
                                        aria-expanded={isOpen}
                                        className="group relative grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 overflow-hidden py-8 text-left md:grid-cols-[11rem_1fr_auto] md:py-10"
                                    >
                                        {/* hover sweep */}
                                        <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-white/[0.03] transition-transform duration-700 ease-expo group-hover:scale-x-100" />
                                        <span className="relative order-2 col-span-2 text-xs uppercase tracking-[0.2em] text-muted md:order-none md:col-span-1">
                                            {exp.period}
                                        </span>
                                        <span className="relative transition-transform duration-700 ease-expo group-hover:translate-x-3">
                                            <span className="block text-[clamp(1.35rem,2.3vw,2.5rem)] font-normal leading-tight">
                                                {exp.company}
                                            </span>
                                            <span className="mt-1 block text-sm text-paper/60">{exp.title}</span>
                                        </span>
                                        <motion.span
                                            className="relative grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors duration-500 group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
                                            animate={{ rotate: isOpen ? 45 : 0 }}
                                            transition={{ duration: 0.6, ease: EASE }}
                                        >
                                            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                                                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                                            </svg>
                                        </motion.span>
                                    </button>

                                    <AnimatePresence initial={false}>
                                        {isOpen && (
                                            <motion.div
                                                key="body"
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.8, ease: EASE }}
                                                className="overflow-hidden"
                                            >
                                                <div className="grid gap-6 pb-10 md:grid-cols-[11rem_1fr] md:gap-x-6">
                                                    <div className="text-xs uppercase leading-relaxed tracking-[0.15em] text-accent md:pt-1">
                                                        {exp.link ? (
                                                            <a href={exp.link} target="_blank" rel="noreferrer" className="hover:text-paper">
                                                                Visit ↗
                                                            </a>
                                                        ) : null}
                                                    </div>
                                                    <div className="max-w-3xl">
                                                        <ul className="space-y-3">
                                                            {exp.points.map((pt, j) => (
                                                                <motion.li
                                                                    key={j}
                                                                    className="flex gap-4 text-[15px] font-light leading-relaxed text-paper/75"
                                                                    initial={{ opacity: 0, y: 12 }}
                                                                    animate={{ opacity: 1, y: 0 }}
                                                                    transition={{ duration: 0.7, ease: EASE, delay: 0.1 + j * 0.05 }}
                                                                >
                                                                    <span className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-accent" />
                                                                    {pt}
                                                                </motion.li>
                                                            ))}
                                                        </ul>
                                                        <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted">
                                                            {exp.stack}
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </FadeUp>
                        );
                    })}

                    <FadeUp className="mt-20" y={20}>
                        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">Education</p>
                        <div className="border-t border-line">
                            {EDUCATION.map((ed) => (
                                <div
                                    key={ed.degree}
                                    className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-line py-6 md:grid-cols-[11rem_1fr]"
                                >
                                    <span className="text-xs uppercase tracking-[0.2em] text-muted md:pt-1.5">{ed.period}</span>
                                    <span>
                                        <span className="block text-[clamp(1.1rem,1.6vw,1.6rem)] font-normal leading-tight">
                                            {ed.degree}
                                        </span>
                                        <span className="mt-1 block text-sm text-paper/60">{ed.school}</span>
                                    </span>
                                </div>
                            ))}
                        </div>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
