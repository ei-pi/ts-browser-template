import { resolve } from "node:path";
import type { UserConfig } from "vite";

const config: UserConfig = {
    build: {
        rolldownOptions: {
            input: {
                main: resolve(import.meta.dirname, "./index.html"),
            },
            output: {
                entryFileNames: "scripts/[name]-[hash].js",
                chunkFileNames: "scripts/[name]-[hash].js",
            },
            optimization: {
                inlineConst: { mode: "smart" },
            },
            transform: {
                dropLabels: ["DEBUG"],
            },
        },
    },
};

// vite stuff
// oxlint-disable-next-line no-default-export
export default config;
