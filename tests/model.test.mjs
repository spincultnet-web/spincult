import test from "node:test";
import assert from "node:assert/strict";
import {
  landing,
  underPointer,
  entries,
  encode,
  decode,
  shuffle,
  parseInput,
} from "../app/model.ts";
import { tools } from "../app/catalog.ts";
test("every slice lands at noon, including repeated spins and changes of size", () => {
  let start = 0;
  for (let n = 2; n <= 37; n++)
    for (let i = 0; i < n; i++) {
      const end = landing(start, n, i);
      assert.equal(underPointer(end, n), i);
      assert.ok(end - start >= 1800);
      const delta = (end + ((i + 0.5) * 360) / n) % 360;
      assert.ok(Math.min(delta, 360 - delta) < 1e-8);
      start = end % 360;
    }
});
test("links preserve unicode, order and colors and reject invalid data", () => {
  const s = {
    title: "Čaj 🍵",
    entries: shuffle(entries(parseInput("One\tTwo\n\nTři"))),
  };
  assert.deepEqual(decode(encode(s)), s);
  for (const hash of [
    "",
    "#v1=@",
    encode({ ...s, entries: [] }),
    encode({ ...s, entries: entries(Array(25).fill("a")) }),
  ])
    assert.equal(decode(hash), null);
});
test("catalog and single zero", () => {
  assert.equal(new Set(tools.map((t) => t.slug)).size, 12);
  const numbers = tools
    .find((t) => t.slug === "roulette-wheel")
    .items.map(Number);
  assert.deepEqual(
    numbers.sort((a, b) => a - b),
    Array.from({ length: 37 }, (_, i) => i),
  );
  assert.equal(tools.find((t) => t.slug === "magic-8-ball").items.length, 14);
});
