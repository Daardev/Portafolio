import fs from "node:fs";
import {
  siAstro,
  siCloudflare,
  siCloudinary,
  siGit,
  siGithub,
  siHandlebarsdotjs,
  siJavascript,
  siNodedotjs,
  siShadcnui,
  siTailwindcss,
  siThreedotjs,
  siVite,
  siVercel,
  siWordpress,
} from "simple-icons";

const icons = [
  ["threejs-icon", siThreedotjs],
  ["shadcn-icon", siShadcnui],
  ["tailwind-icon", siTailwindcss],
  ["vite-icon", siVite],
  ["handlebars-icon", siHandlebarsdotjs],
  ["nodejs-icon", siNodedotjs],
  ["javascript-icon", siJavascript],
  ["astro-icon", siAstro],
  ["vercel-icon", siVercel],
  ["cloudflare-icon", siCloudflare],
  ["wordpress-icon", siWordpress],
  ["git-icon", siGit],
  ["github-icon", siGithub],
  ["cloudinary-icon", siCloudinary],
];

const content = [
  '<svg xmlns="http://www.w3.org/2000/svg">',
  ...icons.flatMap(([id, icon]) => [
    `  <symbol id="${id}" viewBox="0 0 24 24">`,
    `    <path fill="currentColor" d="${icon.path}"/>`,
    "  </symbol>",
  ]),
  "</svg>",
  "",
].join("\n");

fs.writeFileSync("public/icons.svg", content, "utf8");
fs.writeFileSync("public/stack-icons.svg", content, "utf8");
