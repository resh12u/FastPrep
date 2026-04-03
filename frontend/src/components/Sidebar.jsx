import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  // 'useLocation' helps us identify the current URL path for active styling
  const { pathname } = useLocation();

  // Helper function to apply styles based on whether a link is currently active
  const linkStyle = (path) => `
    flex items-center p-2 rounded-lg transition-all duration-200
    ${pathname === path ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}
  `;

  return (
    // 'sticky' keeps the sidebar visible while scrolling; 'border-r' adds a clean divider
    <aside className="w-64 h-screen sticky top-0 bg-[#020617] p-6 border-r border-slate-800">
      
      {/* Brand Heading - 'tracking-wider' gives it a modern, spaced-out look */}
      <h2 className="text-2xl font-black text-white mb-10 tracking-wider">
        FAST<span className="text-blue-500">PREP</span>
      </h2>

      {/* Navigation Links - 'space-y-2' creates consistent vertical gaps */}
      <nav className="flex flex-col space-y-2 font-medium">
        <Link to="/" className={linkStyle("/")}>Dashboard</Link>
        <Link to="/dsa" className={linkStyle("/dsa")}>DSA Sheet</Link>
        <Link to="/companies" className={linkStyle("/companies")}>Company Questions</Link>
        <Link to="/interview" className={linkStyle("/interview")}>Interviews</Link>
      </nav>
      
    </aside>
  );
};

export default Sidebar;
