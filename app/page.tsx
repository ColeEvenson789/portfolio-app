"use client";
import { useState } from "react";
import { createClient } from "./lib/supabase/client";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const supabase = createClient();

  const router = useRouter();

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setErrorMessage(""); // Clear previous error message
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    if (error) {
      console.error("Error signing in:", error.message);
      setErrorMessage(error.message);
    } else {
      router.push("/dashboard");
    }
  }

  return (
    <main className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:20px_20px]">
      {/* Step 2: Branded Header with Icon Badge */}
      <header className="w-full py-4 px-8 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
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

      {/* Step 3: Two-Column Split-Screen Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2">
        {/* Left Side: App Showcase Panel (Hidden on mobile, visible on desktop) */}
        <div className="hidden lg:flex flex-col justify-center px-16 bg-zinc-100/80 dark:bg-zinc-900/50 border-r border-zinc-200 dark:border-zinc-800">
          <div className="max-w-md space-y-6">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 rounded-full">
              Tack Interviews; Keep on Schedule!
            </span>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white leading-tight">
              Track interviews without the Hassle.
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Interview tracker to keep your interviews organized and on time. Manage your interview schedules, track opportunities, and streamline the job hunting process with ease.
            </p>
          </div>
        </div>

        {/* Right Side: Centered Login Card with Glow */}
        <div className="flex items-center justify-center p-6">
          <div className="relative w-full max-w-md">
            {/* Ambient Glow */}
            <div className="absolute -inset-6 z-0 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />

            {/* Step 4: Enriched Login Card */}
            <div className="relative z-10 flex flex-col p-8 bg-white text-black w-full rounded-xl border border-zinc-200 border-t-4 border-t-blue-600 shadow-xl space-y-6">
              {errorMessage && (
                <div className="text-red-500 text-sm">
                  {errorMessage}
                </div>
              )}
              <div className="text-center space-y-1">
                <h2 className="text-2xl font-bold">Sign In</h2>
                <p className="text-sm text-zinc-600">
                  Please enter your credentials to continue.
                </p>
              </div>

              <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-zinc-700">
                    Email address
                  </label>
                  <input
                    type="email"
                    placeholder="you@gmail.com"
                    className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-zinc-700">
                    Password
                  </label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-3 py-2 border border-zinc-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                <div className="flex items-center justify-between text-sm text-zinc-600">
                  <Link href="/signup" className="text-blue-600 hover:underline">
                    Don&apos;t have an account? Sign Up
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Sign In
                </button>
                
              </form>

            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Bottom Footer */}
      <footer className="w-full py-4 px-8 bg-white/80 dark:bg-zinc-900/80 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-2">
        <span>© 2026 Interview Scheduler.</span>
      </footer>
    </main>
  );
}
