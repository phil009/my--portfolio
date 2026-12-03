"use client";

import { AnimatePresence, animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useApp } from "./app-provider";
import { EASE, EASE_IN_OUT } from "./motion";

const WORD = "philip".split("");

export default function Preloader() {
    const { setReady } = useApp();
    const [count, setCount] = useState(0);
    const [done, setDone] = useState(false);

    useEffect(() => {
        const controls = animate(0, 100, {
            duration: 2,
            ease: [0.65, 0, 0.35, 1],
            onUpdate: (v) => setCount(Math.round(v)),
            onComplete: () => {
                setTimeout(() => {
                    setDone(true);
                    setReady(true);
                }, 300);
            },
        });
        return () => controls.stop();
    }, [setReady]);

    return (
        <AnimatePresence>
            {!done && (
                <motion.div
                    key="preloader"
                    className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-6 py-8 md:px-12"
                    initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                    transition={{ duration: 1.15, ease: EASE_IN_OUT }}
                >
                    <div className="flex justify-between text-[11px] uppercase tracking-[0.3em] text-muted">
                        <span>Fullstack Engineer</span>
                        <span>Portfolio ©{new Date().getFullYear()}</span>
                    </div>

                    <div className="flex items-end justify-center overflow-hidden text-[clamp(4rem,14vw,12rem)] font-medium leading-none tracking-[-0.04em]">
                        {WORD.map((c, i) => (
                            <motion.span
                                key={i}
                                className="inline-block"
                                initial={{ y: "110%" }}
                                animate={{ y: "0%" }}
                                exit={{ y: "-110%" }}
                                transition={{ duration: 1, ease: EASE, delay: 0.1 + i * 0.06 }}
                            >
                                {c}
                            </motion.span>
                        ))}
                        <motion.span
                            className="inline-block text-accent"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
                        >
                            .
                        </motion.span>
                    </div>

                    <div>
                        <div className="mb-4 flex items-end justify-between">
                            <span className="max-w-[16rem] text-xs leading-relaxed text-muted">
                                Interfaces, systems & products, built in Kaduna, Nigeria.
                            </span>
                            <span className="font-light tabular-nums text-[clamp(3rem,8vw,7rem)] leading-none">
                                {String(count).padStart(3, "0")}
                            </span>
                        </div>
                        <div className="h-px w-full bg-line">
                            <div className="h-full bg-accent" style={{ width: `${count}%` }} />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
