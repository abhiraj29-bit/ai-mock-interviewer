import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchHistory } from "../services/interviewService";

const HistoryPage = () => {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const data = await fetchHistory();
        setInterviews(data.interviews);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load history.");
      } finally {
        setLoading(false);
      }
    };

    loadHistory();
  }, []);

  return (
    <Layout>
      <section className="mb-6">
        <h1 className="text-3xl font-bold text-white">Interview History</h1>
        <p className="mt-2 text-slate-400">Review previous attempts, scores, dates, roles, and difficulty levels.</p>
      </section>

      {loading ? (
        <LoadingSpinner label="Loading history..." />
      ) : error ? (
        <p className="text-rose-300">{error}</p>
      ) : interviews.length === 0 ? (
        <EmptyState
          title="No interviews yet"
          description="Start your first AI mock interview to see history here."
          action={
            <Link to="/start-interview" className="button-primary">
              Start Interview
            </Link>
          }
        />
      ) : (
        <div className="grid gap-4">
          {interviews.map((interview) => (
            <Link key={interview._id} to={`/report/${interview._id}`} className="card-surface p-6 transition hover:bg-white/10">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-white">{interview.role}</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {interview.difficulty} • {new Date(interview.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-white">
                  Score: {interview.score ?? 0}%
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </Layout>
  );
};

export default HistoryPage;

