import { useNavigate } from "react-router-dom";

// 1. Move the sub-component OUTSIDE the main component.
// This prevents React from re-creating the component function on every render.
const Card = ({ title, desc, linkText, color, action }) => (
  <div className="group bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all duration-300">
    <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">{title}</h2>
    <p className="text-slate-400 text-sm mb-5 leading-relaxed">{desc}</p>
    <button 
      onClick={action} 
      className={`${color} font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer`}
    >
      {linkText} <span>→</span>
    </button>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10">
        <h1 className="text-4xl font-black bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Welcome back! 🚀
        </h1>
        <p className="text-slate-400 mt-2">Track your progress and ace your interviews.</p>
      </header>

      <div className="grid md:grid-cols-3 gap-6">
        <Card 
          title="🎥 Video Lectures" 
          desc="Comprehensive curated lectures from top community experts."
          linkText="Open Telegram"
          color="text-blue-400"
          action={() => window.open("https://t.me/+Muo1MXnRe2plZDg1", "_blank")}
        />

        <Card 
          title="📘 Visual Notes" 
          desc="Hand-drawn concepts and quick revision cheat sheets."
          linkText="View on Notion"
          color="text-emerald-400"
          action={() => window.open("https://nebulous-bridge-385.notion.site/allcsnotes", "_blank")}
        />

        <Card 
          title="💻 DSA Practice" 
          desc="Topic-wise questions to sharpen your problem-solving."
          linkText="Start Solving"
          color="text-purple-400"
          action={() => navigate("/dsa")}
        />
      </div>
    </div>
  );
};

export default Dashboard;
