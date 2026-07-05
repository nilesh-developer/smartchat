import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Users,
  Clock,
  FileText,
  Shield,
  Check,
  MessageSquare,
} from "lucide-react";

function Landing() {
  const features = [
    {
      icon: Users,
      title: "Reduce HR Workload",
      description:
        "Answer common employee questions without HR intervention.",
    },
    {
      icon: Clock,
      title: "24/7 Employee Support",
      description:
        "Employees get answers anytime they need them.",
    },
    {
      icon: FileText,
      title: "Centralized Policies",
      description:
        "Keep HR policies, leave rules, and onboarding documents in one place.",
    },
    {
      icon: MessageSquare,
      title: "Instant Answers",
      description:
        "Employees find information in seconds instead of waiting for HR.",
    },
    {
      icon: Users,
      title: "Faster Onboarding",
      description:
        "Help new employees understand policies quickly.",
    },
    {
      icon: Shield,
      title: "Secure Access",
      description:
        "Only authorized employees can access company information.",
    },
  ];

  const plans = [
    {
      name: "Free Trial",
      price: "₹0",
      subtitle: "7 Days Free",
      features: [
        "Up to 5 Employees",
        "HR Knowledge Base",
        "Employee Chat",
        "Document Upload",
      ],
    },
    {
      name: "Business",
      price: "₹499",
      subtitle: "Per Month",
      popular: true,
      features: [
        "Up to 15 Employees",
        "Unlimited Questions",
        "Document Management",
        "Priority Support",
      ],
    },
    {
      name: "Enterprise",
      price: "Custom",
      subtitle: "Contact Sales",
      features: [
        "Unlimited Employees",
        "Dedicated Support",
        "Custom Requirements",
        "Advanced Security",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}

      <nav className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/90 backdrop-blur">

        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          <h1 className="text-xl font-bold">
            HR Assist
          </h1>

          <div className="hidden md:flex items-center gap-8">

            <a href="#features">
              Features
            </a>

            <a href="#pricing">
              Pricing
            </a>

          </div>

          <div className="flex items-center gap-3">

            <Link
              to="/login"
              className="text-slate-300"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="
              px-5
              py-2
              rounded-xl
              bg-indigo-600
              hover:bg-indigo-500
            "
            >
              Start Free Trial
            </Link>

          </div>

        </div>

      </nav>

      {/* Hero */}

      <section className="py-24 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
          >

            <span
              className="
              inline-block
              px-4
              py-2
              rounded-full
              bg-indigo-600/20
              text-indigo-400
              mb-6
            "
            >
              HR Helpdesk Assistant
            </span>

            <h1
              className="
              text-5xl
              md:text-6xl
              font-bold
              leading-tight
            "
            >
              Let Employees Get HR Answers Instantly
            </h1>

            <p
              className="
              mt-6
              text-lg
              text-slate-400
            "
            >
              Upload HR policies, leave rules,
              onboarding guides, and employee handbooks.

              Employees can find answers instantly
              without repeatedly contacting HR.
            </p>

            <div
              className="
              mt-8
              flex
              flex-col
              sm:flex-row
              gap-4
            "
            >

              <Link
                to="/register"
                className="
                px-6
                py-4
                rounded-xl
                bg-indigo-600
                text-center
                hover:bg-indigo-500
              "
              >
                Start Free Trial
              </Link>

              <Link
                to="/login"
                className="
                px-6
                py-4
                rounded-xl
                border
                border-slate-700
                text-center
              "
              >
                Login
              </Link>

            </div>

          </motion.div>

          {/* Chat Preview */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            className="
            bg-slate-900
            border
            border-slate-800
            rounded-3xl
            p-6
            space-y-4
          "
          >

            <div className="bg-slate-800 p-4 rounded-xl">
              👤 How many casual leaves do I get?
            </div>

            <div className="bg-indigo-600/20 p-4 rounded-xl">
              Employees are entitled to 12 casual
              leaves per year according to company policy.
            </div>

            <div className="bg-slate-800 p-4 rounded-xl">
              👤 What is the notice period?
            </div>

            <div className="bg-indigo-600/20 p-4 rounded-xl">
              The standard notice period is 60 days.
            </div>

          </motion.div>

        </div>

      </section>

      {/* Problem */}

      <section className="py-20 px-6">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Stop Answering The Same HR Questions Every Day
          </h2>

          <p className="text-slate-400 text-lg">
            Leave policies, notice periods,
            reimbursement processes,
            attendance rules and onboarding steps.

            Employees ask these questions repeatedly.
            Let them find answers instantly.
          </p>

        </div>

      </section>

      {/* Features */}

      <section
        id="features"
        className="py-20 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why HR Teams Love It
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {features.map((feature) => {

              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="
                  bg-slate-900
                  border
                  border-slate-800
                  rounded-2xl
                  p-6
                "
                >

                  <Icon
                    size={28}
                    className="text-indigo-400 mb-4"
                  />

                  <h3 className="text-xl font-semibold mb-2">
                    {feature.title}
                  </h3>

                  <p className="text-slate-400">
                    {feature.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* Questions */}

      <section className="py-20 px-6">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Common Employee Questions
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {[
              "How many leaves do I get?",
              "What is the notice period?",
              "How do I apply for leave?",
              "What are the company holidays?",
              "How does reimbursement work?",
              "What is the work-from-home policy?",
            ].map((question) => (

              <div
                key={question}
                className="
                bg-slate-900
                border
                border-slate-800
                rounded-2xl
                p-5
              "
              >
                {question}
              </div>

            ))}

          </div>

        </div>

      </section>

      {/* Pricing */}

      <section
        id="pricing"
        className="py-20 px-6"
      >

        <div className="max-w-7xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-12">
            Simple Pricing
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">

            {plans.map((plan) => (

              <div
                key={plan.name}
                className={`
                relative
                rounded-3xl
                border
                p-8
                ${
                  plan.popular
                    ? "border-indigo-500"
                    : "border-slate-800"
                }
              `}
              >

                {plan.popular && (

                  <span
                    className="
                    absolute
                    top-4
                    right-4
                    px-3
                    py-1
                    rounded-full
                    bg-indigo-600
                    text-sm
                  "
                  >
                    Most Popular
                  </span>

                )}

                <h3 className="text-2xl font-bold">
                  {plan.name}
                </h3>

                <div className="mt-4">

                  <span className="text-5xl font-bold">
                    {plan.price}
                  </span>

                </div>

                <p className="mt-2 text-slate-400">
                  {plan.subtitle}
                </p>

                <div className="mt-8 space-y-4">

                  {plan.features.map(
                    (feature) => (

                      <div
                        key={feature}
                        className="
                        flex
                        items-center
                        gap-3
                      "
                      >

                        <Check
                          size={18}
                          className="text-green-400"
                        />

                        {feature}

                      </div>

                    )
                  )}

                </div>

                <button
                  className="
                  mt-8
                  w-full
                  py-3
                  rounded-xl
                  bg-indigo-600
                  hover:bg-indigo-500
                "
                >
                  {plan.name === "Enterprise"
                    ? "Contact Sales"
                    : "Start Free Trial"}
                </button>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="py-20 px-6">

        <div
          className="
          max-w-5xl
          mx-auto
          text-center
          bg-indigo-600
          rounded-3xl
          p-12
        "
        >

          <h2 className="text-4xl font-bold">
            Stop Repeating HR Answers
          </h2>

          <p className="mt-4 text-lg">
            Let employees find answers instantly
            while HR focuses on important work.
          </p>

          <Link
            to="/register"
            className="
            inline-block
            mt-8
            px-8
            py-4
            bg-white
            text-slate-900
            rounded-xl
            font-semibold
          "
          >
            Start Free 7-Day Trial
          </Link>

        </div>

      </section>

      {/* Footer */}

      <footer className="border-t border-slate-800 py-8 text-center text-slate-500">
        © 2026 HR Assist. All rights reserved.
      </footer>

    </div>
  );
}

export default Landing;