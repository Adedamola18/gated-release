import { test } from "node:test";
import assert from "node:assert/strict";
import { pageSlice } from "../site/paginate.js";

const items = Array.from({ length: 47 }, (_, i) => i + 1);

test("page 1 starts at the first item", () => {
  assert.deepEqual(pageSlice(items, 1, 10), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});
test("last page holds the remainder", () => {
  assert.deepEqual(pageSlice(items, 5, 10), [41, 42, 43, 44, 45, 46, 47]);
});
