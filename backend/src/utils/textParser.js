export default function parseText(text) {
  const lines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const words = text
    .split(/\s+/)
    .map((w) => w.trim())
    .filter(Boolean);

  const combined = [...new Set([...lines, ...words])];

  return { lines, words, combined };
}
