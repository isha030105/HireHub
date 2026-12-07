
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
useEffect(() => {
  const supabase = createClient();

  async function handleRecovery() {
    const code = new URLSearchParams(
  window.location.search
).get("code");

if (code) {
  const { error } = await supabase.auth.exchangeCodeForSession(code);

  if (error) {
    setMessage(error.message);
  }

  return;
}
    const hashParams = new URLSearchParams(
      window.location.hash.substring(1)
    );

    const access_token = hashParams.get("access_token");
    const refresh_token = hashParams.get("refresh_token");

    if (access_token && refresh_token) {
      const { error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (error) setMessage(error.message);
      return;
    }

    const token_hash = new URLSearchParams(
      window.location.search
    ).get("token_hash");

    if (token_hash) {
      const { error } = await supabase.auth.verifyOtp({
        token_hash,
        type: "recovery",
      });

      if (error) setMessage(error.message);
    }
  }

  handleRecovery();
}, []);
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const supabase = createClient();

    const { error } = await supabase.auth.updateUser({
      password: password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("Password updated successfully! You can now login.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border">
        <h1 className="text-3xl font-bold text-blue-600 text-center">
          HireHub
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <input
            type="password"
            placeholder="Enter new password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full border rounded-lg px-4 py-3"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
          >
            Update Password
          </button>
        </form>

        {message && (
          <p className="text-center text-sm text-blue-600 mt-4">
            {message}
          </p>
        )}

        <div className="text-center mt-5">
          <a href="/login" className="text-blue-600 hover:underline">
            Back to Login
          </a>
        </div>
      </div>
    </div>
  );
}