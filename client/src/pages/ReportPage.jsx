import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import StatCard from "../components/StatCard";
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

  return (
    <Layout>
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard label="Overall Score" value={`${interview.score}%`} hint="AI-evaluated overall performance" />
        <StatCard label="Role" value={interview.role} hint={`Difficulty: ${interview.difficulty}`} />
        <StatCard label="Questions" value={interview.questions.length} hint="Each answer is scored out of 10" />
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
                <p className="text-sm uppercase tracking-wide text-brand-100">Question {index + 1}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{item.question}</h3>
              </div>
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                Score: {item.score}/10
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-300">
              <span className="font-semibold text-white">Your answer:</span> {item.answer}
            </p>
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
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {feedbackList("Strengths", item.strengths, "text-emerald-300")}
              {feedbackList("Weaknesses", item.weaknesses, "text-amber-300")}
              {feedbackList("Suggestions", item.suggestions, "text-brand-100")}
            </div>
          </div>
        ))}
      </section>
    </Layout>
  );
};

export default ReportPage;

