import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { Btn, Field, LogoMark, BrandWord } from "./components/SharedUI";

export default function Landing() {
  const { login, signup, forgotPassword } = useAuth();
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "login") login(email, password);
    if (mode === "signup") signup(email, password);
    if (mode === "forgot") forgotPassword(email);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-4 py-3 bg-pine dark:bg-gray-800 text-white flex items-center gap-2">
        <LogoMark className="w-8 h-8 text-white dark:text-fern" />
        <BrandWord className="text-xl text-white dark:text-fern" />
      </header>

      {/* Hero */}
      <section className="flex-1 px-4 py-12 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-10">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-serif text-pine dark:text-beige">
            Connect Your Family Tree
          </h1>
          <p className="text-evergreen dark:text-gray-400 text-lg">
            Family Tree helps families stay close: share stories, photos,
            messages, and events — all in one place.
          </p>
          <div className="flex gap-3">
            <Btn onClick={() => setMode("signup")}>Get Started</Btn>
            <Btn
              variant="secondary"
              onClick={() =>
                document.getElementById("pricing").scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              View Plans
            </Btn>
          </div>
        </div>

        {/* Auth Box */}
        <div className="flex-1">
          <div className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-fern dark:border-fern/40 max-w-md mx-auto shadow">
            <h2 className="text-lg font-semibold text-pine dark:text-beige mb-4">
              {mode === "login" && "Login"}
              {mode === "signup" && "Create Account"}
              {mode === "forgot" && "Forgot Password"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-3">
              <Field label="Email">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-2 rounded border"
                />
              </Field>
              {mode !== "forgot" && (
                <Field label="Password">
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full p-2 rounded border"
                  />
                </Field>
              )}
              <Btn type="submit" className="w-full">
                {mode === "login" && "Login"}
                {mode === "signup" && "Sign Up"}
                {mode === "forgot" && "Send Reset Link"}
              </Btn>
            </form>
            <div className="mt-3 text-sm text-center">
              {mode === "login" && (
                <>
                  <span
                    onClick={() => setMode("signup")}
                    className="cursor-pointer text-fern hover:underline"
                  >
                    Create an account
                  </span>{" "}
                  ·{" "}
                  <span
                    onClick={() => setMode("forgot")}
                    className="cursor-pointer text-fern hover:underline"
                  >
                    Forgot password?
                  </span>
                </>
              )}
              {mode === "signup" && (
                <span
                  onClick={() => setMode("login")}
                  className="cursor-pointer text-fern hover:underline"
                >
                  Already have an account?
                </span>
              )}
              {mode === "forgot" && (
                <span
                  onClick={() => setMode("login")}
                  className="cursor-pointer text-fern hover:underline"
                >
                  Back to login
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="px-4 py-12 bg-beige dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-serif text-pine dark:text-beige mb-6">
            Pricing Plans
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { plan: "Free", price: "$0", desc: "Basic branch features." },
              {
                plan: "Family",
                price: "$9/mo",
                desc: "Unlimited branches, photo sharing, and events.",
              },
              {
                plan: "Legacy",
                price: "$19/mo",
                desc: "Advanced family archive features.",
              },
            ].map((p) => (
              <div
                key={p.plan}
                className="rounded-3xl p-6 bg-white dark:bg-gray-800 border border-fern dark:border-fern/40"
              >
                <div className="font-semibold text-pine dark:text-beige">
                  {p.plan}
                </div>
                <div className="text-xl">{p.price}</div>
                <p className="text-sm text-evergreen dark:text-gray-400">
                  {p.desc}
                </p>
                <Btn className="mt-4 w-full">Choose</Btn>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-serif text-pine dark:text-beige mb-6">
            Contact Us
          </h2>
          <p className="text-sm text-evergreen dark:text-gray-400">
            Email: support@familytree.com
          </p>
        </div>
      </section>
    </div>
  );
}
