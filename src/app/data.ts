import type { StaticImageData } from "next/image";
import {
    aerrand,
    bhs,
    citychurch,
    hygen,
    nyangu,
    obliquepath,
    ovation,
    tennaa,
} from "./components/AppImages";

export const EMAIL = "philipogboh60@gmail.com";
export const CV = { href: "/Philip-Ogboh-CV.pdf", file: "Philip-Ogboh-CV.pdf" };

export const SOCIALS = [
    { short: "GH", label: "GitHub", href: "https://github.com/phil009" },
    { short: "IN", label: "LinkedIn", href: "https://www.linkedin.com/in/philipogboh" },
    {
        short: "IG",
        label: "Instagram",
        href: "https://www.instagram.com/philip.n.ogboh?igsh=MWF2cDdzNXVrNGJwOQ==",
    },
    { short: "EM", label: "Email", href: `mailto:${EMAIL}` },
];

export const NAV = [
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "work", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
];

export const RIBBON_A = ["Frontend", "Fullstack", "Next.js", "TypeScript", "React Native", "Systems"];
export const RIBBON_B = ["Creative Engineering", "UI/UX", "PropTech", "FinTech", "Payments", "SaaS", "Motion", "Product"];

export const SERVICES = [
    {
        title: "Frontend Engineering.",
        body: "Interfaces that feel inevitable. I build fast, accessible React and Next.js frontends with motion that earns its place, and lead the teams that ship them.",
    },
    {
        title: "Fullstack Systems.",
        body: "From Postgres row-level security to Paystack payment rails, I design the APIs, data models and workflows underneath the product, and keep them reliable.",
    },
    {
        title: "Product & UI.",
        body: "From a blank Figma file to production: shaping flows, building design systems and sweating the details people feel on the other side of the screen.",
    },
];

export interface Project {
    id: number;
    name: string;
    description: string;
    /** screenshot; projects without one get a typographic poster card */
    imageUrl?: StaticImageData;
    /** optional logo shown on the poster card */
    logo?: string;
    platform?: string;
    liveUrl?: string;
    githubUrl?: string;
    technologies: string[];
    finished: boolean;
}

export const PROJECTS: Project[] = [
    {
        id: 10,
        name: "HYGEN",
        description:
        "Book cleaning services anywhere in Nigeria. Built for the Hygen startup with staff and admin portals that run the whole process, from Paystack quotes and subscriptions to field dispatch.",
        imageUrl: hygen,
        liveUrl: "https://hygen.com.co",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Paystack"],
        finished: true,
    },
    {
        id: 11,
        name: "Ovation",
        description:
        "Capture, total and report donations at honouring events. An installable, offline-first PWA built for noisy, dim halls and accessible to everyone in the room.",
        logo: "/ovation-lockup-white.svg",
        platform: "Installable PWA",
        imageUrl: ovation,
        liveUrl: "https://ovation-web-eta.vercel.app/welcome",
        technologies: ["Next.js", "PWA", "TypeScript", "React 19", "Dexie"],
        finished: true,
    },
    {
        id: 6,
        name: "Brains Specialist Hospital",
        description:
        "Official hospital website built around SEO performance: schema markup, semantic HTML, local search optimisation and strong Core Web Vitals.",
        imageUrl: bhs,
        liveUrl: "https://brainsspecialisthospital.com.ng",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        finished: true,
    },
    {
        id: 12,
        name: "Hedge",
        description:
            "A privacy-first content blocker with built-in accountability. On-device DNS filtering on Windows and Android, tamper lockdown, a Cloudflare Workers API that alerts partners, and a passwordless partner dashboard.",
        platform: "Windows · Android · Web",
        technologies: ["TypeScript", "Kotlin", "Cloudflare Workers", "D1", "Hono", "React"],
        finished: true,
    },
    {
        id: 3,
        name: "Nyangu",
        description:
        "Directed the frontend team that architected and deployed Nyangu, a real estate marketplace connecting renters, agents, hotel owners and landlords nationwide.",
        imageUrl: nyangu,
        liveUrl: "https://www.nyangu.com/",
        technologies: ["Next.js", "Tailwind", "Shadcn", "Tanstack Query", "TypeScript"],
        finished: true,
    },
    {
        id: 13,
        name: "Aerrand",
        description:
        "Cross-platform parcel delivery app with real-time Socket.io tracking, Google Maps and push notifications, backed by REST APIs for orders, driver assignment and auth.",
        platform: "iOS · Android",
        imageUrl: aerrand,
        technologies: ["Flutter", "Socket.io", "Node.js", "Express", "MongoDB"],
        liveUrl: "https://aerrand.com",
        finished: true,
    },
    {
        id: 1,
        name: "Oblique Path",
        description:
        "Responsive platform showcasing AI-powered automation for service businesses, with case studies, testimonials, conversion-focused CTAs and SEO-optimised static content.",
        imageUrl: obliquepath,
        liveUrl: "https://www.obliquepath.dev/",
        technologies: ["Next.js", "Tailwind", "Shadcn", "Framer Motion", "TypeScript", "Node.js", "Express", "Resend"],
        finished: true,
    },
    {
        id: 8,
        name: "Tennaa",
        description:
            "A Nigerian event vendor marketplace connecting event planners with vendors across categories: vendor and customer portals, a waitlist landing page and a Supabase backend.",
        imageUrl: tennaa,
        liveUrl: "https://tennaa.xyz",
        technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Railway"],
        finished: false,
    },
    {
        id: 2,
        name: "City Church",
        description:
            "Redesigned and rebuilt the City Church website with YouTube live streaming, a Paystack-powered store for audio messages, and forms for contact and group registrations.",
        imageUrl: citychurch,
        liveUrl: "https://citychurchcalabar.org/",
        technologies: ["Next.js", "Tailwind", "Shadcn", "Framer Motion", "TypeScript", "Node.js", "Express", "MongoDB"],
        finished: true,
    },
];

