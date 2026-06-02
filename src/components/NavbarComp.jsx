import {
  Button,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  useContext,
  useState,
  useEffect,
} from "react";

import { AuthContext } from "../contexts/AuthContext";
import { MdAccountCircle } from "react-icons/md";

export default function NavbarComp() {
  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleLogout() {
    const confirmCheck = window.confirm(
      "Apakah Anda yakin ingin logout?"
    );

    if (!confirmCheck) return;

    logout();
    navigate("/");
  }

  const isActive = (path) => location.pathname === path;

  // ==========================
  // ADMIN SIDEBAR
  // ==========================
  if (user && user.role === "admin") {
    return (
      <div className="fixed top-0 left-0 h-screen w-64 bg-gradient-to-b from-rose-950 via-rose-900 to-black text-white flex flex-col justify-between shadow-2xl z-50">
        <div>
          {/* Header */}
          <div className="h-24 flex items-center gap-3 px-6 border-b border-white/10">
            <img
              src="/favicon.svg"
              alt="Logo"
              className="h-10"
            />

            <div>
              <h1 className="font-black text-2xl tracking-widest">
                ISC
              </h1>

              <p className="text-xs text-emerald-400 font-semibold">
                Halo, {user.name}
              </p>
            </div>
          </div>

          {/* Menu */}
          <div className="p-4 space-y-3">
            <p className="text-xs uppercase tracking-widest text-rose-300/50 px-2">
              Main Menu
            </p>

            <Link
              to="/adminCategory"
              className={`block px-4 py-3 rounded-xl transition-all ${
                isActive("/adminCategory")
                  ? "bg-rose-700 text-white shadow-lg"
                  : "hover:bg-rose-800/50 text-rose-100"
              }`}
            >
              Categories
            </Link>

            <Link
              to="/AdminCourt"
              className={`block px-4 py-3 rounded-xl transition-all ${
                isActive("/AdminCourt")
                  ? "bg-rose-700 text-white shadow-lg"
                  : "hover:bg-rose-800/50 text-rose-100"
              }`}
            >
              Courts
            </Link>

            <Link
              to="/ConfBooking"
              className={`block px-4 py-3 rounded-xl transition-all ${
                isActive("/ConfBooking")
                  ? "bg-rose-700 text-white shadow-lg"
                  : "hover:bg-rose-800/50 text-rose-100"
              }`}
            >
              Booking & Payment
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full py-3 rounded-xl bg-rose-800 hover:bg-rose-700 transition font-semibold"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // ==========================
  // USER NAVBAR
  // ==========================
  return (
    <Navbar
      fluid
      className={`
        fixed top-0 left-0 w-full z-50
        transition-all duration-500
        backdrop-blur-xl

        ${
          scrolled
            ? "h-16 !bg-rose-900/95 shadow-2xl"
            : "h-24 !bg-gradient-to-r from-rose-950 via-red-800 to-rose-900"
        }
      `}
    >
      {/* LOGO */}
      <NavbarBrand as={Link} to="/">
        <img
          src="/favicon.svg"
          alt="ISC"
          className={`
            transition-all duration-500
            ${scrolled ? "h-8" : "h-11"}
          `}
        />

        <span
          className={`
            ml-3 text-white font-serif font-black tracking-wider
            transition-all duration-500
            ${scrolled ? "text-2xl" : "text-4xl"}
          `}
        >
          ISC
        </span>
      </NavbarBrand>

      {/* RIGHT SIDE */}
      <div className="flex md:order-2 items-center gap-3">
        {!user ? (
          <>
            <Link to="/login">
              <Button
                className="
                  rounded-full
                  px-6
                  !bg-white/10
                  border border-white/20
                  text-white
                  backdrop-blur-md
                  hover:!bg-white/20
                "
              >
                Masuk
              </Button>
            </Link>

            <Link to="/register">
              <Button
                className="
                  rounded-full
                  px-6
                  !bg-white
                  !text-rose-900
                  font-bold
                  hover:scale-105
                  transition-all
                "
              >
                Daftar
              </Button>
            </Link>
          </>
        ) : (
          <>
            <Link
              to="/Profile"
              className="hidden md:flex items-center gap-2 text-white"
            >
              <MdAccountCircle className="text-4xl" />

              <span className="font-semibold">
                {user.name}
              </span>
            </Link>

            <Button
              onClick={handleLogout}
              className="
                rounded-full
                !bg-black/30
                border border-white/20
                text-white
                backdrop-blur-md
                hover:!bg-black/50
              "
            >
              Logout
            </Button>
          </>
        )}

        <NavbarToggle />
      </div>

      {/* MENU */}
      <NavbarCollapse>
        <NavbarLink
          as={Link}
          to="/"
          className={`
            font-semibold transition-all

            ${
              isActive("/")
                ? "text-white border-b-2 border-white"
                : "text-rose-100 hover:text-white"
            }
          `}
        >
          Home
        </NavbarLink>

        <NavbarLink
          as={Link}
          to="/category"
          className={`
            font-semibold transition-all

            ${
              isActive("/category")
                ? "text-white border-b-2 border-white"
                : "text-rose-100 hover:text-white"
            }
          `}
        >
          Sewa Lapangan
        </NavbarLink>

        <NavbarLink
          as={Link}
          to="/RiwayatTransaksi"
          className={`
            font-semibold transition-all

            ${
              isActive("/RiwayatTransaksi")
                ? "text-white border-b-2 border-white"
                : "text-rose-100 hover:text-white"
            }
          `}
        >
          Riwayat Transaksi
        </NavbarLink>
      </NavbarCollapse>
    </Navbar>
  );
}