import { defineBuildConfig } from "unbuild";

export default defineBuildConfig({
  rollup: {
    emitCJS: true,
    esbuild: {
      treeShaking: true,
      jsx: "automatic",
      jsxImportSource: "react",
    },
  },
  declaration: true,
  outDir: "dist",
  clean: true,
  failOnWarn: false,
  externals: [
    "react",
    "react/jsx-runtime",
    "react-dom",
    "@radix-ui/react-checkbox",
    "@radix-ui/react-dialog",
    "@radix-ui/react-dropdown-menu",
    "@radix-ui/react-label",
    "@radix-ui/react-separator",
    "@radix-ui/react-slot",
    "class-variance-authority",
    "clsx",
    "lucide-react",
    "sonner",
    "tailwind-merge",
    "tw-animate-css",
    "vaul",
  ],
  entries: [
    "./src/index.ts",
    "./src/components/index.ts",
    "./src/composites/index.ts",
    "./src/hooks/index.ts",
    "./src/icons/index.ts",
    "./src/lib/index.ts",
  ],
});
