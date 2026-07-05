import { useState, useEffect } from "react";
import DashboardLayout from "../layouts/DashboardLayout";

import api from "../services/api";
import toast from "react-hot-toast";

function Dashboard() {

  const [company,
    setCompany] =
    useState(null);

  const [stats, setStats] =
    useState({
      documents: 0,
      chats: 0,
      users: 0,
    });

  useEffect(() => {

    api
      .get("/auth/company")
      .then(
        (res) =>
          setCompany(
            res.data
          )
      );

    api
      .get("/dashboard/stats")
      .then(
        (res) =>
          setStats(
            res.data
          )
      )
      .catch(() =>
        toast.error(
          "Failed to load stats"
        )
      );

  }, []);

  return (

    <DashboardLayout>

      <h1
        className="
        text-3xl
        font-bold
        mb-8
        "
      >
        Welcome Back 👋
      </h1>

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
      "
      >

        <div
          className="
          bg-slate-900
          rounded-2xl
          p-6
          border
          border-slate-800
        "
        >
          <h3
            className="
            text-slate-400
          "
          >
            Documents
          </h3>

          <p
            className=" text-4xl font-bold mt-4"
          >
            {stats.documents}
          </p>
        </div>

        <div
          className="
          bg-slate-900
          rounded-2xl
          p-6
          border
          border-slate-800
        "
        >
          <h3
            className="
            text-slate-400
          "
          >
            Chats
          </h3>

          <p
            className="
  text-4xl
  font-bold
  mt-4
"
          >
            {stats.chats}
          </p>
        </div>

        <div
          className="
          bg-slate-900
          rounded-2xl
          p-6
          border
          border-slate-800
        "
        >
          <h3
            className="
            text-slate-400
          "
          >
            Team Members
          </h3>

          <p
            className="
  text-4xl
  font-bold
  mt-4
"
          >
            {stats.users}
          </p>
        </div>

      </div>

      {
        company && (

          <div
            className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
      mt-6
    "
          >

            <h3
              className="
        text-slate-400
      "
            >
              Company Code
            </h3>

            <div
              className="
        flex
        justify-between
        items-center
        mt-4
      "
            >

              <p
                className="
          text-2xl
          font-bold
        "
              >
                {
                  company.companyCode
                }
              </p>

              <button
                onClick={() => {

                  navigator
                    .clipboard
                    .writeText(
                      company.companyCode
                    );

                  toast.success(
                    "Copied"
                  );

                }}
                className="
          px-4
          py-2
          rounded-lg
          bg-indigo-600
        "
              >
                Copy
              </button>

            </div>

          </div>

        )
      }

    </DashboardLayout>

  );
}

export default Dashboard;