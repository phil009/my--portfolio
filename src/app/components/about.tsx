"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CV } from "../data";
import { useApp } from "./app-provider";
import { profilePic } from "./AppImages";
import { FadeUp, GhostLetter, Mask, ScrollWords, SectionHeading } from "./motion";

const Avatar = (
    <span className="mx-[0.1em] inline-block h-[0.95em] w-[0.95em] translate-y-[-0.06em] overflow-hidden rounded-full align-middle ring-1 ring-white/20">
        <Image src={profilePic} alt="Philip" width={96} height={96} className="h-full w-full object-cover" />
    </span>
);

const STATEMENT: (string | React.ReactNode)[] = [
    ..."I'm".split(" "),
    Avatar,
    ..."Philip, a fullstack engineer with 3+ years shipping production products across PropTech, FinTech & SaaS, with real depth in payment and financing flows. I architect frontends that stay simple for everyday people, and the systems underneath them.".split(
        " ",
    ),
];

export default function About() {
    const { scrollTo } = useApp();
    return (
        <section id="about" className="shell relative py-[clamp(6rem,14vh,10rem)]">
            <SectionHeading title="About Me" index="01" />

            <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-[clamp(2rem,6vw,8rem)]">
                <GhostLetter letter="g" className="hidden text-[clamp(14rem,21vw,26rem)] lg:block" />

                <div>
                    <h3 className="text-[clamp(1.6rem,2.6vw,2.8rem)] font-normal uppercase leading-tight">
                        <Mask>We build what people feel.</Mask>
                    </h3>

                    <ScrollWords
                        tokens={STATEMENT}
                        className="mt-10 text-[clamp(1.25rem,2.05vw,2.2rem)] uppercase leading-[1.55] tracking-[0.005em] [word-spacing:0.05em]"
                    />

                    <FadeUp className="mt-14 flex flex-wrap items-center gap-x-12 gap-y-6" delay={0.1}>
                        <button
                            onClick={() => scrollTo("contact")}
                            className="slash-link text-[clamp(1.1rem,1.5vw,1.6rem)] tracking-wide"
                        >
                            Contact Me
                        </button>
                        <a
                            href={CV.href}
                            download={CV.file}
                            data-cursor="Download"
                            className="slash-link text-[clamp(1.1rem,1.5vw,1.6rem)] tracking-wide"
                        >
                            Download CV ↓
                        </a>
                        <span className="flex items-center gap-3 text-sm text-muted">
                            <motion.span
                                className="block h-3 w-8 bg-accent"
                                style={{ skewY: -22 }}
                                animate={{ scaleX: [1, 0.6, 1] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            />
                            Based in Kaduna, Nigeria · Working worldwide
                        </span>
                    </FadeUp>
                </div>
            </div>
        </section>
    );
}
