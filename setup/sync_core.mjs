#!/usr/bin/env node

import fs from "fs";
import path from "path";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const DRY_RUN = process.argv.includes("--dry-run");
const VERBOSE = process.argv.includes("--verbose");
const TRACE_IDX = process.argv.indexOf("--trace");
const TRACE_TARGET = TRACE_IDX !== -1 ? process.argv[TRACE_IDX + 1] : null;
const TRACE_EXTERNAL = process.argv.includes("--trace-external");

const CODEZ = process.env.CODEZ;
if (!CODEZ) {
    console.error("Error: $CODEZ environment variable is not set.");
    process.exit(1);
}

const ASANA2 = path.join(CODEZ, "asana2");
const TEMPLATE_ROOT = path.resolve(import.meta.dirname);
const CORE_OUT = path.join(TEMPLATE_ROOT, "..", "asana2");
const SEED_DIRS = [
    path.join(ASANA2, "asana", "web", "ui"),
    // path.join(ASANA2, "luna-ui", "src", "drag_drop"), // disabled: pulls in too many unresolved transitive deps
];

const PREFIX_MAP = [
    { prefix: "asana/", dir: path.join(ASANA2, "asana") },
    { prefix: "luna-ui/", dir: path.join(ASANA2, "luna-ui") },
    { prefix: "luna/", dir: path.join(ASANA2, "luna") },
    { prefix: "lunadb/", dir: path.join(ASANA2, "lunadb") },
    { prefix: "tools/", dir: path.join(ASANA2, "tools") },
    { prefix: "asana2/", dir: ASANA2 },
];

const EXCLUDED_DIRS = [
    "asana/web/ui/date",
    "asana/web/ui/typeahead3",
    "asana/web/ui/tokenizer",
    "asana/web/sol/right_click_menu",
    "asana/web/ui/dropdown/deprecated",
];

const EXCLUDED_ABS = EXCLUDED_DIRS.map((d) => path.join(ASANA2, d) + path.sep);

function isExcludedDir(absPath) {
    return EXCLUDED_ABS.some((prefix) => absPath.startsWith(prefix));
}

const NPM_PACKAGES = new Set([
    "react", "react-dom", "react-dom/test-utils",
    "ariakit", "ariakit/react",
    "immutable",
    "react-dnd", "react-dnd-html5-backend",
    "react-transition-group",
    "querystring",
    "sinon", "expect", "enzyme",
    "@testing-library/react", "@testing-library/user-event",
    "@cfaester/enzyme-adapter-react-18",
    "@rive-app/react-canvas",
    "@stripe/react-stripe-js",
    "@react-pdf/renderer",
]);

function isNpmPackage(specifier) {
    if (NPM_PACKAGES.has(specifier)) return true;
    for (const pkg of NPM_PACKAGES) {
        if (specifier.startsWith(pkg + "/")) return true;
    }
    if (specifier.startsWith("@") && !specifier.startsWith("@asana/")) return true;
    if (!specifier.includes("/")) return true;
    return false;
}

const SEED_EXCLUDE_PATTERNS = [
    /_test\.(tsx?|scss)$/,
    /_spec\.(tsx?)$/,
    /_examples\.(tsx?|scss)$/,
    /[/\\]examples[/\\]/,
    /[/\\]tests[/\\]/,
    /[/\\]testing[/\\]/,
    /[/\\]BUILD(\.bazel)?$/,
    /[/\\]AOR$/,
    /\.py$/,
    /[/\\]tsconfig\.json$/,
    /\.md$/,
    /\.precommit/,
];

function shouldExcludeFromSeed(relPath) {
    return SEED_EXCLUDE_PATTERNS.some((p) => p.test(relPath));
}

function isProductionFile(absPath) {
    const base = path.basename(absPath);
    if (/_test\.(tsx?|scss)$/.test(base)) return false;
    if (/_spec\.(tsx?)$/.test(base)) return false;
    if (/_examples\.(tsx?|scss)$/.test(base)) return false;
    if (/[/\\]examples[/\\]/.test(absPath)) return false;
    if (/[/\\]tests[/\\]/.test(absPath)) return false;
    if (/[/\\]test_mocks[/\\]/.test(absPath)) return false;
    if (/[/\\]test_helpers[/\\]/.test(absPath)) return false;
    if (/[/\\]test_data[/\\]/.test(absPath)) return false;
    if (/[/\\]testing[/\\]/.test(absPath)) return false;
    return true;
}

function resolveMonorepoImport(specifier) {
    for (const { prefix, dir } of PREFIX_MAP) {
        if (specifier.startsWith(prefix)) {
            const rest = specifier.slice(prefix.length);
            const base = path.join(dir, rest);
            const candidates = [
                base + ".ts",
                base + ".tsx",
                base + ".scss",
                path.join(base, "index.ts"),
                path.join(base, "index.tsx"),
            ];
            for (const c of candidates) {
                if (fs.existsSync(c)) return c;
            }
            return null;
        }
    }
    return null;
}

