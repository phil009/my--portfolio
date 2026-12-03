import type { StaticImageData } from "next/image";
import {
    bhs,
    citychurch,
    hygen,
    nyangu,
    obliquepath,
    tennaa,
    virtualCardDashboard,
} from "./components/AppImages";

export const EMAIL = "philipogboh60@gmail.com";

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
export const RIBBON_B = ["Creative Engineering", "UI/UX", "PropTech", "FinTech", "SaaS", "Motion", "Product"];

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
    imageUrl: StaticImageData;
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
            "Full-stack service dispatch and payments platform for a hygiene and facility-services company, built solo end to end. Paystack quotes and subscriptions, LGA-based staff dispatch, magic-link field portal, Postgres RLS and 15 transactional emails across three portals.",
        imageUrl: hygen,
        liveUrl: "https://hygen.com.co",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Paystack", "Resend", "Framer Motion"],
        finished: true,
    },
    {
        id: 9,
        name: "Virtual Card Dashboard",
        description:
            "A fintech dashboard concept for a virtual payment card, an NGN wallet and transaction history: revealable card with freeze toggle, quick actions, spend-vs-limit tracking and filterable history.",
        imageUrl: virtualCardDashboard,
        liveUrl: "https://virtual-card-dashboard-chi.vercel.app/",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
        finished: true,
    },
    {
        id: 8,
        name: "Tennaa",
        description:
            "Event vendor marketplace connecting planners with vetted service providers in Nigeria: discovery with search and filters, rich vendor profiles, multi-step booking and AI-assisted recommendations.",
        imageUrl: tennaa,
        liveUrl: "https://tennaa.xyz",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "React 19"],
        finished: false,
    },
    {
        id: 6,
        name: "Brains Specialist Hospital",
        description:
            "Official hospital website built for SEO performance and organic visibility: semantic HTML, schema markup, optimised metadata and a responsive design for local patient discovery.",
        imageUrl: bhs,
        liveUrl: "https://brainsspecialisthospital.com.ng",
        technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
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
        stack: "React, Next.js, TypeScript, Matchmaker.js",
        points: [
            "Architect and maintain a PropTech platform serving property managers and tenants across Nigeria, processing thousands of transactions monthly.",
            "Engineered automated invoicing, rent tracking and tenant communication with real-time dashboard analytics, cutting administrative overhead by 95%.",
            "Implemented secure authentication, encrypted document management and automated notification workflows.",
            "Optimised for a mobile-first user base with sub-second load times and reliable payment processing.",
        ],
    },
    {
        title: "Fullstack Engineer (Contract)",
        company: "Emergence Technologies",
        link: "https://www.linkedin.com/company/emergence-technologies-ltd/",
        period: "Jun 2025 — May 2026",
        stack: "Astro, Supabase, TypeScript",
        points: [
            "Delivered enterprise-scale applications for international clients, owning the lifecycle from design through production.",
            "Led full-stack initiatives across UI/UX, frontend and backend engineering, documentation and QA.",
            "Engineered scalable cross-platform solutions with React Native, TypeScript, Node.js and distributed databases.",
        ],
    },
    {
        title: "Fullstack Engineer (Contract)",
        company: "Oblique Path / Aerrand",
        link: "https://www.obliquepath.dev",
        period: "Jan 2025 — Jun 2025",
        stack: "React, React Native, Next.js, TypeScript, Express, MongoDB",
        points: [
            "Launched ObliquePath's corporate site and built custom web apps for enterprise clients.",
            "Raised development velocity by 40% with a reusable component library.",
            "Built Aerrand's cross-platform parcel delivery app with real-time Socket.io tracking, Google Maps and push notifications.",
            "Built RESTful APIs for order workflows, driver assignment and authentication with Node.js and Express.",
        ],
    },
    {
        title: "Frontend Developer",
        company: "Geecore LLC",
        link: "https://geecorelimited.com",
        period: "Mar 2024 — Jan 2025",
        stack: "React, TypeScript, Node.js, Express",
        points: [
            "Spearheaded frontend development for an AI-powered web builder and a portfolio of template websites.",
            "Redesigned the corporate website around accessibility and UX, improving engagement and client acquisition.",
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
        ],
    },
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
    { name: "Tailwind CSS", icon: "simple-icons:tailwindcss" },
    { name: "MongoDB", icon: "simple-icons:mongodb" },
    { name: "PostgreSQL", icon: "simple-icons:postgresql" },
    { name: "Supabase", icon: "simple-icons:supabase" },
    { name: "Firebase", icon: "simple-icons:firebase" },
    { name: "Socket.io", icon: "simple-icons:socketdotio" },
    { name: "Git", icon: "simple-icons:git" },
    { name: "Figma", icon: "simple-icons:figma" },
];
