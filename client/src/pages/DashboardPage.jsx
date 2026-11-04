import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { auth } = useAuth();

  return (
    <Layout>
      {/* Hero Welcome Card */}
      <section className="card-surface p-8 md:p-10">
        <p className="text-xs uppercase tracking-[0.3em] font-semibold text-brand-300">Overview</p>
        <h1 className="mt-2 text-3xl md:text-4xl font-extrabold text-white tracking-tight">
          Welcome back, {auth.user?.name || "Candidate"}!
        </h1>
      </section>

      {/* Evenly Spread Core Action Cards */}
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        <Link
          to="/resume-parser"
          className="group card-surface flex flex-col justify-between p-7 transition duration-200 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/10"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400 group-hover:bg-brand-500 group-hover:text-white transition">
              <span className="text-2xl">📄</span>
            </div>
            <h2 className="mt-5 text-xl font-bold text-white group-hover:text-brand-300 transition">
              Parse Resume
            </h2>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              Upload your resume in PDF or DOCX format to extract skills, experience, and tailor mock interview sessions around your actual projects.
            </p>
          </div>
          <div className="mt-8 flex items-center font-semibold text-sm text-brand-400 group-hover:translate-x-1 transition">
            Upload & Extract →
          </div>
        </Link>

        <Link
          to="/start-interview"
          className="group card-surface flex flex-col justify-between p-7 border-brand-500/40 bg-gradient-to-b from-brand-950/20 to-slate-900/60 shadow-lg shadow-brand-950/40 transition duration-200 hover:border-brand-400 hover:shadow-2xl hover:shadow-brand-500/20"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition">
              <span className="text-2xl">⚡</span>
            </div>
            <h2 className="mt-5 text-xl font-bold text-white group-hover:text-emerald-300 transition">
              Start Interview
            </h2>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              Launch a timed mock interview with clean LeetCode problem stubs, custom countdown timers, and Judge0 sandboxed test suites.
            </p>
          </div>
          <div className="mt-8 flex items-center font-semibold text-sm text-emerald-400 group-hover:translate-x-1 transition">
            Launch Session →
          </div>
        </Link>

        <Link
          to="/history"
          className="group card-surface flex flex-col justify-between p-7 transition duration-200 hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/10"
        >
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition">
              <span className="text-2xl">📊</span>
            </div>
            <h2 className="mt-5 text-xl font-bold text-white group-hover:text-purple-300 transition">
              View History
            </h2>
            <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
              Review your past interview performances, individual problem verdicts, test case pass rates, and detailed qualitative feedback reports.
            </p>
          </div>
          <div className="mt-8 flex items-center font-semibold text-sm text-purple-400 group-hover:translate-x-1 transition">
            Review Performance →
          </div>
        </Link>
      </section>
    </Layout>
  );
};

export default DashboardPage;
