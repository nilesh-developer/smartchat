import {
  useEffect,
  useState,
} from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";
import toast from "react-hot-toast";

import {
  Building2,
  Copy,
  Save,
  Lock,
} from "lucide-react";

import {
  useAuth,
} from "../context/AuthContext";

function Settings() {
  const { user } = useAuth();
  const [company, setCompany] =
    useState(null);

  const [name, setName] =
    useState("");

  const [
    currentPassword,
    setCurrentPassword,
  ] = useState("");

  const [
    newPassword,
    setNewPassword,
  ] = useState("");

  const [
    confirmPassword,
    setConfirmPassword,
  ] = useState("");

  const fetchCompany =
    async () => {
      try {
        const { data } =
          await api.get(
            "/settings/company"
          );

        setCompany(data);
        setName(data.name);
      } catch {
        toast.error(
          "Failed to load company"
        );
      }
    };

  useEffect(() => {
    fetchCompany();
  }, []);

  const saveCompany =
    async () => {
      try {
        const { data } =
          await api.put(
            "/settings/company",
            {
              name,
            }
          );

        setCompany(data);

        toast.success(
          "Company updated"
        );
      } catch {
        toast.error(
          "Update failed"
        );
      }
    };

  const changePassword =
    async () => {
      if (
        !currentPassword ||
        !newPassword ||
        !confirmPassword
      ) {
        return toast.error(
          "Please fill all fields"
        );
      }

      if (
        newPassword.length < 6
      ) {
        return toast.error(
          "Password must be at least 6 characters"
        );
      }

      if (
        newPassword !==
        confirmPassword
      ) {
        return toast.error(
          "Passwords do not match"
        );
      }

      try {
        await api.put(
          "/auth/change-password",
          {
            currentPassword,
            newPassword,
          }
        );

        toast.success(
          "Password updated successfully"
        );

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } catch (error) {
        toast.error(
          error?.response?.data
            ?.message ||
          "Failed to update password"
        );
      }
    };

  if (!company) {
    return (
      <DashboardLayout>
        <div className="p-6">
          Loading...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <h1
        className="
        text-3xl
        font-bold
        mb-8
      "
      >
        Settings
      </h1>

      {/* Company Information */}
    {user?.role === "ADMIN" && (
      <div
        className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
        mb-8
      "
      >
        <div
          className="
          flex
          items-center
          gap-3
          mb-8
        "
        >
          <Building2 />

          <h2
            className="
            text-xl
            font-semibold
          "
          >
            Company Information
          </h2>
        </div>

        <div className="mb-6">
          <label
            className="
            block
            mb-2
            text-slate-400
          "
          >
            Company Name
          </label>

          <input
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
            className="
            w-full
            p-3
            rounded-xl
            bg-slate-800
            border
            border-slate-700
          "
          />
        </div>

        {
          user?.role ===
          "ADMIN" && (

            <div className="mb-6">

              <label
                className="
        block
        mb-2
        text-slate-400
      "
              >
                Company Code
              </label>

              <div
                className="
        flex
        gap-3
      "
              >

                <input
                  readOnly
                  value={
                    company.companyCode
                  }
                  className="
          flex-1
          p-3
          rounded-xl
          bg-slate-800
          border
          border-slate-700
        "
                />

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
          rounded-xl
          bg-indigo-600
        "
                >
                  <Copy size={18} />
                </button>

              </div>

            </div>

          )
        }

        <div className="mb-8">
          <label
            className="
            block
            mb-2
            text-slate-400
          "
          >
            Created
          </label>

          <p>
            {new Date(
              company.createdAt
            ).toLocaleDateString()}
          </p>
        </div>

        <button
          onClick={saveCompany}
          className="
          flex
          items-center
          gap-2
          px-5
          py-3
          rounded-xl
          bg-indigo-600
          hover:bg-indigo-700
        "
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>
    )}
      {/* Security */}

      <div
        className="
        bg-slate-900
        border
        border-slate-800
        rounded-3xl
        p-8
      "
      >
        <div
          className="
          flex
          items-center
          gap-3
          mb-8
        "
        >
          <Lock />

          <h2
            className="
            text-xl
            font-semibold
          "
          >
            Security
          </h2>
        </div>

        <div className="space-y-4">
          <input
            type="password"
            placeholder="Current Password"
            value={
              currentPassword
            }
            onChange={(e) =>
              setCurrentPassword(
                e.target.value
              )
            }
            className="
            w-full
            p-3
            rounded-xl
            bg-slate-800
            border
            border-slate-700
          "
          />

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(
                e.target.value
              )
            }
            className="
            w-full
            p-3
            rounded-xl
            bg-slate-800
            border
            border-slate-700
          "
          />

          <input
            type="password"
            placeholder="Confirm New Password"
            value={
              confirmPassword
            }
            onChange={(e) =>
              setConfirmPassword(
                e.target.value
              )
            }
            className="
            w-full
            p-3
            rounded-xl
            bg-slate-800
            border
            border-slate-700
          "
          />

          <button
            onClick={
              changePassword
            }
            className="
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-xl
            bg-indigo-600
            hover:bg-indigo-700
          "
          >
            <Lock size={18} />
            Update Password
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default Settings;