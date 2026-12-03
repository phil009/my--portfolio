/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                serif: ["var(--font-serif)", "Georgia", "serif"],
            },
            colors: {
                ink: "rgb(var(--ink) / <alpha-value>)",
                paper: "rgb(var(--paper) / <alpha-value>)",
                accent: "rgb(var(--accent) / <alpha-value>)",
                muted: "rgb(var(--muted) / <alpha-value>)",
                line: "rgb(var(--line) / <alpha-value>)",
                primary: "hsl(var(--foreground))",
                border: "hsl(var(--border))",
            },
            transitionTimingFunction: {
                expo: "cubic-bezier(0.22, 1, 0.36, 1)",
                "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
            },
        },
    },
    plugins: [require("tailwindcss-animate")],
};
