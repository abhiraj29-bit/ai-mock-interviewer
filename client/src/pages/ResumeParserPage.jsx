import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";
import { fetchLatestResume, uploadResume } from "../services/resumeService";

const Section = ({ title, children }) => (
  <section className="card-surface p-6">
    <h2 className="text-xl font-semibold text-white">{title}</h2>
    <div className="mt-4">{children}</div>
  </section>
);

const PillList = ({ items }) => {
  if (!items?.length) {
    return <p className="text-sm text-slate-400">No data found.</p>;
  }

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">
          {item}
        </span>
      ))}
    </div>
  );
};

const BulletList = ({ items }) => {
  if (!items?.length) {
    return <p className="text-sm text-slate-400">No data found.</p>;
  }

  return (
    <ul className="space-y-2 text-sm text-slate-300">
      {items.map((item) => (
        <li key={item}>- {item}</li>
      ))}
    </ul>
  );
};

const ResumeParserPage = () => {
  const [resume, setResume] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadResume = async () => {
      try {
        const data = await fetchLatestResume();
        setResume(data.resume);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load resume.");
      } finally {
        setLoading(false);
      }
    };

    loadResume();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please choose a PDF, DOCX, or TXT resume.");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const data = await uploadResume(selectedFile);
      setResume(data.resume);
      setSelectedFile(null);
      event.target.reset();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to parse resume.");
    } finally {
      setUploading(false);
    }
  };

  const parsed = resume?.parsedData;

  return (
    <Layout>
      <section className="card-surface p-8">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-100">Resume Parser</p>
        <h1 className="mt-3 text-3xl font-bold text-white">Extract resume insights with Gemini</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Upload a resume to extract contact details, skills, experience, education, projects, target roles, and improvement suggestions.
        </p>

        <form className="mt-6 flex flex-col gap-4 md:flex-row md:items-center" onSubmit={handleSubmit}>
          <input
            type="file"
            accept=".pdf,.docx,.txt"
            className="input-field"
            onChange={(event) => setSelectedFile(event.target.files?.[0] || null)}
          />
          <button type="submit" className="button-primary min-w-44" disabled={uploading}>
            {uploading ? <LoadingSpinner label="Parsing..." /> : "Parse Resume"}
          </button>
        </form>
        {error ? <p className="mt-4 text-sm text-rose-300">{error}</p> : null}
      </section>

      {loading ? (
        <div className="mt-8">
          <LoadingSpinner label="Loading resume..." />
        </div>
      ) : !resume ? (
        <div className="mt-8">
          <EmptyState
            title="No resume parsed yet"
            description="Upload your resume to generate structured interview prep insights."
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-6">
          <section className="card-surface p-6">
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white">{parsed?.name || "Unnamed Candidate"}</h2>
                <p className="mt-2 text-slate-300">{parsed?.summary || "No summary found."}</p>
              </div>
              <div className="text-sm text-slate-400 md:text-right">
                <p>{parsed?.email || "No email found"}</p>
                <p>{parsed?.phone || "No phone found"}</p>
                <p>{parsed?.location || "No location found"}</p>
              </div>
            </div>
            <div className="mt-6">
              <Link to="/start-interview" state={{ useResume: true }} className="button-primary">
                Start Resume-Based Interview
              </Link>
            </div>
          </section>

          <div className="grid gap-6 lg:grid-cols-2">
            <Section title="Skills">
              <PillList items={parsed?.skills} />
            </Section>

            <Section title="Suggested Roles">
              <PillList items={parsed?.suggestedRoles} />
            </Section>

            <Section title="Experience">
              <div className="space-y-4">
                {parsed?.experience?.length ? (
                  parsed.experience.map((item, index) => (
                    <div key={`${item.company}-${index}`} className="rounded-xl border border-white/10 p-4">
                      <h3 className="font-semibold text-white">{item.role || "Role not found"}</h3>
                      <p className="text-sm text-slate-400">
                        {item.company || "Company not found"} {item.duration ? `- ${item.duration}` : ""}
                      </p>
                      <div className="mt-3">
                        <BulletList items={item.highlights} />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No experience found.</p>
                )}
              </div>
            </Section>

            <Section title="Projects">
              <div className="space-y-4">
                {parsed?.projects?.length ? (
                  parsed.projects.map((project, index) => (
                    <div key={`${project.name}-${index}`} className="rounded-xl border border-white/10 p-4">
                      <h3 className="font-semibold text-white">{project.name || "Project not found"}</h3>
                      <p className="mt-1 text-sm text-slate-300">{project.description || "No description found."}</p>
                      <div className="mt-3">
                        <PillList items={project.technologies} />
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No projects found.</p>
                )}
              </div>
            </Section>

            <Section title="Education">
              <div className="space-y-3 text-sm text-slate-300">
                {parsed?.education?.length ? (
                  parsed.education.map((item, index) => (
                    <div key={`${item.institution}-${index}`} className="rounded-xl border border-white/10 p-4">
                      <p className="font-semibold text-white">{item.degree || "Degree not found"}</p>
                      <p>{item.institution || "Institution not found"}</p>
                      <p className="text-slate-400">{item.year || "Year not found"}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No education found.</p>
                )}
              </div>
            </Section>

            <Section title="Resume Improvements">
              <BulletList items={parsed?.improvements} />
            </Section>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default ResumeParserPage;
