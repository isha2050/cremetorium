import { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import avatar_img from "/assets/images/avatar_img.png";
import logout_icon from "/assets/icons/logout_icon.svg";
import logo_img from "/logo.svg";

const Header = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userRole = localStorage.getItem("user_role");
    const userName = localStorage.getItem("user_name");
    const userId = localStorage.getItem("user_id");
    // const userPhone = localStorage.getItem("user_phone");

    if (userRole) {
      setUser({
        user_role: parseInt(userRole),
        name: userName,
        userid: userId,
        // phone: userPhone,
      });
    }
  }, []);

  const handleLogout = () => {
    // localStorage.removeItem("authToken");
    // localStorage.removeItem("user_role");
    // localStorage.removeItem("user_id");
    // localStorage.removeItem("user_name");
    // localStorage.removeItem("user_cemetry");
    // localStorage.removeItem("user_phone");
    localStorage.clear();
    navigate("/");
  };

  // Reusable link styles
  const linkClass = ({ isActive }) =>
    isActive ? "text-blue-600 font-semibold" : "hover:text-blue-600 transition";
  const getNavItems = () => {
    if (!user) return null;

    const items = [];

    if (user.user_role == 1) {
      items.push(
        <NavLink
          key="availability"
          to="/crematorium-availability"
          className={linkClass}
        >
          Crematorium Availability
        </NavLink>
      );
      items.push(
        <NavLink key="booking" to="/booking-management" className={linkClass}>
          {/* Dashboard */}
          Reports
        </NavLink>
      );
      items.push(
        <NavLink key="reports" to="/reports" className={linkClass}>
          {/* Reports */}
          Dashboard
        </NavLink>
      );
    }
    // Role 2: Show booking and release slot
    else if (user.user_role == 2) {
      items.push(
        <NavLink key="release" to="/release-slot" className={linkClass}>
          Release Slot
        </NavLink>
      );
    }
    // Role 3: Show booking only
    else if (user.user_role == 3) {
      items.push(
        <NavLink
          key="booking"
          to="/crematorium-availability"
          className={linkClass}
        >
          Booking
        </NavLink>
      );
    } else if (user.user_role == 4) {
      items.push(
        <NavLink
          key="management"
          to="/crematorium-management"
          className={linkClass}
        >
          Crematorium Management
        </NavLink>
      );
      items.push(
        <NavLink key="user" to="/user-management" className={linkClass}>
          User Management
        </NavLink>
      );
    }

    return items;
  };

  const getMobileNavItems = () => {
    if (!user) return null;

    const items = [];

    // Role 1: Show all tabs
    if (user.user_role == 1) {
      items.push(
        <NavLink
          key="dashboard"
          to="/booking-dashboard"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Dashboard
        </NavLink>
      );
      items.push(
        <NavLink
          key="booking"
          to="/crematorium-availability"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Dashboard
        </NavLink>
      );
      items.push(
        <NavLink
          key="release"
          to="/release-slot"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Release Slot
        </NavLink>
      );
      items.push(
        <NavLink
          key="release"
          to="/release-slot"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Release Slot
        </NavLink>
      );
    }
    // Role 2: Show booking and release slot
    else if (user.user_role == 2) {
      items.push(
        <NavLink
          key="booking"
          to="/crematorium-availability"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Booking
        </NavLink>
      );
      items.push(
        <NavLink
          key="release"
          to="/release-slot"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Release Slot
        </NavLink>
      );
    }
    // Role 3: Show booking only
    else if (user.user_role == 3) {
      items.push(
        <NavLink
          key="booking"
          to="/crematorium-availability"
          className={linkClass}
          onClick={() => setMenuOpen(false)}
        >
          Booking
        </NavLink>
      );
    } else if (user.user_role == 4) {
      items.push(
        <NavLink
          key="management"
          to="/crematorium-management"
          className={linkClass}
        >
          Crematorium Management
        </NavLink>
      );
      items.push(
        <NavLink key="user" to="/user-management" className={linkClass}>
          User Management
        </NavLink>
      );
    }
    return items;
  };

  return (
    <header className="sticky top-0 z-50 bg-[#3E409514]">
      {/* Top Bar */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 py-3 flex justify-between items-center">
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <img src={logo_img} alt="PMC Logo" className="h-14 w-14" />
            <div>
              <h1 className="font-bold text-gray-800 text-md sm:text-xl">
                Crematorium Monitoring System
              </h1>
              <p className="text-sm text-gray-600">
                Pune Municipal Corporation
              </p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-5">
            {user && getNavItems()}
            {user && (
              <div className="flex items-center gap-4">
                <img
                  className="w-10 h-10 rounded-full"
                  src={avatar_img}
                  alt="User"
                />
                <div className="font-medium text-black text-md">
                  {user.name || "User"}
                </div>
                <button onClick={handleLogout} className="cursor-pointer">
                  <img className="w-6 h-6" src={logout_icon} alt="Logout" />
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="hidden text-2xl"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {menuOpen && user && (
          <div className="md:hidden bg-white shadow-inner">
            <div className="flex flex-col px-4 py-3 gap-3">
              {getMobileNavItems()}
              <div className="flex items-center gap-4 mt-3 border-t pt-3">
                <img
                  className="w-10 h-10 rounded-full"
                  src={avatar_img}
                  alt="User"
                />
                <div className="font-medium text-black text-md">
                  {user.name || "User"}
                </div>
                <button
                  onClick={handleLogout}
                  className="cursor-pointer ml-auto"
                >
                  <img className="w-6 h-6" src={logout_icon} alt="Logout" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
