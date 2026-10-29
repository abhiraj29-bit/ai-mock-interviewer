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
    role: "DSA",
    difficulty: "Medium",
    durationMinutes: 45,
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

          {/* Customizable Interview Timer */}
          <div className="rounded-xl border border-white/10 bg-slate-900/60 p-4">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-medium text-slate-200 flex items-center gap-2">
                <span>⏱️</span> Interview Time Limit
              </label>
              <span className="text-xs text-brand-200 font-semibold bg-brand-500/20 border border-brand-500/30 px-2.5 py-1 rounded-full">
                {form.durationMinutes} Minutes Total
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-3">
              {[15, 30, 45, 60].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, durationMinutes: mins }))}
                  className={`rounded-lg py-2 text-xs font-semibold transition ${
                    Number(form.durationMinutes) === mins
                      ? "bg-brand-500 text-white shadow-md shadow-brand-500/20"
                      : "bg-slate-800 text-slate-300 border border-white/10 hover:bg-slate-700"
                  }`}
                >
                  {mins} mins
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-xs text-slate-400">
              <span>Or custom time:</span>
              <input
                type="number"
                name="durationMinutes"
                min="5"
                max="180"
                value={form.durationMinutes}
                onChange={handleChange}
                className="input-field w-24 py-1 text-xs font-mono"
                placeholder="Mins"
              />
              <span>minutes (5 to 180). Automatically ends when time expires.</span>
            </div>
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
