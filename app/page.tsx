"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";
export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
const supabase = createClient();
useEffect(() => {
  async function checkUser() {
    const { data: { user } } = await supabase.auth.getUser();
    setIsLoggedIn(!!user);
  }

  checkUser();
}, []);
async function handleLogout() {
  await supabase.auth.signOut();
  window.location.href = "/login";
}
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Navbar */}
     
<nav className="flex flex-col sm:flex-row justify-between items-center px-4 sm:px-10 py-4 sm:py-5 gap-4 shadow-sm">
  <h1 className="text-2xl sm:text-3xl font-bold text-blue-600">
    HireHub
  </h1>

  <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 items-center text-sm sm:text-base">
    <a href="/" className="text-blue-600 whitespace-nowrap">Home</a>
    <a href="/jobs" className="whitespace-nowrap">Find Jobs</a>
    <a href="/about" className="whitespace-nowrap">About</a>

    {isLoggedIn && (
      <>
        <a href="/profile" className="whitespace-nowrap">Profile</a>
        <a href="/my-applications" className="whitespace-nowrap">My Applications</a>
      </>
    )}

    {isLoggedIn ? (
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 rounded-lg whitespace-nowrap"
      >
        Logout
      </button>
    ) : (
      <>
        <a href="/login" className="bg-blue-600 text-white px-4 py-2 rounded-lg whitespace-nowrap">
          Login
        </a>
        <a href="/signup" className="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg whitespace-nowrap">
          Sign Up
        </a>
      </>
    )}
  </div>
</nav>


      {/* Hero Section */}
      <section className="bg-blue-50 text-center py-24 px-5">
        <h2 className="text-5xl font-bold text-blue-900">
          Find Your Dream Job
        </h2>

        <p className="text-gray-600 mt-5 text-lg">
          Discover thousands of job opportunities with HireHub.
        </p>

        
<form
  action="/jobs"
  method="GET"
  autoComplete="off"
  className="mt-10 flex flex-wrap justify-center gap-3"
>
  <input
    type="text"
    name="keyword"
    placeholder="Job title or keyword"
    className="p-4 w-72 border rounded-lg"
  />

  <input
    type="text"
    name="location"
    placeholder="Location"
    className="p-4 w-56 border rounded-lg"
  />

  <button
    type="submit"
    className="bg-blue-600 text-white px-8 py-4 rounded-lg"
  >
    Search Jobs
  </button>
</form>
      </section>

      {/* Categories */}
      <section className="px-10 py-16">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Categories
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {["Web Development", "Data Science", "UI/UX Design", "Marketing"].map((item) => (
            <div key={item} className="border p-4 sm:p-8 rounded-xl text-center hover:shadow-lg">
              <h3 className="font-semibold text-blue-700 text-lg">
                {item}
              </h3>
              <p className="text-gray-500 mt-2">Explore opportunities</p>
            </div>
          ))}
        </div>
      </section>

{/* Latest Jobs Section */}
<section className="py-16 px-6 bg-gray-50">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-3xl font-bold text-center text-blue-900 mb-8">
      Latest Job Opportunities
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {[
        { title: "Frontend Developer", company: "Tech Solutions", location: "Remote", salary: "₹3-5 LPA" },
        { title: "Web Developer", company: "Digital India", location: "Delhi", salary: "₹4-6 LPA" },
        { title: "UI/UX Designer", company: "Creative Studio", location: "Bangalore", salary: "₹3-4 LPA" }
      ].map((job, index) => (
        <div key={index} className="bg-white p-6 rounded-xl shadow-md border">
          <h3 className="text-xl font-bold text-blue-800">
            {job.title}
          </h3>
          <p className="text-gray-600 mt-2">{job.company}</p>
          <p className="text-gray-500 mt-2">📍 {job.location}</p>
          <p className="font-semibold mt-2">{job.salary}</p>

         <a
  href={`/apply?title=${encodeURIComponent(job.title)}`}
  className="mt-5 inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
>
  Apply Now
</a> 
        
      
        </div>
      ))}

    </div>
  </div>
