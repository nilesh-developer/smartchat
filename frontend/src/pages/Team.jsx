import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";

import api from "../services/api";

import toast from "react-hot-toast";

import {
  Users,
  Trash2,
  Shield,
  User,
} from "lucide-react";

function Team() {

  const [users, setUsers] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const fetchUsers =
    async () => {

      try {

        const { data } =
          await api.get(
            "/users"
          );

        setUsers(data);

      } catch {

        toast.error(
          "Failed to load team"
        );

      } finally {

        setLoading(false);

      }

    };

  useEffect(() => {

    fetchUsers();

  }, []);

  const deleteUser =
    async (userId) => {

      const confirmed =
        window.confirm(
          "Remove employee?"
        );

      if (!confirmed) return;

      try {

        await api.delete(
          `/users/${userId}`
        );

        setUsers(
          (prev) =>
            prev.filter(
              (user) =>
                user._id !==
                userId
            )
        );

        toast.success(
          "Employee removed"
        );

      } catch (error) {

        toast.error(
          error?.response?.data
            ?.message ||
          "Delete failed"
        );

      }

    };

  return (

    <DashboardLayout>

      <div
        className="
  flex
  flex-col
  md:flex-row
  md:items-center
  md:justify-between
  gap-4
  mb-6
"
      >

        <div>

          <h1
            className="
            text-2xl md:text-3xl
            font-bold
          "
          >
            Team Members
          </h1>

          <p
            className="
            text-slate-400
            mt-2
          "
          >
            Manage company users
          </p>

        </div>

        <div
          className="
          flex
          items-center
          gap-2
          bg-slate-900
          border
          border-slate-800
          px-4
          py-3
          rounded-xl
        "
        >

          <Users size={18} />

          <span>
            {users.length} Members
          </span>

        </div>

      </div>

      <div
        className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        overflow-hidden
      "
      >

        {loading ? (

          <div
            className="
            p-10
            text-center
          "
          >
            Loading...
          </div>

        ) : users.length === 0 ? (

          <div
            className="
            p-10
            text-center
            text-slate-400
          "
          >
            No users found
          </div>

        ) : (

          <>
            {/* Desktop Table */}

            <div className="hidden md:block overflow-x-auto">

              <table className="w-full">

                <thead>

                  <tr
                    className="
          border-b
          border-slate-800
        "
                  >

                    <th className="p-5 text-left">
                      User
                    </th>

                    <th className="p-5 text-left">
                      Email
                    </th>

                    <th className="p-5 text-left">
                      Role
                    </th>

                    <th className="p-5 text-left">
                      Joined
                    </th>

                    <th className="p-5 text-left">
                      Action
                    </th>

                  </tr>

                </thead>

                <tbody>

                  {users.map((user) => (

                    <tr
                      key={user._id}
                      className="
            border-b
            border-slate-800
          "
                    >

                      <td className="p-5">

                        <div
                          className="
                flex
                items-center
                gap-3
              "
                        >

                          <div
                            className="
                  w-10
                  h-10
                  rounded-full
                  bg-indigo-600
                  flex
                  items-center
                  justify-center
                "
                          >
                            <User size={18} />
                          </div>

                          {user.name}

                        </div>

                      </td>

                      <td className="p-5">
                        {user.email}
                      </td>

                      <td className="p-5">

                        <span
                          className={`
                  px-3
                  py-1
                  rounded-full
                  text-sm
                  flex
                  items-center
                  gap-2
                  w-fit
                  ${user.role ===
                              "ADMIN"
                              ? "bg-indigo-500/20 text-indigo-400"
                              : "bg-slate-700 text-slate-300"
                            }
                `}
                        >

                          {user.role ===
                            "ADMIN" && (
                              <Shield size={14} />
                            )}

                          {user.role}

                        </span>

                      </td>

                      <td className="p-5">

                        {new Date(
                          user.createdAt
                        ).toLocaleDateString()}

                      </td>

                      <td className="p-5">

                        {user.role !==
                          "ADMIN" ? (

                          <button
                            onClick={() =>
                              deleteUser(
                                user._id
                              )
                            }
                            className="
                  p-2
                  rounded-lg
                  hover:bg-red-500/20
                "
                          >
                            <Trash2
                              size={18}
                              className="
                    text-red-400
                  "
                            />
                          </button>

                        ) : (

                          <span
                            className="
                  text-slate-500
                  text-sm
                "
                          >
                            Protected
                          </span>

                        )}

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* Mobile Cards */}

            <div
              className="
    md:hidden
    p-4
    space-y-4
  "
            >

              {users.map((user) => (

                <div
                  key={user._id}
                  className="
        bg-slate-800
        border
        border-slate-700
        rounded-2xl
        p-4
      "
                >

                  <div
                    className="
          flex
          items-center
          gap-3
          mb-4
        "
                  >

                    <div
                      className="
            w-12
            h-12
            rounded-full
            bg-indigo-600
            flex
            items-center
            justify-center
          "
                    >
                      <User size={20} />
                    </div>

                    <div className="min-w-0">

                      <h3
                        className="
              font-semibold
              truncate
            "
                      >
                        {user.name}
                      </h3>

                      <p
                        className="
              text-sm
              text-slate-400
              break-all
            "
                      >
                        {user.email}
                      </p>

                    </div>

                  </div>

                  <div
                    className="
          flex
          justify-between
          items-center
          mb-3
        "
                  >

                    <span
                      className={`
              px-3
              py-1
              rounded-full
              text-xs
              flex
              items-center
              gap-2
              ${user.role ===
                          "ADMIN"
                          ? "bg-indigo-500/20 text-indigo-400"
                          : "bg-slate-700 text-slate-300"
                        }
            `}
                    >

                      {user.role ===
                        "ADMIN" && (
                          <Shield size={12} />
                        )}

                      {user.role}

                    </span>

                    <span
                      className="
            text-sm
            text-slate-400
          "
                    >
                      {new Date(
                        user.createdAt
                      ).toLocaleDateString()}
                    </span>

                  </div>

                  <div
                    className="
          flex
          justify-end
        "
                  >

                    {user.role !==
                      "ADMIN" ? (

                      <button
                        onClick={() =>
                          deleteUser(
                            user._id
                          )
                        }
                        className="
              px-3
              py-2
              rounded-xl
              bg-red-500/20
              text-red-400
            "
                      >
                        Remove
                      </button>

                    ) : (

                      <span
                        className="
              text-slate-500
              text-sm
            "
                      >
                        Protected
                      </span>

                    )}

                  </div>

                </div>

              ))}

            </div>
          </>

        )}

      </div>

    </DashboardLayout>

  );
}

export default Team;