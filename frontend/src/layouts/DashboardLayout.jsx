import { useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DashboardLayout({
  children,
}) {

  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  return (
    <div
      className="
      min-h-screen
      bg-slate-950
      text-white
      flex
    "
    >

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex-1 flex flex-col">

        <Navbar
          setSidebarOpen={setSidebarOpen}
        />

        <main
          className="
          flex-1
          overflow-auto
          p-4
          md:p-8
        "
        >
          {children}
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;