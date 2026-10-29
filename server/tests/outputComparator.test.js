const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const {
  normalizeLineEndings,
  normalizeTrimmed,
  compareOutput,
} = require("../services/executor/outputComparator");

describe("Output Comparator", () => {
  describe("Line Ending Normalization", () => {
    it("converts CRLF to LF", () => {
      assert.equal(normalizeLineEndings("hello\r\nworld\r\n"), "hello\nworld\n");
    });

    it("converts CR to LF", () => {
      assert.equal(normalizeLineEndings("hello\rworld"), "hello\nworld");
    });
  });

  describe("Trimmed Comparator (default)", () => {
    it("passes when strings are identical", () => {
      const res = compareOutput("42\n", "42\n", "trimmed");
      assert.equal(res.passed, true);
    });

    it("passes when trailing whitespace on lines differs", () => {
      const res = compareOutput("42   \n", "42\n", "trimmed");
      assert.equal(res.passed, true);
    });

    it("passes when trailing newlines differ", () => {
      const res = compareOutput("42\n\n\n", "42", "trimmed");
      assert.equal(res.passed, true);
    });

    it("fails when contents differ", () => {
      const res = compareOutput("42", "43", "trimmed");
      assert.equal(res.passed, false);
      assert.ok(res.reason);
    });
  });

  describe("Exact Comparator", () => {
    it("passes on exact match after CRLF normalization", () => {
      const res = compareOutput("hello\r\nworld", "hello\nworld", "exact");
      assert.equal(res.passed, true);
    });

    it("fails when there are extra trailing spaces", () => {
      const res = compareOutput("hello ", "hello", "exact");
      assert.equal(res.passed, false);
    });

    it("fails when there is an extra newline", () => {
      const res = compareOutput("hello\n", "hello", "exact");
      assert.equal(res.passed, false);
    });
  });

  describe("Float Tolerance Comparator", () => {
    it("passes when numbers are within default epsilon (1e-5)", () => {
      const res = compareOutput("3.14159265", "3.14159200", "float-tolerance");
      assert.equal(res.passed, true);
    });

    it("fails when numbers differ by more than epsilon", () => {
      const res = compareOutput("3.14", "3.15", "float-tolerance");
      assert.equal(res.passed, false);
    });

    it("handles multiple floating point numbers separated by whitespace", () => {
      const res = compareOutput("1.000001 2.000001 3.0", "1.000000 2.000000 3.0", "float-tolerance");
      assert.equal(res.passed, true);
    });

    it("fails if token counts differ", () => {
      const res = compareOutput("1.0 2.0", "1.0 2.0 3.0", "float-tolerance");
      assert.equal(res.passed, false);
    });
  });

  describe("Custom Comparator", () => {
    it("uses provided customChecker callback", () => {
      const customChecker = (actual, expected) => {
        // e.g. order-insensitive set comparison: "[0, 1]" vs "[1, 0]"
        const parseSet = (str) => new Set(JSON.parse(str));
        const s1 = parseSet(actual);
        const s2 = parseSet(expected);
        if (s1.size !== s2.size) return false;
        for (const item of s1) if (!s2.has(item)) return false;
        return true;
      };

      const res = compareOutput("[0, 1]", "[1, 0]", "custom", { customChecker });
      assert.equal(res.passed, true);
    });
  });
});
