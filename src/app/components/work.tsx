"use client";

import Image from "next/image";
import {
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
    useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { PROJECTS, type Project } from "../data";
import { EASE, GhostLetter, SectionHeading } from "./motion";

function Poster({ project }: { project: Project }) {
    return (
        <div className="absolute inset-0 flex flex-col justify-between overflow-hidden bg-[#0d0d0d] p-6 transition-transform [transition-duration:1400ms] ease-expo group-hover:scale-[1.04]">
            {/* fine grid + accent glow */}
            <div
                aria-hidden
                className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255)_1px,transparent_1px)] [background-size:2.5rem_2.5rem]"
            />
            <div
                aria-hidden
                className="absolute -right-1/4 -top-1/3 h-[90%] w-[70%] rounded-full bg-accent/20 blur-3xl transition-opacity duration-1000 group-hover:opacity-60"
            />
            <span className="relative self-end text-[10px] uppercase tracking-[0.28em] text-muted">
                {project.platform}
            </span>
            {project.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                    src={project.logo}
                    alt={project.name}
                    className="relative h-[clamp(2.2rem,3.6vw,3.4rem)] w-auto self-start"
                />
            ) : (
                <span className="relative self-start text-[clamp(3rem,5.4vw,5.6rem)] font-semibold uppercase leading-none tracking-[-0.03em] text-outline-strong">
                    {project.name}
                </span>
            )}
        </div>
    );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
    const linked = Boolean(project.liveUrl);
    const Wrapper = linked ? motion.a : motion.div;
    return (
        <Wrapper
            {...(linked
                ? {
                      href: project.liveUrl,
                      target: "_blank",
                      rel: "noreferrer",
                      "data-cursor": "View",
                  }
                : {})}
            className={`group block w-[min(82vw,26rem)] shrink-0 lg:w-[clamp(20rem,25vw,30rem)] ${
                index % 2 === 1 ? "lg:mt-[16vh]" : ""
            }`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px -5% -10% 0px" }}
            transition={{ duration: 1.2, ease: EASE }}
        >
            <div className="relative aspect-[4/3] overflow-hidden bg-[#111]">
                {project.imageUrl ? (
                    <Image
                        src={project.imageUrl}
                        alt={project.name}
                        fill
                        sizes="(min-width: 1024px) 30vw, 85vw"
                        className="object-cover grayscale-0 hover:grayscale-0 transition-[transform,filter] [transition-duration:1400ms] ease-expo group-hover:scale-[1.07] lg:grayscale-[0.35] lg:group-hover:grayscale-0"
                    />
                ) : (
                    <Poster project={project} />
                )}
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/20" />
                {!project.finished && (
                    <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[10px] uppercase tracking-[0.2em] backdrop-blur">
                        In progress
                    </span>
                )}
                <span className="absolute bottom-3 right-3 text-[11px] tabular-nums tracking-[0.2em] text-white/80 mix-blend-difference">
                    {String(index + 1).padStart(2, "0")}
                </span>
            </div>
            <div className="mt-7 text-center">
                <h3 className="text-[clamp(1.3rem,1.6vw,1.8rem)] font-normal tracking-wide transition-colors duration-500 group-hover:text-accent">
                    {project.name}
                </h3>
                <p className="mt-3 flex items-center justify-center gap-2 text-[13px] uppercase tracking-[0.12em] text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {project.technologies.slice(0, 2).join(" · ")}
                </p>
                <p className="mx-auto mt-4 line-clamp-2 max-w-[90%] text-[13px] font-light leading-relaxed text-paper/50 opacity-100 transition-opacity duration-700 lg:opacity-0 lg:group-hover:opacity-100">
                    {project.description}
                </p>
            </div>
        </Wrapper>
    );
}

