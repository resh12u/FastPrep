import { useEffect, useState, useCallback } from "react";

// --- SUB-COMPONENT (Defined outside to follow React best practices) ---
// Separating the UI for each row makes the main component easier to read and explain.
const ProblemCard = ({ q, isCompleted, onToggle }) => (
  <div className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
    isCompleted ? "bg-emerald-500/5 border-emerald-500/10 opacity-70" : "bg-slate-900 border-slate-800 hover:border-blue-500/40"
  }`}>
    <div className="flex items-center gap-4">
      <input 
        type="checkbox" checked={isCompleted} onChange={() => onToggle(q.id)}
        className="w-5 h-5 accent-emerald-500 cursor-pointer rounded" 
      />
      <div>
        <h3 className={`font-semibold ${isCompleted ? "line-through text-slate-500" : "text-slate-200"}`}>{q.title}</h3>
        <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">{q.tags}</span>
      </div>
    </div>
    
    <div className="flex items-center justify-between sm:justify-end gap-6 mt-3 sm:mt-0">
      <span className={`text-xs font-bold ${q.difficulty === "Easy" ? "text-emerald-400" : q.difficulty === "Medium" ? "text-amber-400" : "text-rose-400"}`}>
        {q.difficulty}
      </span>
      <div className="flex gap-4 text-xs font-black text-slate-500">
        <a href={q.leetcode_link} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors">LC</a>
        <a href={q.youtube_link} target="_blank" rel="noreferrer" className="hover:text-red-500 transition-colors">YT</a>
      </div>
    </div>
  </div>
);

const DSA = () => {
  const [questions, setQuestions] = useState([]);
  const [completed, setCompleted] = useState({});
  const [stats, setStats] = useState({ Easy: 0, Medium: 0, Hard: 0 });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const userId = localStorage.getItem("userId");

  // --- 1. MEMOIZED FUNCTION ---
  // useCallback prevents the function from being recreated on every render,
  // which fixes the 'missing dependency' warning in useEffect.
  const loadStats = useCallback(() => {
    fetch(`http://localhost:5000/api/stats/${userId}`)
      .then(res => res.json())
      .then(data => {
        const result = { Easy: 0, Medium: 0, Hard: 0 };
        data.forEach(d => (result[d.difficulty] = d.count));
        setStats(result);
      });
  }, [userId]);

  // --- 2. SIDE EFFECTS ---
  useEffect(() => {
    // Fetch all questions and user progress concurrently
    fetch("http://localhost:5000/api/questions")
      .then(res => res.json())
      .then(data => setQuestions(data));

    fetch(`http://localhost:5000/api/progress/${userId}`)
      .then(res => res.json())
      .then(data => {
        const map = {};
        data.forEach(p => (map[p.question_id] = true));
        setCompleted(map);
      });
      
    loadStats(); 
  }, [userId, loadStats]); // loadStats is now a stable dependency

  const toggleComplete = (id) => {
    fetch("http://localhost:5000/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: userId, question_id: id }),
    }).then(() => {
      setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
      loadStats();
    });
  };

  // Logic to filter the list based on Search text and Difficulty dropdown
  const filtered = questions.filter(q => {
    const matchesSearch = q.title.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || q.difficulty === filter;
    return matchesSearch && matchesFilter;
  });

  const totalSolved = stats.Easy + stats.Medium + stats.Hard;
  const progressPercent = questions.length > 0 ? (totalSolved / questions.length) * 100 : 0;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="mb-10">
        <h1 className="text-3xl font-black bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">DSA Tracker</h1>
        <p className="text-slate-500 text-sm">Master your coding interviews step-by-step.</p>
      </header>

      {/* Stats & Progress Card */}
      <section className="bg-slate-900 border border-slate-800 p-6 rounded-2xl mb-8">
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Progress</span>
            <div className="text-3xl font-bold">{totalSolved} / {questions.length}</div>
          </div>
          <div className="flex gap-2 text-[10px] font-bold">
            <span className="text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">{stats.Easy} Easy</span>
            <span className="text-amber-400 bg-amber-400/10 px-2 py-1 rounded">{stats.Medium} Med</span>
            <span className="text-rose-400 bg-rose-400/10 px-2 py-1 rounded">{stats.Hard} Hard</span>
          </div>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div style={{ width: `${progressPercent}%` }} className="h-full bg-blue-500 transition-all duration-500" />
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input 
          placeholder="Search..." value={search} onChange={e => setSearch(e.target.value)}
          className="flex-1 bg-slate-900 border border-slate-800 p-3 rounded-xl outline-none focus:border-blue-500"
        />
        <select value={filter} onChange={e => setFilter(e.target.value)} className="bg-slate-900 border border-slate-800 p-3 rounded-xl outline-none">
          <option value="All">All Levels</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map(q => (
          <ProblemCard key={q.id} q={q} isCompleted={!!completed[q.id]} onToggle={toggleComplete} />
        ))}
      </div>
    </div>
  );
};

export default DSA;
