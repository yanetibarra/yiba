import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { spawn } from "child_process";

function typecheckWatchPlugin(): Plugin {
    return {
        name: "typecheck-watch",
        configureServer() {
            const proc = spawn(
                "npx",
                ["tsc", "-p", "tsconfig.app.json", "--noEmit", "--watch", "--preserveWatchOutput"],
                { stdio: "inherit", shell: true }
            );
            process.on("exit", () => proc.kill());
        },
    };
}

const coreRoot = path.resolve(__dirname, "asana2");

export default defineConfig({
    build: {
        outDir: "docs",
    },
    define: {
        "process.env": {},
        global: "window",
    },
    plugins: [
        react(),
        typecheckWatchPlugin(),
    ],
    resolve: {
        dedupe: ["react", "react-dom"],
        alias: [
            { find: /^asana2\/(.*)/, replacement: path.join(coreRoot, "$1") },
            { find: /^asana\/(.*)/, replacement: path.join(coreRoot, "asana/$1") },
            { find: /^luna\/(.*)/, replacement: path.join(coreRoot, "luna/$1") },
            { find: /^luna-ui\/(.*)/, replacement: path.join(coreRoot, "luna-ui/$1") },
            { find: /^lunadb\/(.*)/, replacement: path.join(coreRoot, "lunadb/$1") },
            { find: /^tools\/(.*)/, replacement: path.join(coreRoot, "tools/$1") },
        ],
    },
    css: {
        preprocessorOptions: {
            scss: {
                loadPaths: [path.resolve(__dirname), coreRoot],
                silenceDeprecations: ["color-functions", "global-builtin", "import", "if-function"],
                importers: [
                    {
                        findFileUrl(url: string) {
                            if (url === "asana/web/ui/scss/experiments/experiments") {
                                return new URL(
                                    "file://" +
                                        path.resolve(
                                            __dirname,
                                            "generated/experiments_scss_stub.scss"
                                        )
                                );
                            }
                            return null;
                        },
                    },
                ],
            },
        },
    },
});
