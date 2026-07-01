import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";

const DashboardPage = () => {
  const { auth } = useAuth();

  return (
    <Layout>
      <section className="card-surface p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-100">Dashboard</p>
        <h1 className="mt-3 text-4xl font-bold text-white">Hello, {auth.user?.name}</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Run realistic interviews, get answer-by-answer AI feedback, and track how your scores improve over time.
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/resume-parser" className="button-primary">
            Parse Resume First
          </Link>
          <Link to="/start-interview" className="button-primary">
            Start New Interview
          </Link>
          <Link to="/history" className="button-secondary">
            View History
          </Link>
        </div>
      </section>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        <StatCard label="Interview Roles" value="4" hint="MERN, DSA, Java Backend, and HR" />
        <StatCard label="Difficulty Levels" value="3" hint="Easy, Medium, and Hard practice modes" />
        <StatCard label="AI Engine" value="Gemini API" hint="Cloud-hosted question generation and evaluation" />
      </section>
    </Layout>
  );
};

export default DashboardPage;
