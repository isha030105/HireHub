"use client";

import { createClient } from "@/utils/supabase/client";
import { useState } from "react";
export default function Login() {
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [error, setError] = useState("");
const [resetMessage, setResetMessage] = useState("");
async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    setError(error.message);
    return;
  }

  window.location.href = "/";
}
async function handleForgotPassword() {
  if (!email) {
    setResetMessage("Please enter your email address first.");
    return;
  }

  const supabase = createClient();

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });

  if (error) {
    setResetMessage(error.message);
  } else {
    setResetMessage("Password reset link sent! Please check your email.");
  }
}
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border">
        <h1 className="text-3xl font-bold text-blue-600 text-center">
          HireHub
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          Welcome Back!
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Sign in to continue to your account
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              autoComplete="off"
              value={email}
onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              autoComplete="new-password"
              value={password}
onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
<button
  type="button"
  onClick={handleForgotPassword}
  className="text-blue-600 text-sm hover:underline"
>
  Forgot Password?
</button>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Login
          </button>
        </form>
        {resetMessage && (
  <p className="text-blue-600 text-sm text-center mt-4">
    {resetMessage}
  </p>
)}
{error && (
  <p className="text-red-600 text-sm text-center mt-4">
    {error}
  </p>
)}{error && (
  <p className="text-red-600 text-sm text-center mt-4">
    {error}
  </p>
)}
        <p className="text-center text-gray-600 mt-6">
          Don't have an account?{" "}
          <a href="/signup" className="text-blue-600 font-semibold">
            Sign Up
          </a>
        </p>

        <div className="text-center mt-5">
          <a href="/" className="text-gray-500 hover:text-blue-600">
            ← Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}