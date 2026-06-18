import fs from "node:fs";
import path from "node:path";

const root = path.resolve(".");
const projects = JSON.parse(fs.readFileSync(path.join(root, "src/data/generated-projects.json"), "utf8"));
const missing = [];
const seen = new Set();
const duplicates = [];

for (const project of projects) {
  if (seen.has(project.id)) duplicates.push(project.id);
  seen.add(project.id);
  if (!project.cover) missing.push(`missing-cover:${project.id}`);
  for (const image of project.images) {
    const file = path.join(root, "public", image.src.replace(/^\//, ""));
    if (!fs.existsSync(file) || fs.statSync(file).size === 0) missing.push(image.src);
  }
}

console.log(JSON.stringify({
  projects: projects.length,
  images: projects.reduce((sum, project) => sum + project.images.length, 0),
  analysisWithMargins: projects.flatMap((project) => project.images).filter((image) => image.hasMargin).length,
  renderingsFullBleed: projects.flatMap((project) => project.images).filter((image) => !image.hasMargin).length,
  missing,
  duplicates,
}, null, 2));

if (missing.length || duplicates.length) process.exitCode = 1;
