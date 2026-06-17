"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") || "/";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (res.ok) {
        router.push(from);
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || "Invalid credentials. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen flex overflow-hidden font-sans bg-slate-50">

      {/* ── Left branding panel ── */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-[#1E2E46] p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-white/5" />
        <div className="absolute top-1/2 -right-16 w-56 h-56 rounded-full bg-[#E31C22]/20" />
        <div className="absolute -bottom-12 left-1/4 w-40 h-40 rounded-full bg-[#F58220]/15" />

        {/* Top logo */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E31C22] to-[#F58220] flex items-center justify-center shadow-lg">
            <span className="text-white font-extrabold text-lg leading-none">C</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">Cambridge</span>
        </div>

        {/* Center content */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white/70 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F58220] inline-block" />
            Admin Portal
          </div>
          <h1 className="text-4xl font-extrabold text-white leading-tight mb-4">
            Manage your<br />school content<br />
            <span className="text-[#F58220]">effortlessly.</span>
          </h1>
          <p className="text-white/50 text-sm leading-relaxed max-w-xs">
            The Cambridge CMS gives you full control over notices, gallery, faculty, events and more — all in one place.
          </p>
        </div>

        {/* Bottom badge */}
        <div className="relative z-10">
          <p className="text-white/30 text-xs">
            Cambridge Thejus International School · CMS v1.0
          </p>
        </div>
      </div>

      {/* ── Right login panel ── */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 lg:p-16">

        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-10">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#E31C22] to-[#F58220] flex items-center justify-center">
            <span className="text-white font-extrabold text-base leading-none">C</span>
          </div>
          <span className="text-[#1E2E46] font-bold text-lg">Cambridge CMS</span>
        </div>

        <div className="w-full max-w-[400px]">
          {/* Heading */}
          <div className="mb-8">
            <h2 className="text-[28px] font-extrabold text-[#1E2E46] leading-tight mb-1">
              Welcome back
            </h2>
            <p className="text-slate-500 text-sm">Sign in to your admin account to continue</p>
          </div>

          {/* Form card */}
          <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)] border border-slate-100 p-8">

            {/* Top accent */}
            <div className="h-1 w-full bg-gradient-to-r from-[#E31C22] to-[#F58220] rounded-full mb-8 -mt-1" />

            <form id="login-form" onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[13px] font-semibold text-slate-600">
                  Email Address
                </label>
                <div className="relative flex items-center">
                  <svg className="absolute left-3.5 w-[17px] h-[17px] text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@cambridge.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl text-[14px] text-slate-800 bg-slate-50 border border-slate-200 outline-none placeholder-slate-400 focus:border-[#E31C22] focus:bg-white focus:ring-2 focus:ring-[#E31C22]/10 transition-all duration-200"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="password" className="text-[13px] font-semibold text-slate-600">
                  Password
                </label>
                <div className="relative flex items-center">
                  <svg className="absolute left-3.5 w-[17px] h-[17px] text-slate-400 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-11 py-2.5 rounded-xl text-[14px] text-slate-800 bg-slate-50 border border-slate-200 outline-none placeholder-slate-400 focus:border-[#E31C22] focus:bg-white focus:ring-2 focus:ring-[#E31C22]/10 transition-all duration-200"
                  />
                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label="Toggle password visibility"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors duration-150 bg-transparent border-none cursor-pointer"
                  >
                    {showPassword ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={17} height={17}>
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={17} height={17}>
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div role="alert" className="animate-shake flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-[13px] font-medium text-red-600 bg-red-50 border border-red-200">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={15} height={15} className="shrink-0">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                id="login-submit-btn"
                type="submit"
                disabled={loading}
                className="mt-1 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-[15px] font-bold text-white bg-gradient-to-r from-[#E31C22] to-[#c41018] hover:from-[#c41018] hover:to-[#a00d14] shadow-[0_4px_16px_rgba(227,28,34,0.35)] hover:shadow-[0_6px_20px_rgba(227,28,34,0.45)] hover:-translate-y-px active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 border-none cursor-pointer"
              >
                {loading ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin shrink-0" />
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign In
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} width={16} height={16}>
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Footer */}
          <p className="text-center text-[12px] text-slate-400 mt-6">
            Cambridge Thejus International School &middot; Secure Admin Access
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

