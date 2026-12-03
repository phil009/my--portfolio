"use client";

import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type AppCtx = {
    lenis: Lenis | null;
    /** true once the preloader curtain starts lifting; entry animations key off this */
    ready: boolean;
    setReady: (v: boolean) => void;
    scrollTo: (target: string | number) => void;
    /** pause/resume page scroll (menu overlay, preloader) */
    lock: (locked: boolean) => void;
};

const Ctx = createContext<AppCtx>({
    lenis: null,
    ready: false,
    setReady: () => {},
    scrollTo: () => {},
    lock: () => {},
});

export const useApp = () => useContext(Ctx);

const easeInOutExpo = (t: number) =>
    t === 0 ? 0 : t === 1 ? 1 : t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [lenis, setLenis] = useState<Lenis | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if ("scrollRestoration" in history) history.scrollRestoration = "manual";
        window.scrollTo(0, 0);

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        const l = new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, touchMultiplier: 1.3 });
        setLenis(l);

        let id = 0;
        const raf = (t: number) => {
            l.raf(t);
            id = requestAnimationFrame(raf);
        };
        id = requestAnimationFrame(raf);

        return () => {
            cancelAnimationFrame(id);
            l.destroy();
            setLenis(null);
        };
    }, []);

    const lock = useCallback(
        (locked: boolean) => {
            document.documentElement.style.overflow = locked ? "hidden" : "";
            if (lenis) {
                if (locked) lenis.stop();
                else lenis.start();
            }
        },
        [lenis],
    );

    // Hold the page still until the preloader hands over
    useEffect(() => {
        lock(!ready);
    }, [ready, lock]);

    const scrollTo = useCallback(
        (target: string | number) => {
            const el = typeof target === "string" ? document.getElementById(target) : null;
            if (typeof target === "string" && !el) return;
            if (lenis) {
                lenis.scrollTo(el ?? (target as number), { duration: 1.8, easing: easeInOutExpo, force: true });
            } else if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            } else {
                window.scrollTo({ top: target as number, behavior: "smooth" });
            }
        },
        [lenis],
    );

    return (
        <Ctx.Provider value={{ lenis, ready, setReady, scrollTo, lock }}>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </Ctx.Provider>
    );
}
