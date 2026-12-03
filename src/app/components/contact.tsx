"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { CV, EMAIL, SOCIALS } from "../data";
import { useApp } from "./app-provider";
import { EASE, FadeUp, Mask, SectionHeading } from "./motion";

const NAME = "PHILIP OGBOH".split("");

export default function Contact() {
    const { scrollTo } = useApp();
    const [copied, setCopied] = useState(false);
    const nameRef = useRef<HTMLDivElement>(null);
    const nameIn = useInView(nameRef, { once: true, margin: "0px 0px -5% 0px" });

    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end end"] });
    const fill = useTransform(scrollYProgress, [0.25, 0.75], ["0%", "100%"]);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <section id="contact" ref={sectionRef} className="relative overflow-hidden pt-[clamp(6rem,14vh,10rem)]">
            <div className="shell">
                <SectionHeading title="Contact" index="06" />

                <div className="mt-16 lg:mt-24">
                    <p className="text-sm uppercase tracking-[0.3em] text-muted">Have a project in mind?</p>
                    <a href={`mailto:${EMAIL}`} data-cursor="Write" className="group mt-6 block">
                        <span className="relative block text-[clamp(3.2rem,10vw,11rem)] font-medium uppercase leading-[0.95] tracking-[-0.04em]">
                            <Mask>Let&apos;s build</Mask>
                            <Mask delay={0.08}>
                                <span className="relative inline-block">
                                    <span className="text-outline-strong">something</span>
                                    {/* fill sweeps in as the section scrolls up */}
                                    <motion.span
                                        aria-hidden
                                        className="absolute inset-0 overflow-hidden whitespace-nowrap text-paper transition-colors duration-700 group-hover:text-accent"
                                        style={{ width: fill }}
                                    >
                                        something
                                    </motion.span>
                                </span>
                                <span className="text-accent">.</span>
                            </Mask>
                        </span>
                    </a>

                    <FadeUp className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3" delay={0.1}>
                        <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-muted">Email</p>
                            <button onClick={copy} data-cursor={copied ? "Copied" : "Copy"} className="mt-3 text-left text-lg hover:text-accent md:text-xl">
                                {EMAIL}
                            </button>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.25em] text-muted">Elsewhere</p>
                            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-lg">
                                {SOCIALS.filter((s) => s.short !== "EM").map((s) => (
                                    <li key={s.label}>
                                        <a href={s.href} target="_blank" rel="noreferrer" className="slash-link">
                                            {s.label}
                                        </a>
                                    </li>
                                ))}
                                <li>
                                    <a href={CV.href} download={CV.file} data-cursor="Download" className="slash-link text-accent">
                                        CV ↓
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="md:text-right">
                            <p className="text-xs uppercase tracking-[0.25em] text-muted">Location</p>
                            <p className="mt-3 text-lg">Kaduna, Nigeria — GMT+1</p>
                        </div>
                    </FadeUp>
                </div>
            </div>

            {/* giant signature */}
            <div ref={nameRef} className="relative mt-[clamp(5rem,12vh,9rem)] select-none" aria-hidden>
                <div className="flex justify-center overflow-hidden whitespace-nowrap text-[clamp(3.5rem,13.4vw,16.5rem)] font-semibold leading-[0.82] tracking-[-0.05em]">
                    {NAME.map((c, i) => (
                        <motion.span
                            key={i}
                            className="inline-block text-outline"
                            initial={{ y: "100%" }}
                            animate={nameIn ? { y: "8%" } : undefined}
                            transition={{ duration: 1.3, ease: EASE, delay: i * 0.04 }}
                        >
                            {c === " " ? " " : c}
                        </motion.span>
                    ))}
                </div>
            </div>

            <div className="shell relative flex flex-col gap-3 border-t border-line py-7 text-xs uppercase tracking-[0.2em] text-muted md:flex-row md:items-center md:justify-between">
                <span>© {new Date().getFullYear()} Philip N. Ogboh</span>
                <span>Designed & built in Kaduna</span>
                <button onClick={() => scrollTo(0)} className="self-start hover:text-paper md:self-auto">
                    Back to top ↑
                </button>
            </div>
        </section>
    );
}
