import type { ParentProps } from "solid-js";
import { HydrationScript } from "@solidjs/web";

import "@fontsource/instrument-serif";
import "@fontsource-variable/atkinson-hyperlegible-next";
import "@fontsource/iosevka";
import "@fontsource/long-cang";

// The document shell (the index.html replacement), picked up by the
// src/Document.* convention; it must render the full <html> and ships no
// client JS. <HydrationScript /> is stripped from the prerendered shell in
// client mode and activates under `ssr: true`. Delete this file to fall
// back to the plugin's built-in shell.
export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <title>fanhozhai</title>
        <HydrationScript />
      </head>
      <body class="flex flex-col items-center">{props.children}</body>
    </html>
  );
}
