
export default function About() {
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 shadow-sm">
        <a href="/" className="text-3xl font-bold text-blue-600">
          HireHub
        </a>

        <div className="flex gap-8 items-center">
          <a href="/" className="hover:text-blue-600">Home</a>
          <a href="/jobs" className="hover:text-blue-600">Find Jobs</a>
          <a href="/about" className="text-blue-600 font-semibold">About</a>
          <a href="/login" className="bg-blue-600 text-white px-5 py-2 rounded-lg">
            Login
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-900 text-white text-center py-20 px-6">
        <h1 className="text-5xl font-bold">About HireHub</h1>
        <p className="text-blue-100 text-lg mt-5 max-w-2xl mx-auto">
          Building meaningful connections between talented professionals
          and organizations through smarter career opportunities.
        </p>
      </section>

      {/* About Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-5">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-8">
              HireHub is a career discovery platform designed to simplify
              the job search experience. We aim to help job seekers explore
              professional opportunities and connect with organizations
              across different industries.
            </p>
            <p className="text-gray-600 leading-8 mt-4">
              Our platform brings job information and career exploration
              together in one convenient place.
            </p>
          </div>

          <div className="bg-blue-50 p-10 rounded-2xl">
            <h3 className="text-2xl font-bold text-blue-900 mb-4">
              Our Purpose
            </h3>
            <p className="text-gray-600 leading-8">
              To make career exploration more accessible, organized and
              efficient for individuals at every stage of their professional
              journey.
            </p>
          </div>

        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600 leading-7">
              To simplify the recruitment journey by creating a platform
              where job seekers can discover opportunities that align with
              their skills, interests and career aspirations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600 leading-7">
              To become a trusted destination for career discovery,
              professional growth and meaningful connections between
              candidates and employers.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-8">
        <h2 className="text-2xl font-bold">HireHub</h2>
        <p className="mt-2">Your Career, Our Priority.</p>
        <p className="mt-4 text-sm">© 2026 HireHub. All rights reserved.</p>
      </footer>

    </div>
  );
}
