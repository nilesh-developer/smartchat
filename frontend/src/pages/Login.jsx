import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";

import toast from "react-hot-toast";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";

function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({
      email: "",
      password: "",
    });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      try {

        setLoading(true);

        const { data } =
          await api.post(
            "/auth/login",
            form
          );

        login(data.token);

        toast.success(
          "Login successful"
        );

        const decoded =
          jwtDecode(data.token);

        if (
          decoded.role ===
          "ADMIN"
        ) {

          navigate(
            "/dashboard"
          );

        } else {

          navigate(
            "/chat"
          );

        }

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message ||
          "Login failed"
        );

      } finally {

        setLoading(false);

      }

    };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="w-full max-w-md"
      >

        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8">

          <div className="text-center mb-8">

            <div className="flex justify-center mb-4">

              <div className="p-4 rounded-2xl bg-indigo-600">
                <Building2 size={30} />
              </div>

            </div>

            <h1 className="text-3xl font-bold">
              Welcome Back
            </h1>

            <p className="text-slate-400 mt-2">
              Login to your account
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700"
            />

            <button
              disabled={loading}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500"
            >
              {loading
                ? "Logging in..."
                : "Login"}
            </button>

          </form>

          <div className="text-center mt-6">

            <Link
              to="/register"
              className="text-indigo-400"
            >
              Create Company
            </Link>

            <br />

            <Link
              to="/join-company"
              className="text-cyan-400"
            >
              Join Existing Company
            </Link>

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default Login;