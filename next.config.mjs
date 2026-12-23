// Fully static site: `pnpm build` writes plain HTML/CSS/JS to out/.
// No server, database, API routes, or environment variables.
export default {
  output: "export",
  poweredByHeader: false,
  images: { unoptimized: true },
};
