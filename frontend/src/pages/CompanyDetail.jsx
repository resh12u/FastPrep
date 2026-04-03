import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const CompanyDetail = () => {
  // --- CONCEPT: DYNAMIC ROUTING (useParams) ---
  // This hook extracts the 'id' from the URL (e.g., /company/1).
  // We use this ID to tell the backend which company's questions we need.
  const { id } = useParams();

  // --- CONCEPT: STATE MANAGEMENT ---
  const [questions, setQuestions] = useState([]);
  const [search, setSearch] = useState("");

  // --- CONCEPT: SIDE EFFECTS (DEPENDENCY ARRAY) ---
  // We include [id] in the dependency array. 
  // If the user navigates from Company 1 to Company 2, this hook re-runs.
  useEffect(() => {
    fetch(`http://localhost:5000/api/company/${id}`)
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(err => console.error("API Error:", err));
  }, [id]);

  // --- CONCEPT: DATA TRANSFORMATION ---
  const filtered = questions.filter(q =>
    q.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12">
      <div className="max-w-5xl mx-auto">
        
        {/* BREADCRUMB NAVIGATION */}
        <Link to="/companies" className="text-blue-400 hover:text-blue-300 text-sm font-bold mb-4 inline-block transition">
          ← Back to All Companies
        </Link>

        <header className="mb-10">
          <h1 className="text-4xl font-black text-white bg-linear-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
            Curated Problems
          </h1>
          <p className="text-slate-500 mt-2">Targeted questions specifically asked by this company.</p>
        </header>

        {/* SEARCH BAR (Concept: Two-Way Data Binding) */}
        <div className="relative mb-8">
          <input
            type="text"
            placeholder="Filter problems by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 p-4 pl-12 rounded-2xl outline-hidden focus:border-blue-500/50 transition-all shadow-lg"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40">🔍</span>
        </div>

        {/* LIST CONTAINER */}
        <div className="space-y-4">
          {filtered.map(q => (
            <div
              key={q.id}
              className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-slate-600 transition-all shadow-md group"
            >
              <div className="flex-1">
                <h3 className="text-lg font-bold text-slate-100 group-hover:text-blue-400 transition-colors">
                  {q.title}
                </h3>
                {/* TAGS (Concept: Conditional Rendering) */}
                <div className="flex gap-2 mt-2">
                   <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded-sm font-black uppercase tracking-tighter">
                    {q.tags || "General"}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 w-full md:w-auto border-t md:border-none pt-4 md:pt-0 border-slate-800">
                {/* DIFFICULTY INDICATOR */}
                <span className={`text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full bg-slate-800/50 border ${
                  q.difficulty === "Easy" ? "text-emerald-400 border-emerald-500/20" :
                  q.difficulty === "Medium" ? "text-amber-400 border-amber-500/20" : "text-rose-400 border-rose-500/20"
                }`}>
                  {q.difficulty}
                </span>

                {/* ACTION LINKS */}
                <div className="flex items-center gap-6 ml-auto md:ml-4">
                  <a 
                    href={q.leetcode_link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-orange-400 hover:text-orange-300 font-bold text-sm transition-transform hover:scale-110"
                  >
                    LeetCode
                  </a>
                  <a 
                    href={q.youtube_link} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-red-500 hover:text-red-400 font-bold text-sm transition-transform hover:scale-110"
                  >
                    Watch Solution
                  </a>
                </div>
              </div>
            </div>
          ))}

          {/* EMPTY STATE */}
          {filtered.length === 0 && (
            <div className="text-center py-20 bg-slate-900/10 border border-dashed border-slate-800 rounded-3xl">
              <p className="text-slate-600 italic font-medium">No matching questions found in this folder.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;
