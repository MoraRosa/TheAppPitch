import { INITIAL, LETTERS } from "./glyphs.js";

const FRAME = Object.freeze({ top: -8, height: 164 });

export function layoutWordmark(name) {
  const [initial, ...rest] = (name || "").toLowerCase();
  if (initial !== "k") return null;

  let x = INITIAL.advance;
  const letters = [];
  for (const letter of rest) {
    const glyph = Object.hasOwn(LETTERS, letter) ? LETTERS[letter] : null;
    if (!glyph) return null;
    letters.push({ x, path: glyph.path });
    x += glyph.advance;
  }
  if (letters.length === 0) return null;

  return { letters, viewBox: `0 ${FRAME.top} ${x} ${FRAME.height}` };
}

export function hasWordmark(name) {
  return layoutWordmark(name) !== null;
}
