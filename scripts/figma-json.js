require("dotenv").config();
const fs = require("fs");
const path = require("path");

async function main() {
  const fetch = (await import("node-fetch")).default;

  const token = process.env.FIGMA_ACCESS_TOKEN;
  const figmaUrl = process.env.FIGMA_FILE_URL;
  const figmaKey = process.env.FIGMA_FILE_KEY;
  const outputFile = process.env.FIGMA_OUTPUT_FILE || "output/figma-design.json";

  if (!token) {
    throw new Error("FIGMA_ACCESS_TOKEN is missing in .env");
  }

  const fileKey = figmaKey || extractFileKey(figmaUrl);

  if (!fileKey) {
    throw new Error("FIGMA_FILE_URL or FIGMA_FILE_KEY is missing/invalid");
  }

  const apiUrl = `https://api.figma.com/v1/files/${fileKey}`;

  console.log("Fetching Figma JSON...");
  console.log("File Key:", fileKey);

  const response = await fetch(apiUrl, {
    headers: {
      "X-Figma-Token": token,
    },
  });

  const text = await response.text();

  if (!response.ok) {
    console.log("Figma API Response:");
    console.log(text);
    throw new Error(`Figma API failed with status ${response.status}`);
  }

  const json = JSON.parse(text);

  const fullOutputPath = path.resolve(outputFile);
  const outputDir = path.dirname(fullOutputPath);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(fullOutputPath, JSON.stringify(json, null, 2));

  console.log("Success!");
  console.log("JSON saved at:", fullOutputPath);
}

function extractFileKey(url) {
  if (!url) return null;

  const match = url.match(/figma\.com\/(?:file|design)\/([a-zA-Z0-9]+)/);

  if (!match) return null;

  return match[1];
}

main().catch((error) => {
  console.error("Error:", error.message);
  process.exit(1);
});