import { readFile, writeFile } from "node:fs/promises";
import { build, filesUnder, publish, origin, checkClientReferences, ensureLegacy } from "./static-assets.mjs";

const prefix = build("blog", "npm", ["run", "build"]);
if (prefix) {
  // The Astro Vercel adapter emitted the actual public deployment files.
  // Never enumerate the functions directory or source tree.
  const files = await filesUnder(".vercel/output/static");
  await checkClientReferences(files, origin + "/" + prefix);
  const legacy = JSON.parse(await readFile("legacy-static.json", "utf8"));
  await ensureLegacy("blog", legacy);
  await publish(prefix, files);
  const configFile = ".vercel/output/config.json";
  const config = JSON.parse(await readFile(configFile, "utf8"));
  const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Stable same-origin URLs, without immutable caching at those URLs.
  config.routes.unshift(...files.filter(({path}) => !path.startsWith("_astro/")).map(({path}) => ({
    src: "^/" + escape(path) + "$",
    dest: origin + "/" + prefix + "/" + path,
    methods: ["GET", "HEAD"],
    headers: { "cache-control": "public, max-age=0, must-revalidate", "cdn-cache-control": "no-store", "vercel-cdn-cache-control": "no-store" },
  })));
  const filesystem = config.routes.findIndex(route => route.handle === "filesystem");
  if (filesystem < 0) throw Error("Astro output is missing its filesystem route");
  config.routes.splice(filesystem + 1, 0, ...legacy.files.map(({path}) => ({
    src: "^/" + escape(path) + "$",
    dest: origin + "/releases/blog/legacy-" + legacy.deployment + "/" + path,
    methods: ["GET", "HEAD"],
  })));
  await writeFile(configFile, JSON.stringify(config, null, 2) + "\n");
}
