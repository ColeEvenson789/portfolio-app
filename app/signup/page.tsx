"use client";
import Link from "next/link";
import { useState } from "react";
import { createClient } from "../lib/supabase/client";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();
  const supabase = createClient();

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(""); // Clear previous error message
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }
    const { error } = await supabase.auth.signUp({
      options: {
        data: {
          full_name: fullName
        }
      },
      email,
      password
    });
   
    if (error) {
      console.error("Error signing up:", error.message);
      setErrorMessage(error.message);
    } else {
      router.push("/"); //send to login page after successful signup
    }
  }
    
  return (
    <main className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:20px_20px]">
      {/* Branded Header with Icon Badge */}
      <header className="w-full py-4 px-8 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm">
            IS
          </div>
          <h1 className="text-xl font-bold text-black dark:text-white tracking-tight">
            Interview Scheduler
          </h1>
        </div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
          Job Hunting Made Easy
        </span>
      </header>

      {/* Centered Sign-Up Section with Balanced Side Panels / Borders */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0">
        
        {/* Left Flanking Border Panel */}
        <div className="hidden lg:flex lg:col-span-3 flex-col justify-center px-8 bg-zinc-100/40 dark:bg-zinc-900/20 border-r border-zinc-200 dark:border-zinc-800/80">
          <div className="space-y-4 max-w-[240px] mx-auto text-left">
            {/* Blank placeholder / border area */}
          </div>
        </div>

        {/* Center: Sign Up Card */}
        <div className="lg:col-span-6 flex items-center justify-center p-6 sm:p-10">
          <div className="relative w-full max-w-md">
            {/* Ambient Glow */}
            <div className="absolute -inset-6 z-0 bg-blue-500/15 rounded-full blur-3xl pointer-events-none" />

            {/* Enriched Sign Up Card */}
            <div className="relative z-10 flex flex-col p-8 bg-white dark:bg-zinc-900 text-black dark:text-white w-full rounded-xl border border-zinc-200 dark:border-zinc-800 border-t-4 border-t-blue-600 shadow-xl space-y-6">
              {errorMessage && (
                <div className="text-red-500 text-sm">
                  {errorMessage}
                </div>
              )}
              <div className="text-center space-y-1.5">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  Create your account
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Start tracking and scheduling your interviews today.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Alex Morgan"
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-zinc-900 dark:text-white"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Email address
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-zinc-900 dark:text-white"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-zinc-900 dark:text-white"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-2 border border-zinc-300 dark:border-zinc-700 dark:bg-zinc-950 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent text-zinc-900 dark:text-white"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors cursor-pointer shadow-sm mt-2"
                >
                  Create Account
                </button>
              </form>

              <div className="text-center pt-2 border-t border-zinc-100 dark:border-zinc-800 text-sm">
                <span className="text-zinc-500 dark:text-zinc-400">
                  Already have an account?{" "}
                </span>
                <Link
                  href="/"
                  className="font-medium text-blue-600 hover:text-blue-700 hover:underline"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Flanking Border Panel */}
        <div className="hidden lg:flex lg:col-span-3 flex-col justify-center px-8 bg-zinc-100/40 dark:bg-zinc-900/20 border-l border-zinc-200 dark:border-zinc-800/80">
          <div className="space-y-4 max-w-[240px] mx-auto text-left">
            {/* Blank placeholder / border area */}
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <footer className="w-full py-4 px-8 bg-white/80 dark:bg-zinc-900/80 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-2 z-10">
        <span>© 2026 Interview Scheduler.</span>
      </footer>
    </main>
  );
}