export const EXPERIENCES = [
    {
        title: "Fullstack Engineer",
        company: "Telah.ng",
        link: "https://telah.ng",
        period: "Jul 2025 — Present",
        stack: "React, Next.js, TypeScript, Matchmaker.js, Supabase",
        points: [
            "Architect and maintain a PropTech platform serving property managers and tenants across Nigeria, processing thousands of financial transactions monthly.",
            "Engineered automated invoicing, rent tracking and real-time dashboard analytics, a recurring-payment and financial-tracking system that cut administrative overhead by 95%.",
            "Implemented enterprise-grade security, encrypted document management and mobile-first performance for users on variable networks.",
            "Drive cross-functional work integrating the property manager and tenant portals for seamless payment collection and communication.",
        ],
    },
    {
        title: "Fullstack Engineer (Contract)",
        company: "Emergence Technologies",
        link: "https://www.linkedin.com/company/emergence-technologies-ltd/",
        period: "May 2025 — May 2026",
        stack: "Astro, Supabase, TypeScript, React Native",
        points: [
            "Architected and delivered enterprise-scale applications for international clients, owning the lifecycle from design through production.",
            "Led full-stack initiatives across UI/UX, frontend and backend engineering, technical documentation and QA.",
            "Engineered scalable cross-platform solutions with React Native, TypeScript, Node.js and distributed databases for global teams.",
        ],
    },
    {
        title: "Frontend Developer",
        company: "Geecore LLC",
        link: "https://geecorelimited.com",
        period: "Mar 2024 — May 2025",
        stack: "React, TypeScript, Node.js, Express",
        points: [
            "Spearheaded frontend development for an AI-powered web builder and a portfolio of template websites.",
            "Redesigned the corporate website around accessibility and UX, improving engagement and client acquisition.",
            "Helped deploy AI-driven web solutions that pair machine learning with intuitive interfaces.",
        ],
    },
    {
        title: "Freelance Frontend Developer",
        company: "Independent",
        link: "",
        period: "2023 — Feb 2024",
        stack: "HTML, CSS, JavaScript",
        points: [
            "Designed and developed template and portfolio sites for clients, from brief to delivery.",
            "Delivered responsive, cross-browser sites to spec and managed projects independently.",
        ],
    },
];

export const EDUCATION = [
    { degree: "MBA, Fintech & Blockchain", school: "Nexford University", period: "Sep 2026 — Present" },
    { degree: "B.Sc. Computer Science", school: "University of Nigeria, Nsukka", period: "2018 — 2023" },
];

export const STACK = [
    { name: "JavaScript", icon: "simple-icons:javascript" },
    { name: "TypeScript", icon: "simple-icons:typescript" },
    { name: "React", icon: "simple-icons:react" },
    { name: "Next.js", icon: "simple-icons:nextdotjs" },
    { name: "React Native", icon: "simple-icons:expo" },
    { name: "Astro", icon: "simple-icons:astro" },
    { name: "Node.js", icon: "simple-icons:nodedotjs" },
    { name: "Express", icon: "simple-icons:express" },
    { name: "Hono", icon: "simple-icons:hono" },
    { name: "Cloudflare Workers", icon: "simple-icons:cloudflareworkers" },
    { name: "Kotlin", icon: "simple-icons:kotlin" },
    { name: "Tailwind CSS", icon: "simple-icons:tailwindcss" },
    { name: "MongoDB", icon: "simple-icons:mongodb" },
    { name: "PostgreSQL", icon: "simple-icons:postgresql" },
    { name: "SQLite", icon: "simple-icons:sqlite" },
    { name: "Supabase", icon: "simple-icons:supabase" },
    { name: "Firebase", icon: "simple-icons:firebase" },
    { name: "Socket.io", icon: "simple-icons:socketdotio" },
    { name: "Git", icon: "simple-icons:git" },
    { name: "Figma", icon: "simple-icons:figma" },
];
