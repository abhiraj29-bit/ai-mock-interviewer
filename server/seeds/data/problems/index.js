const { easyProblems } = require("./easyProblems");
const { mediumProblems } = require("./mediumProblems");
const { hardProblems } = require("./hardProblems");

const allCuratedProblems = [...easyProblems, ...mediumProblems, ...hardProblems];

module.exports = {
  easyProblems,
  mediumProblems,
  hardProblems,
  allCuratedProblems,
};
