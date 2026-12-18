// Google Play links to /aegis/privacy.html, so serve a copy of the privacy page there.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("dist/client/aegis", { recursive: true });
copyFileSync(
  "dist/client/privacy/index.html",
  "dist/client/aegis/privacy.html",
);
