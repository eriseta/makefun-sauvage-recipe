// Sauvage-style DIY perfume recipe entry for make.fun
// Writes the recipe text to /output/entry.txt (plain text, UTF-8)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const outputPath = "/output/entry.txt";

const text = `SAUVAGE-STYLE DIY EAU DE PARFUM - 10 ml concentrate for 50 ml finished perfume
Concentrate (drops): Calabrian bergamot oil 60, lavender oil 30, Sichuan pepper oil 12, star anise oil 6, ambroxan 10% in DPG 40, vanillin 10% in DPG 20. Architecture: sparkling citrus top; spicy lavender-anise heart; deep ambroxan-vanilla base, following Sauvage's public notes.
Method: blend base first (ambroxan, vanillin), then heart (lavender, pepper, anise), bergamot last so the top stays bright. Cap and macerate 14 days in a dark place, shaking daily. Dilute the 10 ml concentrate with 40 ml perfumer's alcohol (96% ethanol) = 20% eau de parfum; rest 7 more days. Label the bottle with the date and formula name for easy reference.
Safety: patch test on the inner elbow and wait 24 hours; stop if redness appears. Ethanol is highly flammable - no flames or smoking, mix in a ventilated room, keep away from children. Store the bottle capped, cool and dark; use within 12 months.
`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, text, "utf8");
console.log(text);
