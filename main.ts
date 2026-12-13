import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry for the make.fun bounty "Baccarat Rouge 540: Write the Home Recipe".
// The recipe text is the entry; this program simply materialises it as
// entry.txt in the output directory the harness provides.
const ENTRY_TEXT =
  "Baccarat Rouge 540 at home (an homage, not the original). You need: 10ml perfumer's alcohol, 0.6ml hedione, 0.35ml ethyl maltol crystals dissolved warm, 0.25ml ambroxan, 0.2ml Iso E Super, 0.15ml saffron tincture, 0.1ml jasmine absolute diluted to 10%, 0.08ml cedarwood Virginia, 0.05ml fir balsam absolute. Warm the alcohol in a water bath, dissolve the ethyl maltol first - that burnt-sugar sweetness is the signature - then add hedione and Iso E Super for the airy radiance, ambroxan for the mineral amber glow, saffron for the leathery sparkle, jasmine for the floral heart, cedar and fir last for the woody base. Rest two weeks in the dark, shaking daily. What you get: saffron and jasmine over spun sugar and warm amber wood - close enough to recognise across a room, honest enough to call your own.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, ENTRY_TEXT + "\n", "utf8");
}

main();
