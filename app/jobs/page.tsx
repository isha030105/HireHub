
import { connection } from "next/server";
import { createClient } from "@/utils/supabase/server";
export default async function Jobs({
  searchParams,
}: {
  searchParams: Promise<{ keyword?: string; location?: string }>;
}) {
  const supabase = await createClient();

const { data: jobsData, error } = await supabase
  .from("jobs")
  .select("*");

const jobs = jobsData ?? [];
if (error) console.log("JOBS ERROR:", error.message);

  const params = await searchParams;
  const keyword = params.keyword?.trim().toLowerCase() || "";
const location = params.location?.trim().toLowerCase() || "";

  const filteredJobs = jobs.filter((job) => {
    const matchesKeyword =
      job.title.toLowerCase().includes(keyword) ||
      job.company.toLowerCase().includes(keyword) ||
      job.category.toLowerCase().includes(keyword);

    const matchesLocation =
      job.location.toLowerCase().includes(location);

    return matchesKeyword && matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-white px-4 sm:px-6 lg:px-10 py-4 sm:py-5 shadow-sm flex justify-between items-center">
        <a href="/" className="text-xl sm:text-3xlfont-bold text-blue-600">
          HireHub
        </a>

        <div className="flex gap-2 sm:gap-4 items-center">
         <a href="/" className="text-blue-600 hover:text-blue-700">Home</a>
          <a href="/jobs" className="text-blue-600 font-semibold">Find Jobs</a>
          <a href="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Login
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-900 text-white text-center py-16 px-5">
        <h1 className="text-4xl font-bold">
          Explore Career Opportunities
        </h1>
        <p className="mt-4 text-blue-100">
          Discover opportunities that match your skills and ambitions.
        </p>
      </section>

      {/* Jobs Section */}
      <main className="max-w-6xl mx-auto px-6 py-14">

        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-blue-900">
              Available Jobs
            </h2>
            <p className="text-gray-500 mt-2">
              Explore career opportunities across different industries.
            </p>
          </div>

          <span className="text-blue-700 font-semibold">
            {filteredJobs.length} Opportunities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredJobs.length === 0 && (
            <p className="col-span-full text-center text-gray-500 py-10">
              No matching jobs found. Try another keyword or location.
            </p>
          )}

          {filteredJobs.map((job) => (
            <div
              key={job.title}
              className="bg-white p-7 rounded-xl border shadow-sm hover:shadow-lg transition"
            >
              <span className="text-sm bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
                {job.category}
              </span>

              <h3 className="text-xl font-bold text-blue-900 mt-5">
                {job.title}
              </h3>

              <p className="text-gray-600 mt-2">
                {job.company}
              </p>

              <div className="text-gray-500 mt-5 space-y-2">
                <p>📍 {job.location}</p>
                <p>💼 {job.job_type}</p>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-3 mt-6 pt-5 border-t">

                <span className="font-bold text-gray-800">
                  {job.salary}
                </span>

                <div className="flex gap-2">

                  <a
                    href={`/job-details?title=${encodeURIComponent(job.title)}`}
                    className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
                  >
                    View Details
                  </a>

                  <a
                    href={`/apply?title=${encodeURIComponent(job.title)}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Apply Now
                  </a>

                </div>
              </div>
            </div>
          ))}

        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <a
            href="/"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
          >
            Back to Home
          </a>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-7">
        <h2 className="text-2xl font-bold">HireHub</h2>
        <p className="mt-2">
          Connecting Talent with Opportunity.
        </p>
      </footer>

    </div>
  );
}
