/// <reference types="vite/client" />

/** Content totals, counted from the data files at build time (contentCounts) */
declare const __PROJECT_COUNT__: number
declare const __ARTICLE_COUNT__: number

declare module "*.svg" {
  import React from "react";
  const SVG: React.VFC<React.SVGProps<SVGSVGElement>>;
  export default SVG;
}

declare module "*.svg?react" {
  import React from "react";
  const SVG: React.VFC<React.SVGProps<SVGSVGElement>>;
  export default SVG;
}