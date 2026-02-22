#!/usr/bin/env node

/**
 * Generate all required iOS app icon sizes from a 1024x1024 source image.
 * Usage: node scripts/generate-icons.js [source-path]
 * Default source: public/icon-1024.png
 */

const sharp = require("sharp");
const path = require("path");
const fs = require("fs");

const sizes = [
  // App Store (required)
  { size: 1024, name: "AppIcon-1024.png" },
  // iOS asset catalog
  { size: 180, name: "AppIcon-180.png" },
  { size: 167, name: "AppIcon-167.png" },
  { size: 152, name: "AppIcon-152.png" },
  { size: 120, name: "AppIcon-120.png" },
  { size: 87, name: "AppIcon-87.png" },
  { size: 80, name: "AppIcon-80.png" },
  { size: 76, name: "AppIcon-76.png" },
  { size: 60, name: "AppIcon-60.png" },
  { size: 58, name: "AppIcon-58.png" },
  { size: 40, name: "AppIcon-40.png" },
  { size: 29, name: "AppIcon-29.png" },
  { size: 20, name: "AppIcon-20.png" },
];

async function main() {
  const sourcePath = process.argv[2] || path.join(__dirname, "..", "public", "icon-1024.png");
  const outDir = path.join(__dirname, "..", "ios-icons");

  if (!fs.existsSync(sourcePath)) {
    console.error(`Source image not found: ${sourcePath}`);
    console.error("Provide a 1024x1024 PNG as: node scripts/generate-icons.js <path>");
    process.exit(1);
  }

  fs.mkdirSync(outDir, { recursive: true });

  for (const { size, name } of sizes) {
    const outPath = path.join(outDir, name);
    await sharp(sourcePath)
      .resize(size, size, { fit: "cover" })
      .png()
      .toFile(outPath);
    console.log(`  ${name} (${size}x${size})`);
  }

  console.log(`\nGenerated ${sizes.length} icons in ${outDir}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
