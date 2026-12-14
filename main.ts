import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Sicilian Rose, Two Ways — inspired-by Coco Mademoiselle (10 ml)
Original inspired-by blend, not Chanel's formula. Need: 10 ml spray bottle, 0.01 g scale, glass, perfumer's alcohol.
Concentrate 1.50 g (15%): top Sicilian orange 0.30 g, bergamot FCF 0.24 g; heart May rose 0.27 g, jasmine 0.18 g, lychee 0.12 g; base patchouli 0.15 g, vetiver 0.06 g, vanilla 0.09 g, white musk 0.09 g.
1. Weigh base, heart, then citrus; swirl 30 s. 2. Add 8.50 g alcohol, swirl clear, funnel into bottle. 3. Rest 48 h dark, shake daily; rounder after 7 days. 4. Patch-test inside elbow 24 h; stop if itchy/red. Keep from flame/eyes.
Twist: 2 ml booster (0.10 g patchouli + 0.10 g vanilla + 1.80 g alcohol). Bright citrus-rose by day; one booster spray at night turns it warmer, deeper.
`;

function outDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const file = join(outDir(), "entry.txt");
writeFileSync(file, text, { encoding: "utf8", mode: 0o644 });
chmodSync(file, 0o644);
process.stdout.write(text);
