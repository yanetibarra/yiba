import fs from "fs";
import path from "path";

const coreOnly = process.argv.includes("--core-only");
const coreDir = path.join(process.cwd(), "asana2");

const allScanDirs = [
    { dir: path.join(coreDir, "asana", "web", "ui"),  importPrefix: "asana/web/ui/" },
    { dir: path.join(coreDir, "asana", "web"),         importPrefix: "asana/web/",    exclude: path.join(coreDir, "asana", "web", "ui") },
    { dir: path.join(coreDir, "luna-ui", "src"),        importPrefix: "luna-ui/src/" },
];

const coreScanDirs = [
    { dir: path.join(coreDir, "asana", "web", "ui"),  importPrefix: "asana/web/ui/" },
];

const scanDirs = coreOnly ? coreScanDirs : allScanDirs;

if (coreOnly) {
    console.log("ℹ️  --core-only: scanning asana/web/ui/ only");
}

const usedAliases = new Set();
const lines = [];

// Files that are standalone stylesheets (contain top-level `body {` rules) rather than
// component partials. These are compiled separately by the build system and shouldn't
// be bundled here — doing so would emit unwanted global CSS and can cause @use errors.
function isStandaloneStylesheet(filePath) {
    try {
        const content = fs.readFileSync(filePath, "utf8");
        return /^body\s*\{/m.test(content);
    } catch {
        return false;
    }
}

for (const { dir, importPrefix, exclude } of scanDirs) {
    const files = fs.readdirSync(dir, { recursive: true });
    for (const f of files) {
        if (!f.endsWith(".scss")) continue;
        const abs = path.join(dir, f);
        if (exclude && abs.startsWith(exclude + path.sep)) continue;
        if (isStandaloneStylesheet(abs)) continue;
        const stripped = f.replace(/\.scss$/, "").replace(/(^|[/\\])_/g, "$1");
        const usePath = importPrefix + stripped.replace(/\\/g, "/");
        const filename = path.basename(stripped);
        let alias = filename
            .split("_")
            .map(s => s.charAt(0).toUpperCase() + s.slice(1))
            .join("");
        let candidate = alias;
        let i = 2;
        while (usedAliases.has(candidate)) {
            candidate = alias + i++;
        }
        usedAliases.add(candidate);
        lines.push(`@use "${usePath}" as ${candidate};`);
    }
}

lines.sort();

const output = "// stylelint-disable asana_scss/unused-at-use-rule\n\n" + lines.join("\n") + "\n";

const outPath = path.join(process.cwd(), "generated/all_ui_scss_uses.scss");
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, output);
const mode = coreOnly ? "core-only" : "full";
console.log(`✅ Wrote ${lines.length} @use statements to generated/all_ui_scss_uses.scss (${mode})`);

const scssstubPath = path.join(process.cwd(), "generated/experiments_scss_stub.scss");
fs.writeFileSync(
    scssstubPath,
    "// Stub for asana/web/ui/scss/experiments/experiments\n" +
    "// Override solCssVariableTokens to true so CSS variable tokens are used in the prototype\n" +
    "$solCssVariableTokens: true;\n"
);
console.log("Wrote generated/experiments_scss_stub.scss");

