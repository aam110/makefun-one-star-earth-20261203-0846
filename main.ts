import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-star review of Earth, filed by a disappointed alien tourist.
// Angle: the hotel Wi-Fi password — an absent angle in the live field
// (no Wi-Fi entry among the 44 submission titles at build time).
const ENTRY =
  "Three nights in room 7, and the Wi-Fi password was 26 characters, changed daily, and printed in six-point type. One star, would not rebook — I never got online.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
