import {
  Menu,
  User,
  Settings,
  LogOut,
} from "lucide-react";

import {
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import {
  useAuth,
} from "../context/AuthContext";

function Navbar({
  setSidebarOpen,
}) {

  const [open, setOpen] =
    useState(false);

  const navigate =
    useNavigate();

  const { user, logout } =
    useAuth();

  return (

    <header
      className="
      h-16
      px-4
      border-b
      border-slate-800
      bg-slate-900
      flex
      items-center
      justify-between
      sticky
      top-0
      z-40
    "
    >

      {/* Mobile Menu */}

      <button
        onClick={() =>
          setSidebarOpen(true)
        }
        className="
        md:hidden
      "
      >
        <Menu />
      </button>

      {/* Logo */}

      <h1
        className="
        font-bold
        text-lg
      "
      >
        KB AI
      </h1>

      {/* User Menu */}

      <div className="relative">

        <button
          onClick={() =>
            setOpen(!open)
          }
          className="
    flex
    items-center
    gap-2
    px-3
    py-2
    rounded-xl
    hover:bg-slate-800
  "
        >

          <div
            className="
      w-8
      h-8
      rounded-full
      bg-indigo-600
      flex
      items-center
      justify-center
    "
          >
            <User size={16} />
          </div>

          <span
            className="
      hidden
      sm:block
      font-medium
    "
          >
            {user?.name}
          </span>

        </button>

        {open && (

          <div
            className="
              absolute
              right-0
              top-14
              w-56
              bg-slate-900
              border
              border-slate-700
              rounded-2xl
              overflow-hidden
              shadow-xl
            "
          >

            <div
              className="
  px-4
  py-3
  border-b
  border-slate-800
"
            >

              <p
                className="
    font-semibold
  "
              >
                {user?.name}
              </p>

              <p
                className="
    text-sm
    text-slate-400
  "
              >
                {user?.email}
              </p>

            </div>

            <button
              onClick={() =>
                navigate(
                  "/settings"
                )
              }
              className="
              w-full
              px-4
              py-3
              text-left
              hover:bg-slate-800
            "
            >
              Settings
            </button>

            <button
              onClick={() => {

                logout();

                navigate("/");

              }}
              className="
              w-full
              px-4
              py-3
              text-left
              hover:bg-slate-800
            "
            >
              Logout
            </button>

          </div>

        )}

      </div>

    </header>

  );
}

export default Navbar;