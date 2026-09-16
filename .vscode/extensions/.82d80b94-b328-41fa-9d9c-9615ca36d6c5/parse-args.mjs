const defaultFlags = {
  watch: false,
  sourcemap: false,
  env: "prod",
};

/**
 * Parses the command line arguments and returns an object with the flags.
 * @returns {Object} An object with the flags.
 * @example
 * node esbuild.mjs --watch --sourcemap --env=dev
 */

function parseArgs() {
  const args = process.argv.slice(2);
  const flags = args.reduce((acc, arg) => {
    const [key, value] = arg.split("=");
    acc[key.slice(2)] = value ?? true;
    return acc;
  }, {});

  return {
    ...defaultFlags,
    ...flags,
  };
}

export default parseArgs;
