"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { AdminThemeToggle } from "@/components/admin/admin-theme-context";

interface AdminLoginProps {
  onSuccess: (token: string, email: string) => void;
}

export function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError("Please enter both your email address and password.");
      return;
    }

    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        cleanPassword
      );
      const user = userCredential.user;
      const idToken = await user.getIdToken();

      setSuccessMsg("Verified! Opening studio workspace...");

      setTimeout(() => {
        onSuccess(idToken, user.email || cleanEmail);
      }, 450);
    } catch (err: any) {
      const code = err?.code || "";
      console.error("Firebase Auth login error:", code, err);

      if (
        code === "auth/invalid-credential" ||
        code === "auth/wrong-password" ||
        code === "auth/user-not-found"
      ) {
        setError("Incorrect email or password. Please check your credentials and try again.");
      } else if (code === "auth/operation-not-allowed") {
        setError(
          "Email/Password sign-in is disabled. Enable it in Firebase Console > Authentication > Sign-in method."
        );
      } else if (code === "auth/too-many-requests") {
        setError(
          "Too many failed attempts. Please wait a few minutes before trying again."
        );
      } else if (code === "auth/invalid-email") {
        setError("Please enter a valid email address.");
      } else {
        setError(err?.message || "Could not sign in. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--adm-bg)] text-[var(--adm-text)] flex flex-col justify-between px-4 py-6 sm:px-8 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full blur-3xl opacity-30"
        style={{ background: "radial-gradient(circle, var(--adm-accent-soft), transparent 70%)" }}
      />

      {/* Top Navigation & Theme Toggle */}
      <header className="relative z-10 w-full max-w-5xl mx-auto flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--adm-surface)] border border-[var(--adm-border)] hover:border-[var(--adm-border-strong)] text-xs font-medium text-[var(--adm-text-2)] hover:text-[var(--adm-text)] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <AdminThemeToggle variant="segmented" />
      </header>

      {/* Main Centered Auth Card */}
      <main className="relative z-10 w-full max-w-md mx-auto my-auto py-8">
        <div className="text-center mb-7">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--adm-accent-soft)] border border-[var(--adm-accent-border)] text-xs font-semibold text-[var(--adm-accent)] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Zenith Studio Admin</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[var(--adm-text)] tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm text-[var(--adm-text-2)] mt-2">
            Sign in to manage videos, showcase sections, pricing, and client inquiries.
          </p>
        </div>

        <div className="adm-card p-6 sm:p-8 shadow-[var(--adm-shadow-lg)]">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="admin-email" className="adm-label">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@zenithstudio.com"
                  required
                  autoComplete="email"
                  className="adm-input pl-10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="admin-password" className="adm-label">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--adm-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className="adm-input pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Alert */}
            {error && (
              <div
                role="alert"
                className="p-3.5 rounded-xl border text-xs sm:text-[13px] flex items-start gap-2.5"
                style={{
                  backgroundColor: "var(--adm-danger-soft)",
                  borderColor: "var(--adm-danger-border)",
                  color: "var(--adm-danger)",
                }}
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Success Alert */}
            {successMsg && (
              <div
                className="p-3.5 rounded-xl border text-xs sm:text-[13px] flex items-center gap-2.5 font-medium"
                style={{
                  backgroundColor: "var(--adm-success-soft)",
                  borderColor: "var(--adm-success-border)",
                  color: "var(--adm-success)",
                }}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="adm-btn-primary w-full min-h-[44px]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Sign In to Admin Panel</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </main>

      {/* Footer Note */}
      <footer className="relative z-10 text-center text-xs text-[var(--adm-muted)] flex items-center justify-center gap-2">
        <ShieldCheck className="w-3.5 h-3.5 text-[var(--adm-accent)]" />
        <span>Secured with Firebase Authentication</span>
      </footer>
    </div>
  );
}
