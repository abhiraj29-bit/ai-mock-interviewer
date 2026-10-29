/**
 * Normalizes string line endings to Unix LF (\n).
 */
const normalizeLineEndings = (str) => {
  if (typeof str !== "string") return "";
  return str.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
};

/**
 * Normalizes output by trimming trailing whitespace from lines and stripping trailing newlines.
 */
const normalizeTrimmed = (str) => {
  return normalizeLineEndings(str)
    .split("\n")
    .map((line) => line.trimEnd())
    .join("\n")
    .trim();
};

/**
 * Compares two floating point numbers with a given tolerance epsilon.
 */
const compareFloats = (tokenA, tokenB, epsilon = 1e-5) => {
  const numA = Number(tokenA);
  const numB = Number(tokenB);

  if (Number.isFinite(numA) && Number.isFinite(numB)) {
    return Math.abs(numA - numB) <= epsilon;
  }

  return tokenA === tokenB;
};

/**
 * Compares actual output with expected output using the specified checkerType.
 *
 * @param {string} actual - Output produced by user code
 * @param {string} expected - Expected output for the test case
 * @param {string} [checkerType="trimmed"] - "exact" | "trimmed" | "float-tolerance" | "custom"
 * @param {object} [options] - Options (e.g. epsilon for float comparison, customChecker fn)
 * @returns {{ passed: boolean, reason?: string }}
 */
const compareOutput = (actual, expected, checkerType = "trimmed", options = {}) => {
  const normalizedActual = normalizeLineEndings(actual || "");
  const normalizedExpected = normalizeLineEndings(expected || "");

  switch (checkerType) {
    case "exact": {
      const passed = normalizedActual === normalizedExpected;
      return {
        passed,
        reason: passed ? undefined : "Output does not exactly match expected output.",
      };
    }

    case "float-tolerance": {
      const epsilon = typeof options.epsilon === "number" ? options.epsilon : 1e-5;
      const actualTokens = normalizedActual.trim().split(/\s+/).filter(Boolean);
      const expectedTokens = normalizedExpected.trim().split(/\s+/).filter(Boolean);

      if (actualTokens.length !== expectedTokens.length) {
        return {
          passed: false,
          reason: `Token count mismatch. Expected ${expectedTokens.length} tokens, got ${actualTokens.length}.`,
        };
      }

      for (let i = 0; i < actualTokens.length; i += 1) {
        if (!compareFloats(actualTokens[i], expectedTokens[i], epsilon)) {
          return {
            passed: false,
            reason: `Float value mismatch at token ${i + 1}: expected ${expectedTokens[i]}, got ${actualTokens[i]}.`,
          };
        }
      }

      return { passed: true };
    }

    case "custom": {
      if (typeof options.customChecker === "function") {
        try {
          const passed = Boolean(options.customChecker(actual, expected));
          return {
            passed,
            reason: passed ? undefined : "Custom checker returned false.",
          };
        } catch (err) {
          return {
            passed: false,
            reason: `Custom checker threw an error: ${err.message}`,
          };
        }
      }
      // Fallback to trimmed if no custom checker provided
      const passed = normalizeTrimmed(actual) === normalizeTrimmed(expected);
      return { passed };
    }

    case "trimmed":
    default: {
      const passed = normalizeTrimmed(actual) === normalizeTrimmed(expected);
      return {
        passed,
        reason: passed ? undefined : "Trimmed output does not match expected output.",
      };
    }
  }
};

module.exports = {
  normalizeLineEndings,
  normalizeTrimmed,
  compareFloats,
  compareOutput,
};
