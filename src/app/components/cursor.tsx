"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Dot that tracks the pointer exactly plus a ring that trails on a spring.
 * Elements with data-cursor="Label" turn the ring into an orange label bubble.
 */
export default function Cursor() {
    const [enabled, setEnabled] = useState(false);
    const [hover, setHover] = useState(false);
    const [label, setLabel] = useState<string | null>(null);
    const [down, setDown] = useState(false);
    const [visible, setVisible] = useState(false);

    const x = useMotionValue(-100);
    const y = useMotionValue(-100);
    const rx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.6 });
    const ry = useSpring(y, { stiffness: 260, damping: 26, mass: 0.6 });

    useEffect(() => {
        if (!window.matchMedia("(pointer: fine)").matches) return;
        setEnabled(true);
        document.documentElement.classList.add("has-cursor");

        const move = (e: PointerEvent) => {
            x.set(e.clientX);
            y.set(e.clientY);
            setVisible(true);
        };
        const over = (e: PointerEvent) => {
            const t = (e.target as Element | null)?.closest?.("a, button, [data-cursor]");
            setHover(!!t);
            setLabel(t?.getAttribute("data-cursor") ?? null);
        };
        const leave = () => setVisible(false);
        const pd = () => setDown(true);
        const pu = () => setDown(false);

        window.addEventListener("pointermove", move);
        window.addEventListener("pointerover", over);
        document.addEventListener("pointerleave", leave);
        window.addEventListener("pointerdown", pd);
        window.addEventListener("pointerup", pu);
        return () => {
            document.documentElement.classList.remove("has-cursor");
            window.removeEventListener("pointermove", move);
            window.removeEventListener("pointerover", over);
            document.removeEventListener("pointerleave", leave);
            window.removeEventListener("pointerdown", pd);
            window.removeEventListener("pointerup", pu);
        };
    }, [x, y]);

    if (!enabled) return null;

    const ringSize = label ? 96 : hover ? 64 : 38;

    return (
        <div className="pointer-events-none fixed inset-0 z-[120]" style={{ opacity: visible ? 1 : 0 }}>
            <motion.div
                className="absolute left-0 top-0 grid place-items-center rounded-full border border-solid"
                style={{ x: rx, y: ry, translateX: "-50%", translateY: "-50%" }}
                animate={{
                    width: ringSize,
                    height: ringSize,
                    scale: down ? 0.85 : 1,
                    backgroundColor: label ? "rgb(255,106,31)" : "rgba(255,255,255,0)",
                    borderColor: label ? "rgba(255,106,31,1)" : hover ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
            >
                <AnimatePresence>
                    {label && (
                        <motion.span
                            key={label}
                            initial={{ opacity: 0, scale: 0.6 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.6 }}
                            transition={{ duration: 0.25 }}
                            className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink"
                        >
                            {label}
                        </motion.span>
                    )}
                </AnimatePresence>
            </motion.div>
            <motion.div
                className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-accent"
                style={{ x, y, translateX: "-50%", translateY: "-50%" }}
                animate={{ scale: hover ? 0 : 1 }}
                transition={{ duration: 0.2 }}
            />
        </div>
    );
}
