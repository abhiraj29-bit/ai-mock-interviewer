import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";
import VerdictBadge from "./VerdictBadge";
import { runProblemCode, submitProblemCode } from "../services/problemService";

const LANGUAGE_OPTIONS = [
  { label: "C++", value: "cpp", monacoLanguage: "cpp" },
  { label: "Java", value: "java", monacoLanguage: "java" },
  { label: "Python", value: "python", monacoLanguage: "python" },
  { label: "JavaScript", value: "javascript", monacoLanguage: "javascript" },
];

const CodeEditor = ({
  problem,
  interviewSessionId,
  onSubmissionSuccess,
  onCodeChange,
}) => {
  const [language, setLanguage] = useState("cpp");
  const [codeByLanguage, setCodeByLanguage] = useState({});
  const [customInput, setCustomInput] = useState("");
  const [activeCaseTab, setActiveCaseTab] = useState(0);
  const [activeConsoleTab, setActiveConsoleTab] = useState("testcases"); // testcases | custom-input | run-results | submit-results

  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorBanner, setErrorBanner] = useState("");

  // Initialize starter codes from problem when problem changes
  useEffect(() => {
    if (!problem?.starterCode) return;
    const initialCodes = {};
    LANGUAGE_OPTIONS.forEach((opt) => {
      if (problem.starterCode[opt.value]) {
        initialCodes[opt.value] = problem.starterCode[opt.value];
      }
    });
    setCodeByLanguage(initialCodes);
    setRunResult(null);
    setSubmitResult(null);
    setErrorBanner("");
  }, [problem?.slug]);

  const currentCode =
    codeByLanguage[language] !== undefined
      ? codeByLanguage[language]
      : problem?.starterCode?.[language] || "";

  const handleReset = () => {
    const starter = problem?.starterCode?.[language] || "";
    setCodeByLanguage((prev) => ({
      ...prev,
      [language]: starter,
    }));
    onCodeChange?.({ language, code: starter });
  };

  const handleLanguageChange = (e) => {
    const nextLang = e.target.value;
    setLanguage(nextLang);
    const codeForNextLang =
      codeByLanguage[nextLang] !== undefined
        ? codeByLanguage[nextLang]
        : problem?.starterCode?.[nextLang] || "";
    onCodeChange?.({ language: nextLang, code: codeForNextLang });
  };

  const handleCodeChange = (newVal) => {
    const updated = newVal || "";
    setCodeByLanguage((prev) => ({
      ...prev,
      [language]: updated,
    }));
    onCodeChange?.({ language, code: updated });
  };

  const handleRun = async () => {
    if (!problem?.slug) return;
    setRunning(true);
    setErrorBanner("");
    try {
      const data = await runProblemCode(problem.slug, {
        language,
        sourceCode: currentCode,
        customInput: customInput.trim() ? customInput : undefined,
      });
      setRunResult(data);
      setActiveConsoleTab("run-results");
      setActiveCaseTab(0);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Failed to execute code.";
      setErrorBanner(msg);
      setActiveConsoleTab("run-results");
    } finally {
      setRunning(false);
    }
  };

  const handleSubmit = async () => {
    if (!problem?.slug) return;
    setSubmitting(true);
    setErrorBanner("");
    try {
      const data = await submitProblemCode(problem.slug, {
        language,
        sourceCode: currentCode,
        interviewSessionId,
      });
      setSubmitResult(data);
      setActiveConsoleTab("submit-results");
      onSubmissionSuccess?.(data);
    } catch (err) {
      const msg = err.response?.data?.message || err.message || "Failed to submit code.";
      setErrorBanner(msg);
      setActiveConsoleTab("submit-results");
    } finally {
      setSubmitting(false);
    }
  };

  const selectedMonacoLang =
    LANGUAGE_OPTIONS.find((opt) => opt.value === language)?.monacoLanguage || "python";

  const sampleCases = problem?.sampleTestCases || [];

  return (
    <div className="card-surface flex flex-col overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
      {/* Top Bar: Language Selector & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-slate-900/80 px-4 py-3">
        <div className="flex items-center gap-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Language:
          </label>
          <select
            value={language}
            onChange={handleLanguageChange}
            className="input-field py-1 text-sm font-medium"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-white/10 bg-slate-800 px-3 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-slate-700 hover:text-white"
            title="Reset to LeetCode starter signature"
          >
            ↺ Reset
          </button>
          <button
            type="button"
            onClick={handleRun}
            disabled={running || submitting}
            className="rounded-lg border border-white/15 bg-slate-800 px-4 py-1.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 hover:text-white disabled:opacity-50"
          >
            {running ? "Running..." : "▶ Run Code"}
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={running || submitting}
            className="rounded-lg bg-emerald-600 px-5 py-1.5 text-xs font-semibold text-white shadow-lg shadow-emerald-900/40 transition hover:bg-emerald-500 disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit Solution"}
          </button>
        </div>
      </div>

      {/* Monaco Code Editor */}
      <div className="border-b border-white/10">
        <Editor
          height="460px"
          theme="vs-dark"
          language={selectedMonacoLang}
          value={currentCode}
          onChange={handleCodeChange}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 4,
            wordWrap: "on",
            renderLineHighlight: "all",
          }}
        />
      </div>

      {/* Bottom Panel / Console */}
      <div className="flex flex-col bg-slate-950">
        {/* Console Header Tabs */}
        <div className="flex flex-wrap items-center justify-between border-b border-white/10 bg-slate-900/50 px-4 py-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveConsoleTab("testcases")}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                activeConsoleTab === "testcases"
                  ? "bg-brand-500/20 text-brand-200 border border-brand-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Test Cases ({sampleCases.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveConsoleTab("custom-input")}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                activeConsoleTab === "custom-input"
                  ? "bg-brand-500/20 text-brand-200 border border-brand-500/30"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              Custom Input {customInput.trim() ? "•" : ""}
            </button>
            {runResult && (
              <button
                type="button"
                onClick={() => setActiveConsoleTab("run-results")}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  activeConsoleTab === "run-results"
                    ? "bg-brand-500/20 text-brand-200 border border-brand-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Run Result
              </button>
            )}
            {submitResult && (
              <button
                type="button"
                onClick={() => setActiveConsoleTab("submit-results")}
                className={`rounded-md px-3 py-1 text-xs font-semibold transition ${
                  activeConsoleTab === "submit-results"
                    ? "bg-brand-500/20 text-brand-200 border border-brand-500/30"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                Submission Verdict
              </button>
            )}
          </div>

          {(running || submitting) && (
            <div className="flex items-center gap-2 text-xs text-brand-300 animate-pulse">
              <span className="h-2 w-2 rounded-full bg-brand-400" />
              Executing on Judge0 sandbox...
            </div>
          )}
        </div>

        {/* Console Body */}
        <div className="p-4 min-h-[180px] max-h-[300px] overflow-y-auto font-mono text-xs">
          {errorBanner && (
            <div className="mb-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-rose-300">
              <p className="font-semibold">Execution Error</p>
              <p className="mt-1 font-sans text-xs">{errorBanner}</p>
            </div>
          )}

          {/* TAB: Test Cases */}
          {activeConsoleTab === "testcases" && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                {sampleCases.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setActiveCaseTab(i)}
                    className={`rounded px-2.5 py-1 text-xs font-semibold transition ${
                      activeCaseTab === i
                        ? "bg-white/20 text-white"
                        : "bg-white/5 text-slate-400 hover:bg-white/10"
                    }`}
                  >
                    Case {i + 1}
                  </button>
                ))}
              </div>

              {sampleCases[activeCaseTab] ? (
                <div className="space-y-3">
                  <div>
                    <span className="text-slate-400 font-sans block mb-1">Input:</span>
                    <pre className="rounded bg-slate-900 p-2.5 text-slate-200 border border-white/5 whitespace-pre-wrap">
                      {sampleCases[activeCaseTab].input}
                    </pre>
                  </div>
                  <div>
                    <span className="text-slate-400 font-sans block mb-1">Expected Output:</span>
                    <pre className="rounded bg-slate-900 p-2.5 text-slate-200 border border-white/5 whitespace-pre-wrap">
                      {sampleCases[activeCaseTab].expectedOutput}
                    </pre>
                  </div>
                  {sampleCases[activeCaseTab].explanation && (
                    <p className="text-slate-400 font-sans text-xs italic">
                      Note: {sampleCases[activeCaseTab].explanation}
                    </p>
                  )}
                </div>
              ) : (
                <p className="text-slate-500">No test cases available.</p>
              )}
            </div>
          )}

          {/* TAB: Custom Input */}
          {activeConsoleTab === "custom-input" && (
            <div className="flex flex-col gap-2">
              <label className="text-slate-400 font-sans text-xs">
                Provide custom stdin to test with Run Code:
              </label>
              <textarea
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                placeholder="Paste or type standard input here..."
                rows={5}
                className="w-full resize-none rounded-lg border border-white/10 bg-slate-900 p-3 font-mono text-xs text-slate-100 placeholder-slate-600 outline-none focus:border-brand-500"
              />
            </div>
          )}

          {/* TAB: Run Results */}
          {activeConsoleTab === "run-results" && runResult && (
            <div>
              <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-sans">Run Status:</span>
                  <VerdictBadge verdict={runResult.verdict} />
                </div>
              </div>

              {runResult.compileOutput && (
                <div className="mb-4 rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-yellow-200">
                  <p className="font-semibold font-sans mb-1">Compilation Output:</p>
                  <pre className="whitespace-pre-wrap">{runResult.compileOutput}</pre>
                </div>
              )}

              {runResult.results && runResult.results.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    {runResult.results.map((r, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setActiveCaseTab(i)}
                        className={`rounded px-2.5 py-1 text-xs font-semibold transition flex items-center gap-1.5 ${
                          activeCaseTab === i
                            ? "bg-white/20 text-white"
                            : "bg-white/5 text-slate-400 hover:bg-white/10"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            r.passed ? "bg-emerald-400" : "bg-rose-400"
                          }`}
                        />
                        {r.label || `Case ${i + 1}`}
                      </button>
                    ))}
                  </div>

                  {runResult.results[activeCaseTab] && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-4 text-xs font-sans text-slate-400">
                        <span>
                          Status:{" "}
                          <strong
                            className={
                              runResult.results[activeCaseTab].passed
                                ? "text-emerald-400"
                                : "text-rose-400"
                            }
                          >
                            {runResult.results[activeCaseTab].verdict}
                          </strong>
                        </span>
                        <span>Time: {runResult.results[activeCaseTab].runtimeMs}ms</span>
                        <span>Memory: {runResult.results[activeCaseTab].memoryKb} KB</span>
                      </div>

                      <div>
                        <span className="text-slate-400 font-sans block mb-1">Input:</span>
                        <pre className="rounded bg-slate-900 p-2.5 text-slate-200 border border-white/5 whitespace-pre-wrap">
                          {runResult.results[activeCaseTab].input}
                        </pre>
                      </div>

                      <div>
                        <span className="text-slate-400 font-sans block mb-1">Your Output:</span>
                        <pre className="rounded bg-slate-900 p-2.5 text-slate-200 border border-white/5 whitespace-pre-wrap">
                          {runResult.results[activeCaseTab].actualOutput || "(No stdout)"}
                        </pre>
                      </div>

                      {!runResult.results[activeCaseTab].isCustom && (
                        <div>
                          <span className="text-slate-400 font-sans block mb-1">
                            Expected Output:
                          </span>
                          <pre className="rounded bg-slate-900 p-2.5 text-slate-200 border border-white/5 whitespace-pre-wrap">
                            {runResult.results[activeCaseTab].expectedOutput}
                          </pre>
                        </div>
                      )}

                      {runResult.results[activeCaseTab].stderr && (
                        <div>
                          <span className="text-rose-400 font-sans block mb-1">Stderr:</span>
                          <pre className="rounded bg-rose-950/40 border border-rose-500/20 p-2.5 text-rose-300 whitespace-pre-wrap">
                            {runResult.results[activeCaseTab].stderr}
                          </pre>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: Submission Results */}
          {activeConsoleTab === "submit-results" && submitResult && (
            <div className="space-y-4 font-sans">
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-slate-900/90 p-4">
                <div className="flex items-center gap-3">
                  <VerdictBadge
                    verdict={submitResult.verdict}
                    className="text-sm px-4 py-1.5"
                  />
                  <div>
                    <p className="text-sm font-bold text-white">
                      Passed {submitResult.passedCount} / {submitResult.totalCount} Test Cases
                    </p>
                    <p className="text-xs text-slate-400">
                      Runtime: {submitResult.runtimeMs}ms • Memory: {submitResult.memoryKb} KB
                    </p>
                  </div>
                </div>

                {submitResult.verdict === "Accepted" ? (
                  <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                    ✓ All Test Cases Passed
                  </span>
                ) : submitResult.isFailedHidden ? (
                  <span className="text-xs font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/30 px-3 py-1 rounded-full">
                    Failed on Hidden Test Case #{submitResult.failedTestIndex + 1}
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-rose-300 bg-rose-500/10 border border-rose-500/30 px-3 py-1 rounded-full">
                    Failed on Sample Case #{(submitResult.failedTestIndex || 0) + 1}
                  </span>
                )}
              </div>

              {submitResult.compileOutput && (
                <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3 text-yellow-200 font-mono text-xs">
                  <p className="font-semibold mb-1">Compilation Output:</p>
                  <pre className="whitespace-pre-wrap">{submitResult.compileOutput}</pre>
                </div>
              )}

              {submitResult.isFailedHidden && (
                <div className="rounded-lg border border-slate-700 bg-slate-900/60 p-3 text-xs text-slate-400">
                  <p className="font-medium text-slate-300">Hidden Test Case Protection</p>
                  <p className="mt-1">
                    Your code failed on hidden test case #{submitResult.failedTestIndex + 1}. Test data is kept confidential to preserve interview assessment integrity. Review edge cases such as empty input, maximum values, duplicates, and negative numbers.
                  </p>
                </div>
              )}

              {/* Sample cases breakdown from submit */}
              {submitResult.sampleResults && submitResult.sampleResults.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Sample Test Cases Breakdown:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {submitResult.sampleResults.map((s, idx) => (
                      <div
                        key={idx}
                        className={`rounded-lg border p-2.5 font-mono text-xs ${
                          s.passed
                            ? "border-emerald-500/20 bg-emerald-950/20 text-emerald-300"
                            : "border-rose-500/20 bg-rose-950/20 text-rose-300"
                        }`}
                      >
                        <div className="flex items-center justify-between font-sans">
                          <span className="font-semibold">Sample #{idx + 1}</span>
                          <span className="text-xs font-bold">
                            {s.passed ? "PASSED" : "FAILED"}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 font-sans">
                          {s.runtimeMs}ms • {s.memoryKb} KB
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
