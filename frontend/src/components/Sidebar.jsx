import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  LogOut,
  Users
} from "lucide-react";
import {
  Settings as SettingsIcon
} from "lucide-react";

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}) {

  const { logout, user } = useAuth();

  return (
    <>
      {/* Overlay */}

      {sidebarOpen && (

        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="
      fixed
      inset-0
      bg-black/50
      z-40
      md:hidden
    "
        />

      )}

      <aside
        className={`
      fixed
      md:static
      top-0
      left-0
      z-50
      h-screen
      w-64
      bg-slate-900
      border-r
      border-slate-800
      transition-transform
      duration-300

      ${sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
          }

      md:translate-x-0
    `}
      >

        <div>

          <div className="p-6">

            <h1
              className="
            text-2xl
            font-bold
            text-indigo-400
          "
            >
              AI KB
            </h1>

          </div>

          <nav className="px-4">
            {
              user?.role === "ADMIN" && (
                <Link
                  to="/dashboard"
                  className="
            flex
            items-center
            gap-3
            p-3
            rounded-xl
            hover:bg-slate-800
            mb-2
          "
                >
                  <LayoutDashboard size={20} />
                  Dashboard
                </Link>
              )}
            {
              user?.role ===
              "ADMIN" && (

                <Link
                  to="/documents"
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 mb-2"
                >
                  <FileText size={20} />
                  Documents
                </Link>

              )
            }
            {
              user?.role === "ADMIN" && (
                <Link
                  to="/team"
                  className=" flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800 mb-2"
                >
                  <Users size={20} />
                  Team
                </Link>
              )
            }
            <Link
              to="/chat"
              className="
            flex
            items-center
            gap-3
            p-3
            rounded-xl
            hover:bg-slate-800
          "
            >
              <MessageSquare size={20} />
              Chat
            </Link>


            <Link
              to="/settings"
              className="flex items-center gap-3 p-3 rounded-xl mt-2 hover:bg-slate-800 mb-2"
            >
              <SettingsIcon size={20} />
              Settings
            </Link>
          </nav>

        </div>

        <div className="p-4">

          <button
            onClick={logout}
            className="
          w-full
          flex
          items-center
          gap-3
          p-3
          rounded-xl
          bg-red-500/20
          hover:bg-red-500/30
        "
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>

      </aside>
    </>
  );
}

export default Sidebar;