/**
 * Wraps user solution code with driver / harness code if provided.
 *
 * @param {string} sourceCode - Raw user code from editor
 * @param {string} language - cpp | java | python | javascript
 * @param {string} [driverTemplate] - Driver code template containing // USER_CODE_HERE or # USER_CODE_HERE
 * @returns {string} Executable source code
 */
const wrapWithDriver = (sourceCode, language, driverTemplate) => {
  if (!driverTemplate || typeof driverTemplate !== "string" || !driverTemplate.trim()) {
    return sourceCode || "";
  }

  const trimmedSource = (sourceCode || "").trim();

  // If the user already provided a complete program with their own main(), do not wrap
  if (
    (language === "cpp" && /\bint\s+main\s*\(/.test(trimmedSource)) ||
    (language === "java" && /\bpublic\s+static\s+void\s+main\s*\(/.test(trimmedSource))
  ) {
    return sourceCode;
  }

  if (driverTemplate.includes("// USER_CODE_HERE")) {
    return driverTemplate.replace("// USER_CODE_HERE", sourceCode);
  }

  if (driverTemplate.includes("# USER_CODE_HERE")) {
    return driverTemplate.replace("# USER_CODE_HERE", sourceCode);
  }

  return `${sourceCode}\n\n${driverTemplate}`;
};

module.exports = { wrapWithDriver };
