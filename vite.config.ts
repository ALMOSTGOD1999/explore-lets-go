import { defineConfig, loadEnv, type PluginOption } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { nitro } from "nitro/vite";

// Direct plugin composition:
//   tanstackStart + viteReact + tailwindcss + tsConfigPaths + nitro (build-only,
//   cloudflare-module default target; VERCEL=1 -> vercel), VITE_* env injection, @ path alias, dedupe.
// Never set ssr.external or resolve.external: the Worker has no runtime module
// resolution, so the build fails. Never add compression (compressPublicAssets,
// vite-plugin-compression): hosting already compresses at the edge.
export default defineConfig(({ command, mode }) => {
  const envDefine: Record<string, string> = {};
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), "VITE_"))) {
    envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
  }

  const plugins: PluginOption[] = [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      server: { entry: "server" },
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
    }),
  ];
  if (command === "build") {
    // Vercel sets VERCEL=1 and consumes .vercel/output (Build Output API); other targets keep Cloudflare.
    plugins.push(nitro({ defaultPreset: process.env.VERCEL ? "vercel" : "cloudflare-module" }));
  }
  plugins.push(viteReact());

  return {
    define: envDefine,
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
    plugins,
  };
});
