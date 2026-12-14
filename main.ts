const fs = require("node:fs");
const path = require("node:path");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), "Sorry I'm late; my toddler put my keys in the fridge to keep them safe.", "utf8");
