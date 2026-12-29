import { defineConfig } from "vite-plus";

const config: ReturnType<typeof defineConfig> = defineConfig({
  pack: {
    entry: {
      index: `src/main/index.ts`,
      test: `src/test/index.ts`,
    },
    sourcemap: true,
    dts: {
      generator: "tsgo",
    },
    exports: true,
    deps: {
      // tsdown <0.23 compatibility: resolve external dependency subpaths.
      // Remove to preserve subpath imports as written (the new default).
      // https://tsdown.dev/options/dependencies#deps-resolvedepsubpath
      resolveDepSubpath: true,
      onlyBundle: [],
    },
  },
  lint: {
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
  run: {
    tasks: {
      "test:task": {
        command: `vp test`,
        cache: {
          input: [
            { auto: true },
            { pattern: `!.colima/**`, base: `workspace` },
            { pattern: `!.docker/**`, base: `workspace` },
          ],
        },
      },
    },
  },
});

export default config;
