import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import StatCard from "../components/StatCard";
import VerdictBadge from "../components/VerdictBadge";
import { fetchInterviewById } from "../services/interviewService";
import { getRecordingBlobs } from "../services/recordingStore";

const feedbackList = (title, items, color) => (
  <div className="card-surface p-6">
    <h3 className={`text-lg font-semibold ${color}`}>{title}</h3>
    <ul className="mt-4 space-y-2 text-sm text-slate-300">
      {items?.length ? items.map((item) => <li key={item}>• {item}</li>) : <li>No data available.</li>}
    </ul>
  </div>
);

const ReportPage = () => {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  // Build stable blob URLs from the in-memory store once on mount
  const [recordingUrls, setRecordingUrls] = useState({});

  useEffect(() => {
    // Convert stored Blobs → object URLs for this render session
    const blobs = getRecordingBlobs(id);
    const urls = {};
    Object.entries(blobs).forEach(([index, blob]) => {
      urls[index] = URL.createObjectURL(blob);
    });
    setRecordingUrls(urls);

    // Cleanup URLs when the report page unmounts
    return () => {
      Object.values(urls).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [id]);

  useEffect(() => {
    const loadReport = async () => {
      try {
        const data = await fetchInterviewById(id);
        setInterview(data.interview);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load report.");
      } finally {
        setLoading(false);
      }
    };

    loadReport();
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner label="Loading report..." />
      </Layout>
    );
  }

  if (!interview?.evaluations?.length) {
    return (
      <Layout>
        <EmptyState
          title="Report unavailable"
          description={error || "This interview has not been evaluated yet."}
          action={
            <Link to={`/interview/${id}`} className="button-primary">
              Continue Interview
            </Link>
          }
        />
      </Layout>
    );
  }

  const isDSA = interview.role === "DSA";

  return (
    <Layout>
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          label={isDSA ? "Test Cases Score" : "Overall Score"}
          value={`${interview.score}%`}
          hint={isDSA ? "Objective test cases pass rate" : "AI-evaluated overall performance"}
        />
        <StatCard label="Role" value={interview.role} hint={`Difficulty: ${interview.difficulty}`} />
        <StatCard
          label={isDSA ? "Problems Judged" : "Questions"}
          value={interview.questions.length}
          hint={isDSA ? "Executed in Judge0 sandbox" : "Each answer is scored out of 10"}
        />
      </section>

      <section className="mt-6 card-surface p-8">
        <h1 className="text-3xl font-bold text-white">Interview Report</h1>
        <p className="mt-3 text-slate-300">{interview.feedback?.summary}</p>
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {feedbackList("Strengths", interview.feedback?.strengths, "text-emerald-300")}
        {feedbackList("Weaknesses", interview.feedback?.weaknesses, "text-amber-300")}
        {feedbackList("Suggestions", interview.feedback?.suggestions, "text-brand-100")}
      </section>

      <section className="mt-6 space-y-4">
        {interview.evaluations.map((item, index) => (
          <div key={`${item.question}-${index}`} className="card-surface p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-wide text-brand-100">
                  {isDSA ? `Problem ${index + 1}` : `Question ${index + 1}`}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-white">{item.question}</h3>
              </div>
              <div className="flex items-center gap-3">
                {isDSA && item.verdict ? (
                  <VerdictBadge verdict={item.verdict} />
                ) : null}
                <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  Score: {item.score}/10
                </span>
              </div>
            </div>

            {/* Objective metrics for DSA */}
            {isDSA && (
              <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Objective Execution Metrics (Judge0 Sandbox)
                </p>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs font-mono">
                  <div className="bg-slate-950/70 p-2.5 rounded-lg border border-white/5">
                    <span className="text-slate-500 font-sans block">Test Cases</span>
                    <strong className="text-slate-200">
                      {item.passedCount ?? 0} / {item.totalCount ?? 0} Passed
                    </strong>
                  </div>
                  <div className="bg-slate-950/70 p-2.5 rounded-lg border border-white/5">
                    <span className="text-slate-500 font-sans block">Runtime</span>
                    <strong className="text-slate-200">{item.runtimeMs ?? 0} ms</strong>
                  </div>
                  <div className="bg-slate-950/70 p-2.5 rounded-lg border border-white/5">
                    <span className="text-slate-500 font-sans block">Memory</span>
                    <strong className="text-slate-200">{item.memoryKb ?? 0} KB</strong>
                  </div>
                  <div className="bg-slate-950/70 p-2.5 rounded-lg border border-white/5">
                    <span className="text-slate-500 font-sans block">Submissions</span>
                    <strong className="text-slate-200">{item.attemptsCount ?? 1} attempt(s)</strong>
                  </div>
                </div>
              </div>
            )}

            {/* Candidate Submitted Code */}
            {item.answer ? (
              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Submitted Solution:
                </p>
                <pre className="max-h-56 overflow-auto rounded-xl bg-slate-950 p-4 text-xs font-mono text-slate-200 border border-white/5">
                  {item.answer}
                </pre>
              </div>
            ) : null}

            {recordingUrls[index] ? (
              <div className="mt-4">
                <p className="mb-2 text-sm font-semibold text-slate-300">Your video recording</p>
                <video
                  controls
                  src={recordingUrls[index]}
                  className="w-full max-w-lg rounded-xl bg-black"
                />
              </div>
            ) : null}

            {/* AI Qualitative Feedback Banner */}
            <div className="mt-6 border-t border-white/10 pt-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="rounded bg-brand-500/20 text-brand-300 text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider border border-brand-500/30">
                  AI Commentary
                </span>
                <span className="text-xs text-slate-400">
                  Qualitative code review generated by Gemini (Post-Verdict)
                </span>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {feedbackList("Strengths", item.strengths, "text-emerald-300")}
                {feedbackList("Weaknesses", item.weaknesses, "text-amber-300")}
                {feedbackList("Suggestions", item.suggestions, "text-brand-100")}
              </div>
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
};

export default ReportPage;