function resolveScssImport(specifier) {
    for (const { prefix, dir } of PREFIX_MAP) {
        if (specifier.startsWith(prefix)) {
            const rest = specifier.slice(prefix.length);
            const base = path.join(dir, rest);
            const candidates = [
                base + ".scss",
                path.join(path.dirname(base), "_" + path.basename(base) + ".scss"),
                path.join(base, "_index.scss"),
                path.join(base, "index.scss"),
            ];
            for (const c of candidates) {
                if (fs.existsSync(c)) return c;
            }
            return null;
        }
    }
    return null;
}

const TS_IMPORT_RE = /(?:import|export)\s+(?:(?:type\s+)?(?:\{[^}]*\}|[^;'"]*)\s+from\s+)?['"]([^'"]+)['"]/g;
const SCSS_USE_RE = /@(?:use|import|forward)\s+['"]([^'"]+)['"]/g;

function extractTsImports(content) {
    const imports = new Set();
    let m;
    TS_IMPORT_RE.lastIndex = 0;
    while ((m = TS_IMPORT_RE.exec(content)) !== null) {
        imports.add(m[1]);
    }
    return imports;
}

function extractScssImports(content) {
    const imports = new Set();
    let m;
    SCSS_USE_RE.lastIndex = 0;
    while ((m = SCSS_USE_RE.exec(content)) !== null) {
        imports.add(m[1]);
    }
    return imports;
}

function stripTsComments(content, filePath) {
    try {
        const sourceFile = ts.createSourceFile(
            filePath,
            content,
            ts.ScriptTarget.ESNext,
            true,
            filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
        );
        const printer = ts.createPrinter({ removeComments: true });
        return printer.printFile(sourceFile);
    } catch {
        if (VERBOSE) console.warn(`  ⚠ Could not strip comments from ${filePath}, copying as-is`);
        return content;
    }
}

function stripScssComments(content) {
    let result = "";
    let i = 0;
    while (i < content.length) {
        if (content[i] === "/" && content[i + 1] === "/") {
            while (i < content.length && content[i] !== "\n") i++;
        } else if (content[i] === "/" && content[i + 1] === "*") {
            i += 2;
            while (i < content.length && !(content[i] === "*" && content[i + 1] === "/")) i++;
            i += 2;
        } else if (content[i] === '"' || content[i] === "'") {
            const quote = content[i];
            result += content[i++];
            while (i < content.length && content[i] !== quote) {
                if (content[i] === "\\") { result += content[i++]; }
                result += content[i++];
            }
            if (i < content.length) result += content[i++];
        } else {
            result += content[i++];
        }
    }
    return result.replace(/\n{3,}/g, "\n\n");
}

function absToCorePath(absPath) {
    if (!absPath.startsWith(ASANA2 + path.sep)) return null;
    const rel = path.relative(ASANA2, absPath);
    return path.join(CORE_OUT, rel);
}

function collectSeedFiles() {
    const seeds = [];
    for (const seedDir of SEED_DIRS) {
        const entries = fs.readdirSync(seedDir, { recursive: true });
        for (const entry of entries) {
            const abs = path.join(seedDir, entry);
            if (!fs.statSync(abs).isFile()) continue;
            if (isExcludedDir(abs)) continue;
            const ext = path.extname(abs);
            if (ext !== ".ts" && ext !== ".tsx" && ext !== ".scss") continue;
            if (shouldExcludeFromSeed(entry)) continue;
            seeds.push(abs);
        }
    }
    return seeds;
}

function collectAllScssFiles() {
    const scssFiles = [];
    for (const seedDir of SEED_DIRS) {
        const entries = fs.readdirSync(seedDir, { recursive: true });
        for (const entry of entries) {
            const abs = path.join(seedDir, entry);
            if (!fs.statSync(abs).isFile()) continue;
            if (path.extname(abs) !== ".scss") continue;
            if (shouldExcludeFromSeed(entry)) continue;
            scssFiles.push(abs);
        }
    }
    return scssFiles;
}

function collectExamplesFiles() {
    const examplesFiles = [];
    for (const seedDir of SEED_DIRS) {
        const entries = fs.readdirSync(seedDir, { recursive: true });
        for (const entry of entries) {
            const abs = path.join(seedDir, entry);
            if (!fs.statSync(abs).isFile()) continue;
            if (isExcludedDir(abs)) continue;
            if (!/_examples\.tsx?$/.test(abs)) continue;
            examplesFiles.push(abs);
        }
    }
    return examplesFiles;
}

function traceAllDeps(seedFiles) {
    const visited = new Set();
    const parent = new Map();
    const queue = [...seedFiles];
    const unresolved = [];

    for (const s of seedFiles) parent.set(s, null);

    while (queue.length > 0) {
        const filePath = queue.shift();
        if (visited.has(filePath)) continue;
        visited.add(filePath);

        let content;
        try {
            content = fs.readFileSync(filePath, "utf8");
        } catch {
            if (VERBOSE) console.warn(`  ⚠ Could not read ${filePath}`);
            continue;
        }

        const ext = path.extname(filePath);
        let specifiers;
        if (ext === ".scss") {
            specifiers = extractScssImports(content);
        } else {
            specifiers = extractTsImports(content);
        }

        for (const spec of specifiers) {
            if (isNpmPackage(spec)) continue;

            let resolved;
            if (ext === ".scss") {
                resolved = resolveScssImport(spec) || resolveMonorepoImport(spec);
            } else {
                resolved = resolveMonorepoImport(spec) || resolveScssImport(spec);
            }

            if (!resolved) {
                unresolved.push({ from: filePath, specifier: spec });
                if (VERBOSE) console.warn(`  ⚠ Unresolved: "${spec}" from ${path.relative(ASANA2, filePath)}`);
                continue;
            }

            if (!visited.has(resolved) && isProductionFile(resolved)) {
                if (!parent.has(resolved)) parent.set(resolved, filePath);
                queue.push(resolved);
            }
        }
    }

    return { visited, unresolved, parent };
}

function printTrace(target, parent) {
    const matches = [...parent.keys()].filter((abs) =>
        path.relative(ASANA2, abs).startsWith(target)
    );
    if (matches.length === 0) {
        console.log(`\nNo files matched "${target}"`);
        return;
    }
    console.log(`\n🔎 Import chains for "${target}" (${matches.length} files):\n`);
    for (const m of matches.sort()) {
        const chain = [];
        let cur = m;
        while (cur) {
            chain.push(path.relative(ASANA2, cur));
            cur = parent.get(cur);
        }
        console.log("  " + chain.join("\n    → "));
        console.log();
    }
}

function copyFiles(files) {
    let tsCount = 0, tsxCount = 0, scssCount = 0;

    const sorted = [...files].sort((a, b) => {
        const relA = path.relative(ASANA2, a);
        const relB = path.relative(ASANA2, b);
        return relA.localeCompare(relB);
    });

    for (const absPath of sorted) {
        const destPath = absToCorePath(absPath);
        if (!destPath) continue;

        const ext = path.extname(absPath);
        const content = fs.readFileSync(absPath, "utf8");
        let processed;

        if (ext === ".scss") {
            processed = stripScssComments(content);
            scssCount++;
        } else {
            processed = stripTsComments(content, absPath);
            if (ext === ".tsx") tsxCount++;
            else tsCount++;
        }

        if (DRY_RUN) {
            console.log(`  ${path.relative(CORE_OUT, destPath)}`);
        } else {
            fs.mkdirSync(path.dirname(destPath), { recursive: true });
            fs.writeFileSync(destPath, processed);
        }
    }

    return { tsCount, tsxCount, scssCount };
}

const seedLabels = SEED_DIRS.map((d) => path.relative(ASANA2, d)).join(", ");
console.log(`🔍 Collecting seed files from ${seedLabels} ...`);
const seeds = collectSeedFiles();
console.log(`   Found ${seeds.length} seed files`);

console.log("🔗 Tracing transitive dependencies ...");
const { visited, unresolved, parent } = traceAllDeps(seeds);
console.log(`   Found ${visited.size} total files (${visited.size - seeds.length} transitive deps)`);

if (unresolved.length > 0) {
    console.log(`   ⚠ ${unresolved.length} unresolved imports (use --verbose to see details)`);
}

if (TRACE_TARGET) {
    printTrace(TRACE_TARGET, parent);
    process.exit(0);
}

console.log(`🎨 Collecting all SCSS files from ${seedLabels} ...`);
const allScss = collectAllScssFiles();
let newScss = 0;
for (const f of allScss) {
    if (!visited.has(f)) newScss++;
    visited.add(f);
}
console.log(`   Found ${allScss.length} SCSS files (${newScss} additional)`);

console.log(`📖 Collecting *_examples.tsx files from ${seedLabels} ...`);
const allExamples = collectExamplesFiles();
let newExamples = 0;
for (const f of allExamples) {
    if (!visited.has(f)) newExamples++;
    visited.add(f);
}
console.log(`   Found ${allExamples.length} examples files (${newExamples} additional)`);

if (TRACE_EXTERNAL) {
    const externalPrefix = "asana/web/ui/";
    const externals = [...parent.keys()].filter((abs) =>
        !path.relative(ASANA2, abs).startsWith(externalPrefix)
    );
    console.log(`\n🔎 Import chains for ${externals.length} files outside asana/web/ui/:\n`);
    for (const m of externals.sort()) {
        const chain = [];
        let cur = m;
        while (cur) {
            chain.push(path.relative(ASANA2, cur));
            cur = parent.get(cur);
        }
        console.log("  " + chain.join("\n    → "));
        console.log();
    }
    process.exit(0);
}

if (!DRY_RUN) {
    if (fs.existsSync(CORE_OUT)) {
        fs.rmSync(CORE_OUT, { recursive: true });
    }
    fs.mkdirSync(CORE_OUT, { recursive: true });
}

console.log(DRY_RUN ? "📋 Dry run — files that would be copied:" : "📁 Copying files ...");
const { tsCount, tsxCount, scssCount } = copyFiles(visited);

const total = tsCount + tsxCount + scssCount;
console.log(`\n✅ ${DRY_RUN ? "Would copy" : "Copied"} ${total} files to src/core/`);
console.log(`   .ts: ${tsCount}  |  .tsx: ${tsxCount}  |  .scss: ${scssCount}`);
