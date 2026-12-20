// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

import expressiveCode from "astro-expressive-code";

export default defineConfig({
    site: "https://axelrogg.github.io",

    vite: {
        plugins: [tailwindcss()],
    },

    markdown: {
        remarkPlugins: [remarkMath],
        rehypePlugins: [rehypeKatex],
    },

    integrations: [
        expressiveCode({
            themes: ["ayu-dark"],
            styleOverrides: {
                frames: {
                    tooltipSuccessBackground: "#5d0ec0",
                },
            },
        }),
    ],
});