export default function Work() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const [distance, setDistance] = useState(0);
    const [current, setCurrent] = useState(1);
    const [horizontal, setHorizontal] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const measure = () => {
            setHorizontal(mq.matches);
            const track = trackRef.current;
            if (!track) return;
            setDistance(
                mq.matches
                    ? Math.max(0, track.scrollWidth - window.innerWidth)
                    : 0,
            );
        };
        measure();
        const ro = new ResizeObserver(measure);
        if (trackRef.current) ro.observe(trackRef.current);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, []);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });
    const smooth = useSpring(scrollYProgress, {
        stiffness: 110,
        damping: 28,
        mass: 0.35,
    });
    const x = useTransform(smooth, [0, 1], [0, -distance]);
    const bgX = useTransform(smooth, [0, 1], ["5%", "-25%"]);
    const bar = useTransform(smooth, [0, 1], [0, 1]);

    useMotionValueEvent(scrollYProgress, "change", (v) => {
        setCurrent(
            Math.min(
                PROJECTS.length,
                Math.max(1, Math.round(v * (PROJECTS.length - 1)) + 1),
            ),
        );
    });

    return (
        <section
            id="work"
            ref={sectionRef}
            className="relative"
            style={{
                height: horizontal ? `calc(100vh + ${distance}px)` : undefined,
            }}
        >
            <div
                className={
                    horizontal
                        ? "sticky top-0 flex h-screen flex-col overflow-hidden"
                        : "relative overflow-hidden py-24"
                }
            >
                {/* outlined backdrop words */}
                <motion.div
                    aria-hidden
                    style={{ x: horizontal ? bgX : 0 }}
                    className="pointer-events-none absolute bottom-[2vh] left-0 select-none whitespace-nowrap text-[clamp(5rem,13vw,15rem)] font-semibold uppercase leading-none tracking-[-0.02em] text-outline"
                >
                    Selected Work — Selected Work
                </motion.div>

                <div className="shell relative z-10 pt-[clamp(6rem,14vh,9rem)]">
                    <div className="flex items-end justify-between">
                        <SectionHeading
                            title="Portfolio"
                            index="03"
                        />
                        <div className="hidden items-center gap-4 pb-1 text-xs tabular-nums tracking-[0.25em] text-muted lg:flex">
                            <span className="text-paper">
                                {String(current).padStart(2, "0")}
                            </span>
                            <span className="relative block h-px w-28 bg-line">
                                <motion.span
                                    className="absolute inset-0 origin-left bg-accent"
                                    style={{ scaleX: bar }}
                                />
                            </span>
                            <span>
                                {String(PROJECTS.length).padStart(2, "0")}
                            </span>
                        </div>
                    </div>
                </div>

                <div
                    className={
                        horizontal
                            ? "relative z-10 flex flex-1 items-center"
                            : "relative z-10 mt-16"
                    }
                >
                    <motion.div
                        ref={trackRef}
                        style={{ x: horizontal ? x : 0 }}
                        className={
                            horizontal
                                ? "flex w-max items-start gap-[clamp(2rem,3vw,3.5rem)] pl-[var(--shell-l)] pr-[var(--shell-r)] will-change-transform"
                                : "shell flex flex-col items-center gap-20"
                        }
                    >
                        {horizontal && (
                            <div className="flex w-[clamp(14rem,18vw,22rem)] shrink-0 flex-col justify-center">
                                <GhostLetter
                                    letter="p"
                                    className="text-[clamp(14rem,20vw,24rem)]"
                                />
                            </div>
                        )}
                        {PROJECTS.map((p, i) => (
                            <ProjectCard
                                key={p.id}
                                project={p}
                                index={i}
                            />
                        ))}
                        {horizontal && (
                            <div className="flex h-[clamp(15rem,19vw,22.5rem)] w-[clamp(16rem,20vw,24rem)] shrink-0 flex-col justify-end border-l border-line pl-10">
                                <p className="text-[clamp(1.4rem,2vw,2.2rem)] leading-snug">
                                    More in the
                                    <br />
                                    <span className="font-serif italic text-accent">
                                        works.
                                    </span>
                                </p>
                                <a
                                    href="https://github.com/phil009"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="slash-link mt-6 self-start text-lg"
                                >
                                    GitHub
                                </a>
                            </div>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
