const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { wrapWithDriver } = require("../services/executor/codeWrapper");

describe("Code Wrapper", () => {
  it("replaces // USER_CODE_HERE in C++ driver template", () => {
    const userCode = "class Solution { public: int add(int a, int b) { return a + b; } };";
    const driver = "#include <iostream>\nusing namespace std;\n// USER_CODE_HERE\nint main() { return 0; }";
    const wrapped = wrapWithDriver(userCode, "cpp", driver);
    assert.ok(wrapped.includes(userCode));
    assert.ok(wrapped.startsWith("#include <iostream>"));
    assert.ok(wrapped.endsWith("int main() { return 0; }"));
    assert.equal(wrapped.includes("// USER_CODE_HERE"), false);
  });

  it("replaces # USER_CODE_HERE in Python driver template", () => {
    const userCode = "class Solution:\n    def add(self, a, b):\n        return a + b";
    const driver = "import sys\n# USER_CODE_HERE\nif __name__ == '__main__':\n    pass";
    const wrapped = wrapWithDriver(userCode, "python", driver);
    assert.ok(wrapped.includes(userCode));
    assert.ok(wrapped.startsWith("import sys"));
    assert.equal(wrapped.includes("# USER_CODE_HERE"), false);
  });

  it("returns sourceCode directly if no driver template provided", () => {
    const userCode = "console.log('hello');";
    assert.equal(wrapWithDriver(userCode, "javascript", ""), userCode);
    assert.equal(wrapWithDriver(userCode, "javascript", null), userCode);
  });

  it("does not wrap if user provided a complete program with int main()", () => {
    const fullCppProgram = "#include <iostream>\nusing namespace std;\nint main() { return 0; }";
    const driver = "#include <iostream>\n// USER_CODE_HERE\nint main() { return 1; }";
    const result = wrapWithDriver(fullCppProgram, "cpp", driver);
    assert.equal(result, fullCppProgram);
  });

  it("does not wrap if user provided a complete Java program with public static void main", () => {
    const fullJava = "public class Main { public static void main(String[] args) {} }";
    const driver = "// USER_CODE_HERE\npublic class Main { public static void main(String[] args) {} }";
    const result = wrapWithDriver(fullJava, "java", driver);
    assert.equal(result, fullJava);
  });

  it("injects standard C++ STL headers such as <vector> when missing from driver template", () => {
    const userCode = "class Solution { public: int totalNQueens(int n) { vector<int> col(n); return 0; } };";
    const driver = "#include <iostream>\nusing namespace std;\n// USER_CODE_HERE\nint main() { return 0; }";
    const wrapped = wrapWithDriver(userCode, "cpp", driver);
    assert.ok(wrapped.includes("#include <vector>"));
    assert.ok(wrapped.includes("#include <unordered_map>"));
    assert.ok(wrapped.includes(userCode));
  });
});
