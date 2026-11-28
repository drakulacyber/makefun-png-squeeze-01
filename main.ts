// main.ts — entry point for the make.fun PNG squeeze bounty (Node 22, type
// stripping: plain JavaScript syntax only, no TypeScript-only features).
// Reads /input/<id>/image.png for every instance, writes the squeezed PNG to
// /output/<id>/image.png. Deterministic: no clock, no randomness.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodePng, encodePng } from './solve.js';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
for (const id of readdirSync(I).sort()) {
  const image = decodePng(new Uint8Array(readFileSync(join(I, id, 'image.png'))));
  const out = encodePng(image.rgba, image.width, image.height);
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'image.png'), out);
}
