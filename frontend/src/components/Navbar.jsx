import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  // Handle user logout: Clears local storage data and redirects to Login page
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    // 'nav' is a semantic tag for navigation links; 'items-center' keeps text/button aligned
    <nav className="flex justify-between items-center bg-[#020617] p-4 text-white shadow-md">
      
      {/* Brand logo/name with bold styling */}
      <h1 className="text-xl font-bold tracking-tight italic">
        fastPrep 
      </h1>

      {/* Action button with a hover effect for better user experience (UX) */}
      <button 
        onClick={handleLogout} 
        className="bg-red-600 hover:bg-red-700 px-4 py-1.5 rounded-md text-sm transition-colors"
      >
        Logout
      </button>
      
    </nav>
  );
};

export default Navbar;
