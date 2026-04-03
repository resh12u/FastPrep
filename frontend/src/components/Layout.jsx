import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    // 'flex' aligns Sidebar and Main Content side-by-side
    // 'min-h-screen' ensures the background covers the full page height
    <div className="flex min-h-screen bg-[#0f172a] text-slate-200">
      
      {/* Navigation sidebar - remains fixed or static on the left */}
      <Sidebar />

      {/* 'flex-1' allows this container to grow and fill the remaining width */}
      <div className="flex-1 flex flex-col">
        
        {/* Top navigation bar */}
        <Navbar />

        {/* 'main' is semantic HTML for the core content; 'p-6' adds breathing room */}
        <main className="p-6">
          {children}
        </main>
        
      </div>
    </div>
  );
};

export default Layout;
