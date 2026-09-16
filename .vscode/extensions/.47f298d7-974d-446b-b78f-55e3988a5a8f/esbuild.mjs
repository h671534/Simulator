import autoprefixer from "autoprefixer";
import * as esbuild from "esbuild";
import postCssPlugin from "esbuild-style-plugin";
import { existsSync } from "fs";
import { rm } from "fs/promises";
import path from "path";
import tailwindcss from "tailwindcss";

const buildDir = path.join(process.cwd(), "build");

// Clear before build
if (existsSync(buildDir)) {
  await rm(buildDir, { force: true, recursive: true });
}

/** @type {import("esbuild").BuildOptions} */
const options = {
  entryPoints: {
    SidebarApp: path.join(process.cwd(), "webviews", "pages", "SidebarApp.tsx"),
  },
  metafile: true,
  logLevel: "info",
  bundle: true,
  outdir: buildDir,
  minify: true,
  jsx: "automatic",
  plugins: [
    postCssPlugin({
      postcss: {
        plugins: [tailwindcss, autoprefixer],
      },
    }),
  ],
};

const args = process.argv.slice(2);

const shouldWatch = args.find((arg) => arg === "--watch");

async function watch() {
  const context = await esbuild.context(options);
  await context.watch({});
}

async function build() {
  await esbuild.build(options);
}

if (shouldWatch) await watch();
else await build();
