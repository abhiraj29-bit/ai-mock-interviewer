import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CodeEditor from "../components/CodeEditor";
import InterviewRecorder from "../components/InterviewRecorder";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import QuestionCard from "../components/QuestionCard";
import { fetchInterviewById, submitInterview } from "../services/interviewService";
import { saveRecordingBlob } from "../services/recordingStore";

const defaultCodeByLanguage = {
  cpp: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
  java: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
  python: `print("Hello, World!")`,
};

const createDefaultCodeAnswer = () => ({
  language: "cpp",
  code: defaultCodeByLanguage.cpp,
});

const parseCodeAnswer = (answer) => {
  if (!answer) return createDefaultCodeAnswer();
  try {
    const parsed = JSON.parse(answer);
    if (parsed?.language && typeof parsed.code === "string") return parsed;
  } catch {
    return { language: "cpp", code: answer };
  }
  return createDefaultCodeAnswer();
};

const formatCodeAnswer = ({ language, code }) =>
  JSON.stringify({ language, code }, null, 2);

// ─── HR Interview Layout ────────────────────────────────────────────────────
const HRInterview = ({ interviewId, interview, answers, onAnswerChange, onSubmit, submitting, error }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = interview.questions.length;

  const handleRecordingReady = (index, blob) => {
    // Save blob to module-level store so it survives navigation
    saveRecordingBlob(interviewId, index, blob);
  };

  const handleSubmit = () => {
    onSubmit();
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Progress bar */}
      <div className="flex items-center gap-2">
        {interview.questions.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i === activeIndex ? "bg-brand-500" : i < activeIndex ? "bg-brand-500/50" : "bg-white/10"
            }`}
          />
        ))}
        <span className="ml-2 shrink-0 text-sm text-slate-400">
          {activeIndex + 1} / {total}
        </span>
      </div>

      {/* Split screen */}
      <div className="flex min-h-[600px] overflow-hidden rounded-2xl border border-white/10">
        {/* Left — Question + text answer */}
        <div className="flex w-1/2 flex-col gap-6 bg-slate-900/60 p-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-brand-100">
              Question {activeIndex + 1} of {total}
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-white">
              {interview.questions[activeIndex]}
            </h2>
          </div>

          <div className="flex flex-1 flex-col gap-2">
            <label className="text-sm font-semibold text-slate-300">Your Answer</label>
            <textarea
              className="flex-1 resize-none rounded-xl border border-white/10 bg-slate-800 p-4 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-brand-500"
              placeholder="Type your answer here..."
              value={answers[activeIndex] || ""}
              onChange={(e) => onAnswerChange(activeIndex, e.target.value)}
            />
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            <button
              type="button"
              className="button-secondary flex-1"
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              disabled={activeIndex === 0}
            >
              ← Previous
            </button>
            {activeIndex < total - 1 ? (
              <button
                type="button"
                className="button-primary flex-1"
                onClick={() => setActiveIndex((i) => i + 1)}
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                className="button-primary flex-1"
                onClick={handleSubmit}
                disabled={submitting}
              >
                {submitting ? <LoadingSpinner label="Evaluating..." /> : "Submit Interview"}
              </button>
            )}
          </div>

          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        </div>

        {/* Divider */}
        <div className="w-px bg-white/10" />

        {/* Right — Recorder */}
        <div className="flex w-1/2 flex-col bg-slate-950/60 p-8">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-100">
            Video Response — Question {activeIndex + 1}
          </p>
          <p className="mb-4 text-xs text-slate-400">
            Record yourself answering. Recordings stay in this session only — refreshing the page will erase them.
          </p>
          <InterviewRecorder
            key={activeIndex}
            questionIndex={activeIndex}
            onRecordingReady={handleRecordingReady}
          />
        </div>
      </div>
    </div>
  );
};

// ─── Main Page ──────────────────────────────────────────────────────────────
const InterviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);

  const isDSA = interview?.role === "DSA";
  const isHR = interview?.role === "HR";

  useEffect(() => {
    const loadInterview = async () => {
      try {
        const data = await fetchInterviewById(id);
        setInterview(data.interview);
        setAnswers(
          data.interview.questions.map((_, index) => {
            const existing = data.interview.answers?.[index] || "";
            return data.interview.role === "DSA"
              ? existing || formatCodeAnswer(createDefaultCodeAnswer())
              : existing;
          })
        );
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load interview.");
      } finally {
        setLoading(false);
      }
    };
    loadInterview();
  }, [id]);

  const handleAnswerChange = (index, value) => {
    setAnswers((prev) => prev.map((item, i) => (i === index ? value : item)));
  };

  const handleCodeChange = (value) => {
    handleAnswerChange(activeQuestionIndex, formatCodeAnswer(value));
  };

  const handleSubmit = async (recordings = {}) => {
    setSubmitting(true);
    setError("");
    try {
      const data = await submitInterview({ interviewId: id, answers });
      // Navigate to report — recordings are in the module store, no need for state
      navigate(`/report/${data.interview._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit interview.");
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner label="Loading interview..." />
      </Layout>
    );
  }

  if (!interview) {
    return (
      <Layout>
        <p className="text-rose-300">{error || "Interview not found."}</p>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="card-surface p-8">
        <p className="text-sm uppercase tracking-wide text-brand-100">
          {interview.role} • {interview.difficulty}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">Answer all 5 questions</h1>
        <p className="mt-2 text-slate-400">
          Submit once you are done. The backend will evaluate every answer through Gemini.
        </p>
      </section>

      <div className="mt-6">
        {/* ── HR: split screen with per-question recorder ── */}
        {isHR ? (
          <HRInterview
            interviewId={id}
            interview={interview}
            answers={answers}
            onAnswerChange={handleAnswerChange}
            onSubmit={handleSubmit}
            submitting={submitting}
            error={error}
          />
        ) : isDSA ? (
          /* ── DSA: code editor layout ── */
          <section className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="card-surface p-5">
              <div className="flex flex-wrap gap-2">
                {interview.questions.map((question, index) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => setActiveQuestionIndex(index)}
                    className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
                      activeQuestionIndex === index
                        ? "bg-brand-500 text-white"
                        : "bg-white/10 text-slate-300 hover:bg-white/15"
                    }`}
                  >
                    Q{index + 1}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-sm font-semibold uppercase tracking-wide text-brand-100">
                  Question {activeQuestionIndex + 1} of {interview.questions.length}
                </p>
                <h2 className="mt-3 whitespace-pre-line text-2xl font-bold leading-snug text-white">
                  {interview.questions[activeQuestionIndex]}
                </h2>
                <div className="mt-6 rounded-xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-300">
                  <p className="font-semibold text-white">Answer format</p>
                  <p className="mt-2">
                    Write and run your solution on the right. You can switch between questions anytime; code is saved per question until you submit.
                  </p>
                </div>
              </div>
            </div>

            <CodeEditor
              key={activeQuestionIndex}
              title={`Solution for Question ${activeQuestionIndex + 1}`}
              question={interview.questions[activeQuestionIndex]}
              value={parseCodeAnswer(answers[activeQuestionIndex])}
              onCodeChange={handleCodeChange}
            />
          </section>
        ) : (
          /* ── MERN / Java / other: plain text answers, no recorder ── */
          <section className="space-y-4">
            {interview.questions.map((question, index) => (
              <QuestionCard
                key={question}
                index={index}
                question={question}
                answer={answers[index]}
                onChange={handleAnswerChange}
              />
            ))}
          </section>
        )}
      </div>

      {/* Submit button — shown for non-HR rounds (HR has its own inline submit) */}
      {!isHR ? (
        <div className="mt-6 flex flex-col gap-3">
          <button
            type="button"
            onClick={() => handleSubmit()}
            className="button-primary"
            disabled={submitting}
          >
            {submitting ? <LoadingSpinner label="Evaluating answers..." /> : "Submit Interview"}
          </button>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        </div>
      ) : null}
    </Layout>
  );
};

export default InterviewPage;
