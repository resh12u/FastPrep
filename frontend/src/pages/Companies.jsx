import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import logos from "../data/companyLogos";

const Companies = () => {
  // --- CONCEPT: STATE SYNCHRONIZATION ---
  // 'companies' holds the data from the database.
  // 'search' handles the real-time text input from the user.
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // --- CONCEPT: API CONSUMPTION (useEffect) ---
  // This hook runs once when the component "mounts" (appears on screen).
  // It fetches the list of companies and their question counts from our Express server.
  useEffect(() => {
    fetch("http://localhost:5000/api/companies")
      .then((res) => res.json())
      .then((data) => setCompanies(data))
      .catch((err) => console.error("Error fetching companies:", err));
  }, []);

  // --- CONCEPT: DATA TRANSFORMATION (Filtering) ---
  // Instead of modifying the original 'companies' state, we create a 'filtered' 
  // variable on every render. This is more efficient and prevents data loss.
  const filtered = companies.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* HEADER SECTION */}
        <header className="mb-10">
          <h1 className="text-4xl font-black text-white bg-linear-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Company Archives
          </h1>
          <p className="text-slate-500 mt-2 font-medium">Browse questions curated by top tech giants.</p>
        </header>

        {/* SEARCH BAR (Concept: Controlled Input) */}
        <div className="relative mb-12">
          <input
            type="text"
            placeholder="Search for a company (e.g. Google, Amazon)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900/50 border border-slate-800 p-4 pl-12 rounded-2xl outline-hidden focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-600 shadow-xl"
          />
          {/* Search Icon Placeholder */}
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 text-xl">🔍</span>
        </div>

        {/* GRID LAYOUT (Concept: Responsive Design) */}
        {/* We use md:grid-cols-3 to show 3 items on laptop and 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((c) => (
            <div
              key={c.id}
              // --- CONCEPT: PROGRAMMATIC NAVIGATION ---
              // When clicked, we tell React Router to change the URL to the specific ID
              onClick={() => navigate(`/company/${c.id}`)}
              className="group bg-slate-900 border border-slate-800 p-6 rounded-3xl cursor-pointer hover:border-blue-500/50 hover:scale-[1.03] transition-all duration-300 shadow-lg hover:shadow-blue-500/10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                  {/* LOGO (Concept: Dynamic Assets) */}
                  <div className="w-14 h-14 bg-white p-2 rounded-2xl flex items-center justify-center shadow-inner">
                    <img
                      src={logos[c.name] || "https://placeholder.com"}
                      alt={c.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {c.name}
                    </h2>
                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mt-1">
                      {c.count} Questions
                    </p>
                  </div>
                </div>

                {/* Arrow Icon with animation */}
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-all">
                  <span className="text-lg">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE (Concept: Conditional Rendering) */}
        {filtered.length === 0 && (
          <div className="text-center py-20 bg-slate-900/20 rounded-3xl border border-dashed border-slate-800">
            <p className="text-slate-600 font-medium text-lg italic">
              No companies match your search criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Companies;
