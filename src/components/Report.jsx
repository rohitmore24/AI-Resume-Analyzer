function Score({ label, value }) {
  const color = value >= 70 ? "text-green-600" : value >= 50 ? "text-amber-600" : "text-red-600";

  return (
    <div className="card text-center">
      <p className={`text-4xl font-bold ${color}`}>{value}</p>
      <p>{label}</p>
    </div>
  );
}

function Keywords({ title, words = [], style }) {
  return (
    <div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <div className="flex flex-wrap gap-2">
        {words.length === 0 && <span>None</span>}
        {words.map((word, i) => (
          <span key={i} className={`rounded-full px-3 py-1 text-sm ${style}`}>
            {word}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Report({ report }) {
  const { strengths = [], improvements = [], rewrites = [] } = report;

  return (
    <section className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Score label="Overall" value={report.overallScore} />
        <Score label="ATS estimate" value={report.atsScore} />
      </div>

      <p className="card">{report.summary}</p>

      <div className="card space-y-4">
        <Keywords title="Matched keywords" words={report.matchedKeywords} style="bg-green-100" />
        <Keywords title="Missing keywords" words={report.missingKeywords} style="bg-red-100" />
      </div>

      <div className="card">
        <h3 className="mb-2 font-semibold">Strengths</h3>
        <ul className="list-disc pl-5">
          {strengths.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>
      </div>

      <div className="card space-y-3">
        <h3 className="font-semibold">What to improve</h3>
        {improvements.map((item, i) => (
          <div key={i}>
            <p className="font-medium">{item.title}</p>
            <p className="text-slate-600">{item.explanation}</p>
          </div>
        ))}
      </div>

      <div className="card space-y-3">
        <h3 className="font-semibold">Suggested rewrites</h3>
        {rewrites.map((r, i) => (
          <div key={i} className="border-l-4 border-indigo-300 pl-3">
            <p className="text-slate-500 line-through">{r.before}</p>
            <p>{r.after}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
