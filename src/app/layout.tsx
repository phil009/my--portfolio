import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Poppins } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { AppProvider } from "./components/app-provider";

const sans = Poppins({
    subsets: ["latin"],
    weight: ["200", "300", "400", "500", "600"],
    variable: "--font-sans",
    display: "swap",
});

const serif = Instrument_Serif({
    subsets: ["latin"],
    weight: ["400"],
    style: ["normal", "italic"],
    variable: "--font-serif",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Philip N. Ogboh | Fullstack Engineer",
    description:
        "Portfolio of Philip N. Ogboh — Fullstack Engineer, Frontend Specialist, and Founder. Building PropTech, FinTech, and SaaS platforms with React, Next.js, and TypeScript.",
};

export const viewport: Viewport = {
    themeColor: "#050505",
    colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${sans.variable} ${serif.variable}`}>
            <body className="font-sans">
                <AppProvider>{children}</AppProvider>
            </body>
        </html>
    );
}
