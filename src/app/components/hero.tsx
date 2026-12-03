"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Fragment, useRef } from "react";
import { RIBBON_A, RIBBON_B } from "../data";
import { useApp } from "./app-provider";
import { EASE, Mask, VelocityMarquee } from "./motion";

function RibbonItems({ items, dark }: { items: string[]; dark?: boolean }) {
    // repeat so one copy is always wider than the rotated ribbon
    const list = [...items, ...items, ...items];
    return (
        <>
            {list.map((w, i) => (
                <Fragment key={i}>
                    <span
                        className={`whitespace-nowrap px-[clamp(1.5rem,3vw,3.5rem)] text-[clamp(1rem,1.9vw,2.1rem)] uppercase tracking-[0.04em] ${
                            dark ? "text-paper" : "text-ink"
                        }`}
                    >
                        {w}
                    </span>
                    <span className="my-auto h-[clamp(0.55rem,0.8vw,0.9rem)] w-[clamp(0.55rem,0.8vw,0.9rem)] shrink-0 rounded-full bg-accent" />
                </Fragment>
            ))}
        </>
    );
}

export default function Hero() {
    const { ready } = useApp();
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
    const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

    const textY = useTransform(p, [0, 1], ["0%", "-35%"]);
    const textOpacity = useTransform(p, [0, 0.75], [1, 0]);
    const ghostY = useTransform(p, [0, 1], ["0%", "40%"]);
    const ghostScale = useTransform(p, [0, 1], [1, 1.25]);
    const rotA = useTransform(p, [0, 1], [45, 52]);
    const rotB = useTransform(p, [0, 1], [-14, -20]);
    const ribbonY = useTransform(p, [0, 1], ["0%", "-30%"]);

    return (
        <section id="top" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden">
            {/* ghost monogram behind the headline */}
            <motion.span
                aria-hidden
                style={{ y: ghostY, scale: ghostScale }}
                className="pointer-events-none absolute left-[calc(var(--shell-l)-4vw)] top-[18%] select-none font-light leading-none text-outline text-[clamp(18rem,30vw,32rem)]"
            >
                <motion.span
                    className="block"
                    initial={{ opacity: 0, y: 60 }}
                    animate={ready ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 2, ease: EASE, delay: 0.2 }}
                >
                    p
                </motion.span>
            </motion.span>

            {/* white ribbon, top-right diagonal */}
            <motion.div
                style={{ y: ribbonY }}
                className="pointer-events-none absolute right-[-48vw] top-[-6vh] w-[150vw] origin-center md:right-[-34vw] md:top-[2vh] md:w-[110vw]"
            >
                <motion.div
                    style={{ rotate: rotA }}
                    initial={{ clipPath: "inset(0 0 0 100%)" }}
                    animate={ready ? { clipPath: "inset(0 0 0 0%)" } : undefined}
                    transition={{ duration: 1.6, ease: EASE, delay: 0.55 }}
                >
                    <VelocityMarquee baseVelocity={2.2} className="bg-paper py-[clamp(0.9rem,1.6vw,1.6rem)]">
                        <RibbonItems items={RIBBON_A} />
                    </VelocityMarquee>
                </motion.div>
            </motion.div>

            {/* dark ribbon across the bottom */}
            <motion.div
                style={{ y: ribbonY }}
                className="pointer-events-none absolute bottom-[4vh] left-[-15vw] w-[140vw] md:bottom-[8vh]"
            >
                <motion.div
                    style={{ rotate: rotB }}
                    initial={{ clipPath: "inset(0 100% 0 0)" }}
                    animate={ready ? { clipPath: "inset(0 0% 0 0)" } : undefined}
                    transition={{ duration: 1.6, ease: EASE, delay: 0.7 }}
                >
                    <VelocityMarquee baseVelocity={-1.6} className="bg-[#1e1e1e] py-[clamp(0.9rem,1.6vw,1.6rem)]">
                        <RibbonItems items={RIBBON_B} dark />
                    </VelocityMarquee>
                </motion.div>
            </motion.div>

            <motion.div
                style={{ y: textY, opacity: textOpacity }}
                className="shell relative z-10 flex h-full flex-col justify-center pb-[12vh] pt-24"
            >
                <motion.p
                    className="mb-8 flex items-center gap-3 text-[11px] uppercase tracking-[0.32em] text-muted"
                    initial={{ opacity: 0, x: -20 }}
                    animate={ready ? { opacity: 1, x: 0 } : undefined}
                    transition={{ duration: 1, ease: EASE, delay: 0.3 }}
                >
                    <span className="h-px w-10 bg-accent" />
                    Philip N. Ogboh — Fullstack Engineer · Frontend Specialist
                </motion.p>

                <h1 className="text-[clamp(2.7rem,6.4vw,7.6rem)] font-medium leading-[1.12] tracking-[-0.035em]">
                    <Mask play delay={0.15}>
                        Interface<span className="text-paper/45">.<wbr />System.<wbr />Product.</span>
                    </Mask>
                    <Mask play delay={0.27}>Fullstack Engineering.</Mask>
                    <Mask play delay={0.39}>
                        &amp;More<span className="text-accent">.</span>
                    </Mask>
                </h1>
            </motion.div>

            <motion.div
                className="shell absolute bottom-8 left-0 z-10 hidden items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-muted md:flex"
                initial={{ opacity: 0 }}
                animate={ready ? { opacity: 1 } : undefined}
                transition={{ duration: 1, delay: 1.4 }}
            >
                <span className="relative block h-10 w-px overflow-hidden bg-line">
                    <motion.span
                        className="absolute inset-x-0 top-0 block h-1/2 bg-paper"
                        animate={{ y: ["-100%", "200%"] }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                    />
                </span>
                Scroll
            </motion.div>
        </section>
    );
}
