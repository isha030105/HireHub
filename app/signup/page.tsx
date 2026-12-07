
"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
  export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const supabase = createClient();

    if (password !== confirmPassword) {
      setError("Passwords do not match. Please try again.");
      return;
    }

    const { error: signupError } = await supabase.auth.signUp({
  email,
  password,
  options: {
    data: {
      full_name: fullName,
    },
  },
});

if (signupError) {
  setError(signupError.message);
  return;
}

setError("Account created! Please check your email to verify your account.");
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-10">
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border">
        <h1 className="text-3xl font-bold text-blue-600 text-center">
          HireHub
        </h1>

        <h2 className="text-2xl font-bold text-gray-800 text-center mt-6">
          Create Your Account
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Start your professional journey
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Full Name</label>
            <input type="text" placeholder="Enter your full name" value={fullName}
onChange={(e) => setFullName(e.target.value)}className="w-full border rounded-lg px-4 py-3" required />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
          <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  autoComplete="off"
  className="w-full border rounded-lg px-4 py-3"
  required
/>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Password</label>
            <input type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-lg px-4 py-3" required />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Confirm Password</label>
            <input type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="w-full border rounded-lg px-4 py-3" required />
          </div>

          
          {error && (
  <p className={`text-sm font-medium ${error.startsWith("Password matched") ? "text-green-600" : "text-red-600"}`}>
    {error}
  </p>
)}

          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
            Create Account
          </button>
        </form>

        <p className="text-center text-gray-600 mt-6">
          Already have an account? <a href="/login" className="text-blue-600 font-semibold">Login</a>
        </p>

        <div className="text-center mt-5">
          <a href="/" className="text-gray-500 hover:text-blue-600">← Back to Home</a>
        </div>
      </div>
    </div>
  );
  }
