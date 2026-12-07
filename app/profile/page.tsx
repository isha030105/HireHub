"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

export default function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getProfile() {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      setName(user.user_metadata?.full_name || "HireHub User");
      setEmail(user.email || "");
      setLoading(false);
    }

    getProfile();
  }, []);

  if (loading) {
    return <p className="text-center mt-20">Loading Profile...</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="bg-white p-10 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-blue-600 text-center">
          My Profile
        </h1>

        <div className="mt-8 space-y-5">
          <div>
            <p className="text-gray-500">Full Name</p>
            <p className="font-semibold text-lg">{name}</p>
          </div>

          <div>
            <p className="text-gray-500">Email Address</p>
            <p className="font-semibold text-lg">{email}</p>
          </div>
        </div>

        <a
          href="/"
          className="block text-center bg-blue-600 text-white py-3 rounded-lg mt-8"
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}