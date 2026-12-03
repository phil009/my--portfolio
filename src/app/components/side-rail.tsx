"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { NAV } from "../data";
import { useApp } from "./app-provider";
import { EASE, RotatingBadge } from "./motion";

/** Left rail: spinning monogram + vertical section index (desktop only). */
export function SideRail() {
    const { ready, scrollTo } = useApp();
    const [active, setActive] = useState<string | null>(null);

    useEffect(() => {
        const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-45% 0px -45% 0px" },
        );
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <motion.aside
            className="pointer-events-none fixed left-0 top-0 z-50 hidden h-screen w-[var(--shell-l)] flex-col items-center pt-[8.5rem] lg:flex"
            initial={{ opacity: 0, x: -30 }}
            animate={ready ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1.2, ease: EASE, delay: 0.5 }}
        >
            <button className="pointer-events-auto -ml-[22%]" onClick={() => scrollTo(0)} aria-label="Back to top">
                <RotatingBadge text="Philip Ogboh · Fullstack · " size={92}>
                    <span className="font-serif text-[2rem] italic leading-none">p</span>
                </RotatingBadge>
            </button>

            <nav aria-label="Sections" className="pointer-events-auto mt-16 flex flex-col items-center gap-10 -ml-[22%]">
                {NAV.slice(0, 4).map((n) => {
                    const on = active === n.id;
                    return (
                        <button
                            key={n.id}
                            onClick={() => scrollTo(n.id)}
                            className="group relative flex items-center"
                        >
                            <span
                                className={`vertical text-[12px] uppercase tracking-[0.18em] transition-colors duration-500 ${
                                    on ? "text-paper" : "text-muted group-hover:text-paper"
                                }`}
                            >
                                {n.label}
                            </span>
                            <motion.span
                                className="absolute -right-4 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent"
                                animate={{ scale: on ? 1 : 0, opacity: on ? 1 : 0 }}
                                transition={{ duration: 0.5, ease: EASE }}
                            />
                        </button>
                    );
                })}
            </nav>
        </motion.aside>
    );
}

/** Bottom-right "let's talk" badge, like the reference's watch-video button. */
export function TalkBadge() {
    const { ready, scrollTo } = useApp();
    return (
        <motion.button
            onClick={() => scrollTo("contact")}
            aria-label="Get in touch"
            className="group fixed bottom-6 right-5 z-50 md:bottom-10 md:right-[clamp(2rem,4.5vw,5.5rem)]"
            initial={{ scale: 0, rotate: -90 }}
            animate={ready ? { scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.2, ease: EASE, delay: 0.9 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
        >
            <RotatingBadge text="Let's talk · Let's talk · " size={104} className="max-md:scale-[0.8]">
                <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 text-accent transition-transform duration-700 ease-expo group-hover:rotate-45"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                >
                    <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </RotatingBadge>
        </motion.button>
    );
}