</section>
{/* Featured Jobs */}
<section className="px-10 py-16 bg-blue-50">
  <h2 className="text-3xl font-bold text-center mb-10 text-blue-900">
    Featured Jobs
  </h2>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

    {[
      {
        title: "Backend Developer",
        company: "CodeCraft Technologies",
        location: "Remote",
        salary: "₹3-5 LPA",
        description: "Develop and maintain scalable server-side applications and APIs."
      },
      {
        title: "UI/UX Designer",
        company: "Creative Studio",
        location: "Bangalore",
        salary: "₹4-6 LPA",
        description: "Create intuitive user interfaces and engaging digital experiences focused on user needs."
      },
      {
        title: "Python Developer",
        company: "Innovate Tech",
        location: "Delhi",
        salary: "₹3-5 LPA",
        description: "Build efficient applications and develop reliable software solutions using Python."
      }
    ].map((job) => (
      <div key={job.title} className="bg-white p-7 rounded-xl shadow-sm border hover:shadow-lg">

        <h3 className="text-xl font-bold text-blue-700">
          {job.title}
        </h3>

        <p className="text-gray-600 mt-3">{job.company}</p>
        <p className="text-gray-500 mt-2 text-sm">
  {job.description}
</p>
        <p className="text-gray-500 mt-2">{job.location}</p>

        <p className="font-semibold mt-4">{job.salary}</p>

       <a
  href={`/apply?title=${encodeURIComponent(job.title)}`}
  className="bg-blue-600 text-white px-5 py-2 rounded-lg inline-block"
>
  Apply Now
</a>

      </div>
    ))}

  </div>
</section>

{/* Why Choose HireHub Section */}
<section className="py-16 px-6 bg-white">
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-3xl font-bold text-blue-900 mb-4">
      Why Choose HireHub?
    </h2>

    <p className="text-gray-600 mb-10 max-w-2xl mx-auto">
      Empowering professionals to discover meaningful career
      opportunities through a seamless and efficient recruitment
      experience.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

      <div className="p-6 rounded-xl shadow-md border">
        <h3 className="text-xl font-bold text-blue-700">
          Smart Job Discovery
        </h3>
        <p className="text-gray-600 mt-3">
          Explore relevant career opportunities tailored to your
          qualifications, professional interests and career goals.
        </p>
      </div>

      <div className="p-6 rounded-xl shadow-md border">
        <h3 className="text-xl font-bold text-blue-700">
          Verified Opportunities
        </h3>
        <p className="text-gray-600 mt-3">
          Discover employment opportunities across diverse
          industries and connect with potential employers.
        </p>
      </div>

      <div className="p-6 rounded-xl shadow-md border">
        <h3 className="text-xl font-bold text-blue-700">
          Seamless Application Process
        </h3>
        <p className="text-gray-600 mt-3">
          Simplify your job application journey with an intuitive
          platform designed to make career exploration efficient.
        </p>
      </div>

    </div>
  </div>
</section>

{/* Platform Statistics */}
<section className="py-16 px-6 bg-blue-900 text-white">
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-3xl font-bold mb-4">
      HireHub at a Glance
    </h2>

    <p className="text-blue-100 mb-12">
      Connecting ambitious professionals with rewarding career opportunities.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

      <div>
        <h3 className="text-4xl font-bold">10K+</h3>
        <p className="text-blue-200 mt-2">Active Job Seekers</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold">500+</h3>
        <p className="text-blue-200 mt-2">Partner Companies</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold">2K+</h3>
        <p className="text-blue-200 mt-2">Available Jobs</p>
      </div>

      <div>
        <h3 className="text-4xl font-bold">1K+</h3>
        <p className="text-blue-200 mt-2">Successful Placements</p>
      </div>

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