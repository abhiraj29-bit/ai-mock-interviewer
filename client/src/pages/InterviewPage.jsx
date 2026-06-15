import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import QuestionCard from "../components/QuestionCard";
import { fetchInterviewById, submitInterview } from "../services/interviewService";

const InterviewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [interview, setInterview] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadInterview = async () => {
      try {
        const data = await fetchInterviewById(id);
        setInterview(data.interview);
        setAnswers(
          data.interview.questions.map((_, index) => data.interview.answers?.[index] || "")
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
    setAnswers((prev) => prev.map((item, itemIndex) => (itemIndex === index ? value : item)));
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    setError("");

    try {
      const data = await submitInterview({ interviewId: id, answers });
      navigate(`/report/${data.interview._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit interview.");
    } finally {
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

      <section className="mt-6 space-y-4">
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

      <div className="mt-6 flex flex-col gap-3">
        <button type="button" onClick={handleSubmit} className="button-primary" disabled={submitting}>
          {submitting ? <LoadingSpinner label="Evaluating answers..." /> : "Submit Interview"}
        </button>
        {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      </div>
    </Layout>
  );
};

export default InterviewPage;
