"use client";

import {
    motion,
    useAnimationFrame,
    useInView,
    useMotionValue,
    useScroll,
    useSpring,
    useTransform,
    useVelocity,
    type MotionValue,
} from "framer-motion";
import { Fragment, useId, useRef, type ReactNode } from "react";
import { useApp } from "./app-provider";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

const wrap = (min: number, max: number, v: number) => {
    const r = max - min;
    return ((((v - min) % r) + r) % r) + min;
};

/**
 * Text that rises out of a mask. Plays when scrolled into view, or when `play`
 * is passed (hero, which waits for the preloader).
 */
export function Mask({
    children,
    delay = 0,
    play,
    className = "",
    duration = 1.25,
}: {
    children: ReactNode;
    delay?: number;
    play?: boolean;
    className?: string;
    duration?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
    const { ready } = useApp();
    const go = (play ?? inView) && ready;

    return (
        <span ref={ref} className={`block overflow-hidden pb-[0.12em] -mb-[0.12em] ${className}`}>
            <motion.span
                className="block origin-bottom-left will-change-transform"
                initial={{ y: "115%", rotate: 4 }}
                animate={go ? { y: "0%", rotate: 0 } : undefined}
                transition={{ duration, ease: EASE, delay }}
            >
                {children}
            </motion.span>
        </span>
    );
}

/** Soft fade + blur + lift, used for body copy. */
export function FadeUp({
    children,
    delay = 0,
    className = "",
    y = 28,
}: {
    children: ReactNode;
    delay?: number;
    className?: string;
    y?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
    const { ready } = useApp();
    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y, filter: "blur(10px)" }}
            animate={inView && ready ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ duration: 1.1, ease: EASE, delay }}
        >
            {children}
        </motion.div>
    );
}

/** Section title with the short underline from the reference. */
export function SectionHeading({ title, index }: { title: string; index: string }) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
    return (
        <div ref={ref} className="flex items-end justify-between gap-6">
            <div>
                <h2 className="text-[clamp(2rem,3.1vw,3.4rem)] font-normal uppercase leading-none tracking-[0.01em]">
                    <Mask>{title}</Mask>
                </h2>
                <motion.span
                    className="mt-4 block h-px w-16 origin-left bg-paper/70"
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : undefined}
                    transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
                />
            </div>
            <span className="hidden pb-1 text-xs tracking-[0.3em] text-muted md:block">({index})</span>
        </div>
    );
}

/** Huge outlined glyph that drifts against the scroll. */
export function GhostLetter({ letter, className = "" }: { letter: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["18%", "-18%"]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);
    return (
        <motion.span
            ref={ref}
            aria-hidden
            style={{ y, rotate }}
            className={`pointer-events-none block select-none font-light leading-[0.8] text-outline ${className}`}
        >
            {letter}
        </motion.span>
    );
}

/** Paragraph whose words light up as it travels through the viewport. */
export function ScrollWords({ tokens, className = "" }: { tokens: (string | ReactNode)[]; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
    const n = tokens.length;
    return (
        <p ref={ref} className={className}>
            {tokens.map((t, i) => (
                <Fragment key={i}>
                    <Word progress={scrollYProgress} range={[i / n, (i + 1) / n]}>
                        {t}
                    </Word>{" "}
                </Fragment>
            ))}
        </p>
    );
}

function Word({
    children,
    progress,
    range,
}: {
    children: ReactNode;
    progress: MotionValue<number>;
    range: [number, number];
}) {
    const opacity = useTransform(progress, range, [0.12, 1]);
    const y = useTransform(progress, range, [6, 0]);
    return (
        <motion.span style={{ opacity, y }} className="inline-block align-middle">
            {children}
        </motion.span>
    );
}

/**
 * Endless strip that drifts on its own and is pushed by scroll velocity,
 * flipping direction with the scroll direction. Children are rendered twice.
 */
export function VelocityMarquee({
    children,
    baseVelocity = 3,
    className = "",
}: {
    children: ReactNode;
    baseVelocity?: number;
    className?: string;
}) {
    const baseX = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useVelocity(scrollY);
    const smooth = useSpring(velocity, { damping: 50, stiffness: 300 });
    const factor = useTransform(smooth, [-1500, 0, 1500], [-4, 0, 4], { clamp: false });
    const dir = useRef(1);
    const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);

    useAnimationFrame((_, delta) => {
        const f = factor.get();
        if (f < -0.05) dir.current = -1;
        else if (f > 0.05) dir.current = 1;
        const step = dir.current * baseVelocity * (delta / 1000) * (1 + Math.abs(f));
        baseX.set(baseX.get() - step);
    });

    return (
        <div className={`overflow-hidden ${className}`}>
            <motion.div style={{ x }} className="flex w-max will-change-transform">
                <div className="flex shrink-0">{children}</div>
                <div className="flex shrink-0" aria-hidden>
                    {children}
                </div>
            </motion.div>
        </div>
    );
}

/** Circular text badge that spins, and spins harder while you scroll. */
export function RotatingBadge({
    text,
    size = 96,
    children,
    className = "",
    textClassName = "fill-paper",
}: {
    text: string;
    size?: number;
    children?: ReactNode;
    className?: string;
    textClassName?: string;
}) {
    const rot = useMotionValue(0);
    const { scrollY } = useScroll();
    const velocity = useVelocity(scrollY);
    const boost = useSpring(useTransform(velocity, (v) => Math.min(Math.abs(v) / 250, 10)), {
        damping: 30,
        stiffness: 120,
    });
    useAnimationFrame((_, delta) => {
        rot.set(rot.get() + delta * 0.018 * (1 + boost.get()));
    });
    const id = `badge${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

    return (
        <div className={`relative grid place-items-center ${className}`} style={{ width: size, height: size }}>
            <motion.svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" style={{ rotate: rot }}>
                <defs>
                    <path id={id} d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
                </defs>
                <text className={`${textClassName} text-[8.6px] uppercase`} style={{ letterSpacing: "0.32em" }}>
                    <textPath href={`#${id}`} textLength={252} lengthAdjust="spacing">
                        {text}
                    </textPath>
                </text>
            </motion.svg>
            <div className="relative z-10 grid aspect-square w-[62%] place-items-center rounded-full bg-paper text-ink">
                {children}
            </div>
        </div>
    );
}
