import assert from "node:assert/strict";
import test from "node:test";
import { ENTRY } from "./main.ts";

test("entry is a single line of at most 180 characters", () => {
  assert.ok(ENTRY.length <= 180, `entry is ${ENTRY.length} characters`);
  assert.ok(!ENTRY.includes("\n"), "entry must be a single line");
});

test("entry mentions protein grams", () => {
  assert.match(ENTRY, /\d+g protein/);
});
