import { useState } from "react";


export default function ResumeForm({ onSubmit, loading }) {
  const [file, setFile] = useState(null);
  const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    onSubmit({ file, jobTitle, jobDescription });
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-4">
      <label className="block">
        <span className="font-medium">Resume </span>
        <input className="input" type="file" accept=".pdf,.docx,.txt" required onChange={(e) => setFile(e.target.files[0] ?? null)} />
      </label>

      <label className="block">
        <span className="font-medium">Job title</span>
        <input className="input" value={jobTitle} placeholder="Frontend Developer" onChange={(e) => setJobTitle(e.target.value)} />
      </label>

      <label className="block">
        <span className="font-medium">Job description</span>
        <textarea className="input" rows={6} value={jobDescription} placeholder="Paste it here" onChange={(e) => setJobDescription(e.target.value)} />
      </label>

      <button disabled={loading} className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white disabled:opacity-50">
        {loading ? "Analyzing..." : "Analyze resume"}
      </button>
    </form>
  );
}
