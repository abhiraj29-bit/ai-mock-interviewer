import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { startInterview } from "../services/interviewService";

const roles = ["MERN", "DSA", "Java Backend", "HR"];
const difficulties = ["Easy", "Medium", "Hard"];

const StartInterviewPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ role: "MERN", difficulty: "Medium" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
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
          Choose your target role and difficulty. The backend will ask Gemini to generate 5 tailored questions.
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
