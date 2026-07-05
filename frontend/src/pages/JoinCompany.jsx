import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";
import toast from "react-hot-toast";

import api from "../services/api";

function JoinCompany() {

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      companyCode: "",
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

        await api.post(
          "/auth/join-company",
          form
        );

        toast.success(
          "Joined company successfully"
        );

        navigate("/");

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message ||
            "Failed to join company"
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

          <h1 className="text-3xl font-bold text-center mb-2">
            Join Company
          </h1>

          <p className="text-center text-slate-400 mb-8">
            Enter company code provided by admin
          </p>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700"
            />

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

            <input
              type="text"
              name="companyCode"
              placeholder="Company Code"
              value={form.companyCode}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700"
            />

            <button
              disabled={loading}
              className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500"
            >
              {loading
                ? "Joining..."
                : "Join Company"}
            </button>

          </form>

          <div className="text-center mt-6">

            <Link
              to="/"
              className="text-indigo-400"
            >
              Back to Login
            </Link>

          </div>

        </div>

      </motion.div>

    </div>
  );
}

export default JoinCompany;