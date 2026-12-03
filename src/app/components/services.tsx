"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SERVICES } from "../data";
import { useApp } from "./app-provider";
import { EASE, GhostLetter, Mask, SectionHeading } from "./motion";

export default function Services() {
    const { scrollTo } = useApp();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

    return (
        <section id="services" className="shell relative py-[clamp(6rem,14vh,10rem)]">
            <SectionHeading title="Services" index="02" />

            <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[minmax(0,14rem)_1fr] lg:gap-[clamp(2rem,4vw,5rem)]">
                <GhostLetter letter="S" className="hidden text-[clamp(13rem,17vw,22rem)] lg:block" />

                <div ref={ref} className="grid gap-14 md:grid-cols-3 md:gap-[clamp(1.5rem,2.5vw,3rem)]">
                    {SERVICES.map((s, i) => (
                        <motion.article
                            key={s.title}
                            className="group relative"
                            initial={{ opacity: 0, y: 50 }}
                            animate={inView ? { opacity: 1, y: 0 } : undefined}
                            transition={{ duration: 1.2, ease: EASE, delay: 0.12 * i }}
                        >
                            <span className="mb-6 block text-xs tabular-nums tracking-[0.3em] text-muted">
                                0{i + 1}
                            </span>
                            <h3 className="text-[clamp(1.5rem,2.1vw,2.3rem)] font-normal leading-tight">
                                <Mask delay={0.12 * i}>{s.title}</Mask>
                            </h3>
                            <p className="mt-6 text-[clamp(0.9rem,1vw,1.05rem)] font-light leading-[1.9] text-paper/70">
                                {s.body}
                            </p>
                            <button onClick={() => scrollTo("work")} className="slash-link mt-9 text-[clamp(1.1rem,1.4vw,1.5rem)] tracking-wide">
                                Know More
                            </button>
                            <span className="absolute -left-[clamp(0.75rem,1.25vw,1.5rem)] top-0 hidden h-full w-px origin-top scale-y-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-y-100 md:block" />
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
