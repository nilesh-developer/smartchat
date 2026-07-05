import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { motion } from "framer-motion";
import { Building2 } from "lucide-react";
import toast from "react-hot-toast";

import api from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      companyName: "",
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
            "/auth/register",
            form
          );

        localStorage.setItem(
          "token",
          data.token
        );

        toast.success(
          "Registration successful"
        );

        navigate("/dashboard");

      } catch (error) {

        toast.error(
          error.response?.data
            ?.message ||
            "Registration failed"
        );

      } finally {

        setLoading(false);

      }

    };

  return (

    <div
      className="
      min-h-screen
      bg-slate-950
      relative
      overflow-hidden
      flex
      items-center
      justify-center
      px-4
    "
    >

      {/* Animated blobs */}

      <div
        className="
        absolute
        w-96
        h-96
        bg-indigo-500/20
        rounded-full
        blur-3xl
        top-0
        left-0
        animate-pulse
      "
      />

      <div
        className="
        absolute
        w-96
        h-96
        bg-cyan-500/20
        rounded-full
        blur-3xl
        bottom-0
        right-0
        animate-pulse
      "
      />

      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.5,
        }}
        className="
        w-full
        max-w-md
      "
      >

        <div
          className="
          backdrop-blur-xl
          bg-white/10
          border
          border-white/10
          rounded-3xl
          shadow-2xl
          p-8
        "
        >

          <div
            className="
            flex
            flex-col
            items-center
            mb-8
          "
          >

            <div
              className="
              p-4
              rounded-2xl
              bg-indigo-600
              mb-4
            "
            >
              <Building2 size={30} />
            </div>

            <h1
              className="
              text-3xl
              font-bold
              text-white
            "
            >
              Create Company
            </h1>

            <p
              className="
              text-slate-400
              mt-2
            "
            >
              Start your AI Knowledge Base
            </p>

          </div>

          <form
            onSubmit={
              handleSubmit
            }
            className="
            space-y-4
          "
          >

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={
                handleChange
              }
              required
              className="
              w-full
              px-4
              py-3
              rounded-xl
              bg-slate-900/50
              border
              border-slate-700
              text-white
              outline-none
              focus:border-indigo-500
            "
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={
                handleChange
              }
              required
              className="
              w-full
              px-4
              py-3
              rounded-xl
              bg-slate-900/50
              border
              border-slate-700
              text-white
              outline-none
              focus:border-indigo-500
            "
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={
                handleChange
              }
              required
              className="
              w-full
              px-4
              py-3
              rounded-xl
              bg-slate-900/50
              border
              border-slate-700
              text-white
              outline-none
              focus:border-indigo-500
            "
            />

            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              value={
                form.companyName
              }
              onChange={
                handleChange
              }
              required
              className="
              w-full
              px-4
              py-3
              rounded-xl
              bg-slate-900/50
              border
              border-slate-700
              text-white
              outline-none
              focus:border-indigo-500
            "
            />

            <button
              disabled={loading}
              className="
              w-full
              py-3
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-500
              transition
              font-semibold
            "
            >

              {loading
                ? "Creating..."
                : "Create Company"}

            </button>

          </form>

          <p
            className="
            text-center
            text-slate-400
            mt-6
          "
          >

            Already have an account?

            <Link
              to="/"
              className="
              text-indigo-400
              ml-2
            "
            >
              Login
            </Link>

          </p>

        </div>

      </motion.div>

    </div>

  );
}

export default Register;