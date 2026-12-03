"use client";

import { Icon } from "@iconify/react";
import { STACK } from "../data";
import { Mask, VelocityMarquee } from "./motion";

function Chip({ name, icon }: { name: string; icon: string }) {
    return (
        <span className="group mx-2 flex items-center gap-3 rounded-full border border-white/10 px-6 py-3.5 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-ink">
            <Icon icon={icon} className="text-xl text-paper/80 transition-colors duration-500 group-hover:text-ink" />
            <span className="whitespace-nowrap text-[15px]">{name}</span>
        </span>
    );
}

export default function Stack() {
    const half = Math.ceil(STACK.length / 2);
    return (
        <section aria-labelledby="stack-title" className="relative py-[clamp(4rem,10vh,7rem)]">
            <div className="shell mb-12 flex items-end justify-between gap-6">
                <h2 id="stack-title" className="text-[clamp(1.6rem,2.6vw,2.8rem)] font-normal uppercase leading-tight">
                    <Mask>
                        The <span className="font-serif normal-case italic text-accent">toolkit</span> I build with
                    </Mask>
                </h2>
                <span className="hidden pb-2 text-xs tracking-[0.3em] text-muted md:block">(05)</span>
            </div>
            <div className="space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
                <VelocityMarquee baseVelocity={1.6}>
                    {STACK.slice(0, half).map((s) => (
                        <Chip key={s.name} {...s} />
                    ))}
                    {STACK.slice(0, half).map((s) => (
                        <Chip key={s.name + "b"} {...s} />
                    ))}
                </VelocityMarquee>
                <VelocityMarquee baseVelocity={-1.6}>
                    {STACK.slice(half).map((s) => (
                        <Chip key={s.name} {...s} />
                    ))}
                    {STACK.slice(half).map((s) => (
                        <Chip key={s.name + "b"} {...s} />
                    ))}
                </VelocityMarquee>
            </div>
        </section>
    );
}
