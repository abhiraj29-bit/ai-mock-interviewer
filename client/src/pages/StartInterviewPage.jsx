import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { startInterview } from "../services/interviewService";
import { fetchLatestResume } from "../services/resumeService";

const roles = ["MERN", "DSA", "Java Backend", "HR"];
const difficulties = ["Easy", "Medium", "Hard"];

const StartInterviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    role: "MERN",
    difficulty: "Medium",
    useResume: Boolean(location.state?.useResume),
  });
  const [latestResume, setLatestResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLatestResume = async () => {
      try {
        const data = await fetchLatestResume();
        setLatestResume(data.resume);
      } catch (err) {
        setLatestResume(null);
      }
    };

    loadLatestResume();
  }, []);

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (form.useResume && !latestResume) {
        setError("Upload and parse your resume first, then start a resume-based interview.");
        return;
      }

      const data = await startInterview(form);
      navigate(`/interview/${data.interview._id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to start interview.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="mx-auto max-w-2xl card-surface p-8">
        <h1 className="text-3xl font-bold text-white">Start an AI Interview</h1>
        <p className="mt-2 text-slate-400">
          Choose your target role and difficulty. Use your parsed resume to make Gemini ask questions around your real skills and projects.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Role</label>
            <select name="role" value={form.role} onChange={handleChange} className="input-field">
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">Difficulty</label>
            <select
              name="difficulty"
              value={form.difficulty}
              onChange={handleChange}
              className="input-field"
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-slate-900/60 p-4">
            <input
              type="checkbox"
              name="useResume"
              checked={form.useResume}
              onChange={handleChange}
              className="mt-1 h-4 w-4 accent-brand-500"
            />
            <span>
              <span className="block font-semibold text-white">Use latest parsed resume</span>
              <span className="mt-1 block text-sm text-slate-400">
                {latestResume
                  ? `Using ${latestResume.fileName} to personalize questions.`
                  : "No parsed resume found yet."}
              </span>
              {!latestResume ? (
                <Link to="/resume-parser" className="mt-2 inline-block text-sm font-semibold text-brand-100">
                  Parse a resume first
                </Link>
              ) : null}
            </span>
          </label>

          <button type="submit" className="button-primary w-full" disabled={loading}>
            {loading ? <LoadingSpinner label="Generating questions..." /> : "Generate Interview"}
          </button>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
        </form>
      </div>
    </Layout>
  );
};

export default StartInterviewPage;
