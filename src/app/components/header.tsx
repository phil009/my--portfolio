"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Fragment, useEffect, useState } from "react";
import { CV, EMAIL, NAV, SOCIALS } from "../data";
import { useApp } from "./app-provider";
import { EASE, EASE_IN_OUT } from "./motion";

function LocalTime() {
    const [time, setTime] = useState("");
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: "Africa/Lagos",
        });
        const tick = () => setTime(fmt.format(new Date()));
        tick();
        const id = setInterval(tick, 15_000);
        return () => clearInterval(id);
    }, []);
    return (
        <span className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted md:flex">
            <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Kaduna {time}
        </span>
    );
}

export default function Header() {
    const { ready, scrollTo, lock } = useApp();
    const [open, setOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    // Tuck the header away while reading down, bring it back on any upward scroll
    useMotionValueEvent(scrollY, "change", (v) => {
        const prev = scrollY.getPrevious() ?? 0;
        setHidden(v > 200 && v > prev);
    });

    useEffect(() => {
        if (!ready) return;
        lock(open);
    }, [open, ready, lock]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    const go = (id: string) => {
        setOpen(false);
        // let the curtain start closing before the page glides
        setTimeout(() => scrollTo(id), 250);
    };

    return (
        <>
            <motion.header
                className="fixed inset-x-0 top-0 z-[70] mix-blend-difference"
                initial={{ y: -80, opacity: 0 }}
                animate={ready ? { y: hidden && !open ? -110 : 0, opacity: 1 } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: ready && !hidden ? 0 : 0 }}
            >
                <div className="grid grid-cols-[1fr_auto_1fr] items-center px-6 py-6 md:px-12 lg:px-[clamp(3rem,5.2vw,6rem)] lg:py-8">
                    <nav aria-label="Social" className="hidden items-center gap-3 text-[13px] md:flex">
                        {SOCIALS.map((s, i) => (
                            <Fragment key={s.short}>
                                {i > 0 && <span className="h-1 w-1 rounded-full bg-accent" />}
                                <a
                                    href={s.href}
                                    target={s.href.startsWith("http") ? "_blank" : undefined}
                                    rel="noreferrer"
                                    aria-label={s.label}
                                    className="group relative overflow-hidden px-1"
                                >
                                    <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                                        {s.short}
                                    </span>
                                    <span className="absolute inset-x-1 top-full block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                                        {s.short}
                                    </span>
                                </a>
                            </Fragment>
                        ))}
                        <span className="h-1 w-1 rounded-full bg-accent" />
                        <a
                            href={CV.href}
                            download={CV.file}
                            aria-label="Download CV"
                            className="group relative overflow-hidden px-1"
                        >
                            <span className="block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                                CV
                            </span>
                            <span className="absolute inset-x-1 top-full block transition-transform duration-500 ease-expo group-hover:-translate-y-full">
                                ↓
                            </span>
                        </a>
                    </nav>
                    <span className="md:hidden" />

                    <button
                        onClick={() => go("top")}
                        className="text-[clamp(1.9rem,3vw,2.9rem)] font-medium leading-none tracking-[-0.04em]"
                        aria-label="Back to top"
                    >
                        philip<span className="text-accent">.</span>
                    </button>

                    <div className="flex items-center justify-end gap-8">
                        <LocalTime />
                        <span className="hidden h-6 w-px bg-white/20 md:block" />
                        <button
                            onClick={() => setOpen((o) => !o)}
                            className="group flex items-center gap-4 text-[13px] uppercase tracking-[0.12em]"
                            aria-expanded={open}
                            aria-label={open ? "Close menu" : "Open menu"}
                        >
                            <span className="relative hidden h-[1.2em] overflow-hidden sm:block">
                                <motion.span
                                    className="block"
                                    animate={{ y: open ? "-100%" : "0%" }}
                                    transition={{ duration: 0.6, ease: EASE }}
                                >
                                    Menu
                                </motion.span>
                                <motion.span
                                    className="absolute left-0 top-full block"
                                    animate={{ y: open ? "-100%" : "0%" }}
                                    transition={{ duration: 0.6, ease: EASE }}
                                >
                                    Close
                                </motion.span>
                            </span>
                            <span className="relative block h-4 w-8">
                                <motion.span
                                    className="absolute right-0 top-1 block h-[2px] w-8 bg-white"
                                    animate={open ? { rotate: 45, y: 3, width: 26 } : { rotate: 0, y: 0, width: 32 }}
                                    transition={{ duration: 0.6, ease: EASE }}
                                />
                                <motion.span
                                    className="absolute right-0 top-[10px] block h-[2px] bg-white"
                                    animate={open ? { rotate: -45, y: -3, width: 26 } : { rotate: 0, y: 0, width: 20 }}
                                    transition={{ duration: 0.6, ease: EASE }}
                                    style={{ width: 20 }}
                                />
                            </span>
                        </button>
                    </div>
                </div>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        key="menu"
                        className="fixed inset-0 z-[65] flex flex-col justify-between bg-[#0c0c0c] px-6 pb-10 pt-32 md:px-12 lg:px-[clamp(3rem,5.2vw,6rem)]"
                        initial={{ clipPath: "circle(0% at 94% 6%)" }}
                        animate={{ clipPath: "circle(150% at 94% 6%)" }}
                        exit={{ clipPath: "circle(0% at 94% 6%)" }}
                        transition={{ duration: 1, ease: EASE_IN_OUT }}
                    >
                        <nav aria-label="Primary" className="flex flex-col lg:pl-[calc(var(--shell-l)-clamp(3rem,5.2vw,6rem))]">
                            {NAV.map((item, i) => (
                                <div key={item.id} className="overflow-hidden">
                                    <motion.button
                                        onClick={() => go(item.id)}
                                        className="group flex items-baseline gap-6 py-1 text-left"
                                        initial={{ y: "110%" }}
                                        animate={{ y: "0%" }}
                                        exit={{ y: "110%" }}
                                        transition={{ duration: 0.9, ease: EASE, delay: 0.25 + i * 0.06 }}
                                    >
                                        <span className="w-8 text-xs tabular-nums text-muted">0{i + 1}</span>
                                        <span className="slash-link text-[clamp(2.8rem,8vw,7.5rem)] font-normal uppercase leading-[1.02] tracking-[-0.02em] transition-[transform,color] duration-700 ease-expo group-hover:translate-x-6 group-hover:text-white">
                                            {item.label}
                                        </span>
                                    </motion.button>
                                </div>
                            ))}
                        </nav>

                        <motion.div
                            className="flex flex-col gap-6 border-t border-line pt-6 text-sm md:flex-row md:items-center md:justify-between"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
                        >
                            <a href={`mailto:${EMAIL}`} className="text-lg hover:text-accent md:text-2xl">
                                {EMAIL}
                            </a>
                            <div className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
                                {SOCIALS.filter((s) => s.short !== "EM").map((s) => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-paper">
                                        {s.label}
                                    </a>
                                ))}
                                <a href={CV.href} download={CV.file} className="text-accent hover:text-paper">
                                    Download CV ↓
                                </a>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
