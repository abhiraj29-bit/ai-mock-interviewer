const { allCuratedProblems } = require("./problems");

// Ensure slugs in core problemsData (seedProblems.js) are not duplicated
const coreSlugs = new Set([
  "two-sum",
  "valid-parentheses",
  "longest-substring-without-repeating-characters",
]);

const curatedProblems = allCuratedProblems.filter((p) => !coreSlugs.has(p.slug));

module.exports = {
  curatedProblems,
};
