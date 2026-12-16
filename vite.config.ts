import { defineConfig, loadEnv, type Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";
import viteReact from "@vitejs/plugin-react";

// Lets nitro's shared-library chunk groups respect entry points, which keeps the
// server bundle split predictable.
function nitroEntriesAwareChunks(): Plugin {
  return {
    name: "nitro-entries-aware-chunks",
    applyToEnvironment: (environment) => environment.name === "nitro",
    outputOptions(output) {
      const splitting = (output as { codeSplitting?: unknown }).codeSplitting;
      if (typeof splitting !== "object" || splitting === null) return;
      const { groups } = splitting as { groups?: { entriesAware?: boolean }[] };
      for (const group of groups ?? []) group.entriesAware ??= true;
    },
  };
}

export default defineConfig(({ command, mode }) => {
  const isDevBuild = command === "build" && mode === "development";

  // Expose VITE_* variables to the client as import.meta.env.* constants.
  const envDefine = Object.fromEntries(
    Object.entries(loadEnv(mode, process.cwd(), "VITE_")).map(([key, value]) => [
      `import.meta.env.${key}`,
      JSON.stringify(value),
    ]),
  );

  return {
    define: envDefine,
    ...(isDevBuild
      ? {
          environments: {
            client: { define: { "process.env.NODE_ENV": JSON.stringify("development") } },
          },
          esbuild: { keepNames: true },
        }
      : {}),
    css: { transformer: "lightningcss" },
    resolve: {
      alias: { "@": `${process.cwd()}/src` },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
        "@tanstack/react-query",
        "@tanstack/query-core",
      ],
    },
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-dom/client",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
      ignoreOutdatedRequests: true,
    },
    server: {
      host: "::",
      port: 8080,
      allowedHosts: [".manus.computer"],
      watch: { awaitWriteFinish: { stabilityThreshold: 1000, pollInterval: 100 } },
    },
    plugins: [
      tailwindcss(),
      tsConfigPaths({ projects: ["./tsconfig.json"] }),
      tanstackStart({
        importProtection: {
          behavior: "error",
          client: { files: ["**/server/**"], specifiers: ["server-only"] },
        },
        // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
        // nitro/vite builds from this.
        server: { entry: "server" },
      }),
      // Production builds target a Cloudflare worker unless the host sets its own preset
      // (NITRO_PRESET, Vercel, Netlify and so on are auto-detected and take priority).
      ...(command === "build"
        ? [nitro({ defaultPreset: "cloudflare-module" }), nitroEntriesAwareChunks()]
        : []),
      viteReact(),
    ],
  };
});
