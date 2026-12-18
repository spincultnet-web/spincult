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
  valid,
} from "../app/model.ts";
import { tools } from "../app/catalog.ts";
test("every slice lands at noon, including repeated spins and changes of size", () => {
  let start = 0;
  for (let n = 2; n <= 100; n++)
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
    encode({ ...s, entries: entries(Array(101).fill("a")) }),
  ])
    assert.equal(decode(hash), null);
});
test("catalog and single zero", () => {
  assert.equal(new Set(tools.map((t) => t.slug)).size, 18);
  const money = tools.find(t => t.slug === "money-wheel").items.map(Number);
  assert.equal(new Set(money).size, 24);
  assert.equal(money.length, 24);
  assert.equal(Math.min(...money), 1);
  assert.equal(Math.max(...money), 10000000);
  assert.equal(money.filter(v => v >= 1000000).length, 4);
  const numbers = tools
    .find((t) => t.slug === "roulette-wheel")
    .items.map(Number);
  assert.deepEqual(
    numbers.sort((a, b) => a - b),
    Array.from({ length: 37 }, (_, i) => i),
  );
  assert.equal(tools.find((t) => t.slug === "magic-8-ball").items.length, 14);
});
test("custom wheels with 2–100 entries round-trip through storage and links", () => {
  for (const n of [1, 2, 24, 25, 99, 100, 101]) {
    const data = {
      title: "Žluťoučký kůň",
      entries: entries(Array.from({ length: n }, (_, i) => "Hráč " + (i + 1))),
    };
    const accepted = n >= 2 && n <= 100;
    assert.equal(valid(JSON.parse(JSON.stringify(data))), accepted);
    assert.deepEqual(decode(encode(data)), accepted ? data : null);
  }
  for (const label of ["🍀".repeat(24), "漢".repeat(48), "\u0001".repeat(48)]) {
    const data = { title: label, entries: entries(Array(100).fill(label)) };
    assert.deepEqual(decode(encode(data)), data);
  }
  assert.equal(decode("#v1=" + "a".repeat(50000)), null);
});
