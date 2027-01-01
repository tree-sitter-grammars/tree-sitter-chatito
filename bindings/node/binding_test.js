const assert = require("node:assert");
const { test } = require("node:test");

const Parser = require("tree-sitter");

test("can load chatito grammar", () => {
  const parser = new Parser();
  assert.doesNotThrow(() => parser.setLanguage(require(".").chatito));
});

test("can load chatl grammar", () => {
  const parser = new Parser();
  assert.doesNotThrow(() => parser.setLanguage(require(".").chatl));
});

test("can parse a Chatette template", () => {
  const parser = new Parser();
  parser.setLanguage(require(".").chatette);
  const tree = parser.parse("%[book](2)\r\n  [fly|go] @[city#short?]");
  assert.strictEqual(tree.rootNode.hasError, false);
  assert.strictEqual(tree.rootNode.descendantsOfType("choice").length, 1);
});
