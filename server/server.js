const app = require("./app");
const connectDB = require("./config/db");
const { env } = require("./config/env");

const autoSyncProblems = async () => {
  try {
    const Problem = require("./models/Problem");
    const { problemsData } = require("./seeds/seedProblems");
    const { curatedProblems } = require("./seeds/data/curatedProblems");
    const all = [...problemsData, ...curatedProblems];

    for (const prob of all) {
      await Problem.findOneAndUpdate(
        { slug: prob.slug },
        {
          $set: {
            title: prob.title,
            difficulty: prob.difficulty,
            tags: prob.tags,
            description: prob.description,
            constraints: prob.constraints,
            timeLimitMs: prob.timeLimitMs,
            memoryLimitKb: prob.memoryLimitKb,
            checkerType: prob.checkerType,
            starterCode: prob.starterCode,
            driverCode: prob.driverCode,
            sampleTestCases: prob.sampleTestCases,
            hiddenTestCases: prob.hiddenTestCases,
          },
        },
        { upsert: true, new: true }
      );
    }
    console.log(`[Problem Sync] Successfully synced all ${all.length} LeetCode problems into MongoDB.`);
  } catch (err) {
    console.error("[Problem Sync Error] Could not auto-sync problems:", err.message);
  }
};

const startServer = async () => {
  await connectDB();
  await autoSyncProblems();

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port} in ${env.nodeEnv} mode`);
  });
};

startServer().catch((error) => {
  console.error("Failed to start server:", error.message);
  process.exit(1);
});


