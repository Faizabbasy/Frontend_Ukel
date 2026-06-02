import { Link, useNavigate, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { FaThList, FaDribbble, FaClipboardList, FaSignOutAlt, FaUserShield } from "react-icons/fa";

export default function SidebarAdmin() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    const confirmLogout = window.confirm("Abang yakin ingin keluar?");
    if (!confirmLogout) return;
    logout();
    navigate('/');
  }

  // Fungsi pembantu untuk menandai menu yang sedang aktif/buka
  const isActive = (path) => location.pathname === path;

  // Jika bukan admin, sidebar tidak perlu muncul
  if (!user || user.role !== "admin") return null;

  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-slate-900 text-slate-300 flex flex-col justify-between border-r border-slate-800 z-40 shadow-xl">
      <div>
        {/* Header/Logo Sidebar */}
        <div className="h-20 flex items-center px-6 gap-3 border-b border-slate-800 bg-slate-950">
          <img src="/favicon.svg" className="h-8" alt="Logo" />
          <div>
            <h1 className="text-xl font-black text-white font-serif tracking-wider">ISC ADMIN</h1>
            <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold uppercase tracking-widest mt-0.5">
              <FaUserShield className="text-xs" />
              <span>{user.name}</span>
            </div>
          </div>
        </div>

        {/* Menu Navigasi */}
        <div className="p-4 flex flex-col gap-1.5">
          <p className="px-3 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Manajemen Lapangan</p>
          
          <Link 
            to="/adminCategory" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              isActive("/adminCategory") 
                ? "bg-[#8A051C] text-white shadow-md shadow-red-900/20" 
                : "hover:bg-slate-800 hover:text-slate-100"
            }`}
          >
            <FaThList className="text-base" />
            <span>Categories</span>
          </Link>

          <Link 
            to="/AdminCourt" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              isActive("/AdminCourt") 
                ? "bg-[#8A051C] text-white shadow-md shadow-red-900/20" 
                : "hover:bg-slate-800 hover:text-slate-100"
            }`}
          >
            <FaDribbble className="text-base" />
            <span>Courts</span>
          </Link>

          <Link 
            to="/ConfBooking" 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              isActive("/ConfBooking") 
                ? "bg-[#8A051C] text-white shadow-md shadow-red-900/20" 
                : "hover:bg-slate-800 hover:text-slate-100"
            }`}
          >
            <FaClipboardList className="text-base" />
            <span>Booking & Payment</span>
          </Link>
        </div>
      </div>

      {/* Bagian Bawah / Tombol Keluar */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/40">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-slate-800 text-red-400 hover:bg-red-950/40 hover:text-red-300 py-3 rounded-xl text-sm font-bold transition-all border border-slate-700/50 hover:border-red-900/30"
        >
          <FaSignOutAlt />
          <span>Keluar Aplikasi</span>
        </button>
      </div>
    </div>
  );
}