/**
 * Available flags:
 * --watch - watch for changes and rebuild
 * --sourcemap - include sourcemaps
 * --env - set the environment to one of (dev, prod, test)
 * @example node esbuild.mjs --watch --sourcemap --env=dev
 */

import autoprefixer from "autoprefixer";
import * as esbuild from "esbuild";
import postCssPlugin from "esbuild-style-plugin";
import { existsSync } from "fs";
import { rm } from "fs/promises";
import path from "path";
import tailwindcss from "tailwindcss";
import parseArgs from "./parse-args.mjs";

const buildDir = path.join(process.cwd(), "build");

// Clear before build
if (existsSync(buildDir)) {
  await rm(buildDir, { force: true, recursive: true });
}

const args = parseArgs();

/** @type {import("esbuild").BuildOptions} */
const options = {
  entryPoints: {
    sidepanel: path.join(process.cwd(), "webviews", "pages", "SidebarApp.tsx"),
  },
  alias: {
    "@": path.join(process.cwd(), "webviews"),
  },
  tsconfig: path.join(process.cwd(), "webview.tsconfig.json"),
  metafile: true,
  logLevel: "info",
  bundle: true,
  outdir: buildDir,
  minify: true,
  jsx: "automatic",
  sourcemap: args.sourcemap,
  plugins: [
    postCssPlugin({
      postcss: {
        plugins: [tailwindcss, autoprefixer],
      },
    }),
  ],
  define: {
    "process.env.DEV": String(args.env === "dev"),
    "process.env.PROD": String(args.env === "prod"),
    "process.env.TEST": String(args.env === "test"),
    "process.env.ENV": String(`"${args.env}"`),
  },
};

async function watch() {
  const context = await esbuild.context(options);
  await context.watch({});
}

async function build() {
  await esbuild.build(options);
}

if (args.watch) await watch();
else await build();
