import Editor from "@monaco-editor/react";
import { useEffect, useState } from "react";
import { executeCode } from "../services/executeService";

const starterCode = {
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

const languageOptions = [
  { label: "C++", value: "cpp", monacoLanguage: "cpp" },
  { label: "Java", value: "java", monacoLanguage: "java" },
  { label: "Python", value: "python", monacoLanguage: "python" },
];

const CodeEditor = ({ value, onCodeChange, question, title = "Code Review" }) => {
  const [language, setLanguage] = useState(value?.language || "cpp");
  const [code, setCode] = useState(value?.code || starterCode.cpp);
  const [output, setOutput] = useState("Ask AI to review your code when you are ready.");
  const [loading, setLoading] = useState(false);

  const selectedLanguage = languageOptions.find((item) => item.value === language);

  const valueLanguage = value?.language || "cpp";
  const valueCode = value?.code || starterCode[valueLanguage];

  useEffect(() => {
    setLanguage(valueLanguage);
    setCode(valueCode);
    setOutput("Ask AI to review your code when you are ready.");
  }, [valueLanguage, valueCode]);

  const handleLanguageChange = (event) => {
    const nextLanguage = event.target.value;
    const nextCode = starterCode[nextLanguage];

    setLanguage(nextLanguage);
    setCode(nextCode);
    setOutput("Ask AI to review your code when you are ready.");
    onCodeChange?.({ language: nextLanguage, code: nextCode });
  };

  const handleCodeChange = (value) => {
    const nextCode = value || "";
    setCode(nextCode);
    onCodeChange?.({ language, code: nextCode });
  };

  const handleReviewCode = async () => {
    setLoading(true);
    setOutput("Reviewing code with AI...");

    try {
      const data = await executeCode({ language, code, question });
      setOutput(data.output || data.stdout || "AI review completed with no output.");
    } catch (error) {
      const message = error.response?.data?.message || "Network error while reviewing code. Please try again.";
      const details = error.response?.data?.details;
      setOutput(details && details !== message ? `${message}\n${details}` : message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card-surface overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-white/10 p-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>
          <p className="text-sm text-slate-400">Get AI feedback without using paid code execution APIs.</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select value={language} onChange={handleLanguageChange} className="input-field min-w-36">
            {languageOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button type="button" onClick={handleReviewCode} className="button-primary min-w-40" disabled={loading}>
            {loading ? "Reviewing..." : "Review Code with AI"}
          </button>
        </div>
      </div>

      <Editor
        height="520px"
        theme="vs-dark"
        language={selectedLanguage?.monacoLanguage || "cpp"}
        value={code}
        onChange={handleCodeChange}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 4,
        }}
      />

      <div className="border-t border-white/10 bg-black/60 p-4">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand-100">Output</p>
        <pre className="min-h-28 overflow-auto rounded-xl bg-slate-950 p-4 text-sm text-slate-100">
          {output}
        </pre>
      </div>
    </div>
  );
};

export default CodeEditor;
