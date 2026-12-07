"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

type Application = {
  id: string;
  job_title: string;
  full_name: string;
  email: string;
  created_at: string;
};

export default function MyApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchApplications() {
      const supabase = createClient();

      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        window.location.href = "/login";
        return;
      }

      const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error) {
        setApplications(data || []);
      }

      setLoading(false);
    }

    fetchApplications();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-600 text-center">
          My Applications
        </h1>

        {loading ? (
          <p className="text-center mt-8">Loading applications...</p>
        ) : applications.length === 0 ? (
          <p className="text-center mt-8 text-gray-600">
            You haven't applied for any jobs yet.
          </p>
        ) : (
          <div className="mt-8 space-y-5">
            {applications.map((application) => (
              <div
                key={application.id}
                className="bg-white p-6 rounded-xl shadow"
              >
                <h2 className="text-xl font-bold">
                  {application.job_title}
                </h2>
                <p className="text-gray-600 mt-2">
                  Applicant: {application.full_name}
                </p>
                <p className="text-gray-600">
                  Email: {application.email}
                </p>
                <p className="text-sm text-gray-500 mt-3">
                  Applied on:{" "}
                  {new Date(application.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}

        <a href="/" className="block text-center text-blue-600 mt-8">
          ← Back to Home
        </a>
      </div>
    </div>
  );
}