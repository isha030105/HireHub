import { createClient } from "@/utils/supabase/server";
const jobDetails: Record<string, {
  company: string;
  location: string;
  salary: string;
  description: string;
  skills: string[];
  responsibilities: string[];
}> = {
  "Frontend Developer": {
    company: "Tech Solutions",
    location: "Remote",
    salary: "₹3-5 LPA",
    description: "Develop responsive and user-friendly web applications.",
    skills: ["HTML", "CSS", "JavaScript", "React.js"],
    responsibilities: [
      "Develop responsive web pages.",
      "Write clean and maintainable code.",
      "Improve website performance."
    ]
  },
  "Python Developer": {
    company: "Innovate Tech",
    location: "Delhi",
    salary: "₹3-5 LPA",
    description: "Build efficient applications and software solutions using Python.",
    skills: ["Python", "SQL", "Django", "Problem Solving"],
    responsibilities: [
      "Develop Python applications.",
      "Maintain software solutions.",
      "Work with the development team."
    ]
  },
  "UI/UX Designer": {
    company: "Creative Studio",
    location: "Bangalore",
    salary: "₹4-6 LPA",
    description: "Create intuitive user interfaces and engaging digital experiences.",
    skills: ["Figma", "UI Design", "UX Research", "Prototyping"],
    responsibilities: [
      "Design user-friendly interfaces.",
      "Create wireframes and prototypes.",
      "Improve user experience."
    ]
  },
  "Data Analyst": {
    company: "Data Solutions",
    location: "Mumbai",
    salary: "₹4-6 LPA",
    description: "Analyze data and prepare meaningful business reports.",
    skills: ["Excel", "SQL", "Python", "Power BI"],
    responsibilities: [
      "Analyze business data.",
      "Prepare reports and dashboards.",
      "Identify useful data trends."
    ]
  },
  "Digital Marketing Executive": {
    company: "Digital India",
    location: "Delhi",
    salary: "₹2-4 LPA",
    description: "Manage digital campaigns and improve online engagement.",
    skills: ["SEO", "Social Media", "Content Marketing", "Analytics"],
    responsibilities: [
      "Manage digital campaigns.",
      "Monitor marketing performance.",
      "Create engaging content."
    ]
  },
  "Backend Developer": {
    company: "CodeCraft Technologies",
    location: "Remote",
    salary: "₹3-5 LPA",
    description: "Develop and maintain scalable server-side applications and APIs.",
    skills: ["Node.js", "Express.js", "SQL", "API Development"],
    responsibilities: [
      "Develop server-side applications.",
      "Build and maintain APIs.",
      "Manage databases."
    ]
  },
    "Web Developer": {
    company: "WebWorks Studio",
    location: "Delhi",
    salary: "INR 4-6 LPA",
    description: "We are looking for a motivated Web Developer to join our team in Delhi. The candidate should have knowledge of HTML, CSS, JavaScript and React. Responsibilities include developing responsive websites, maintaining web applications, fixing bugs and collaborating with the design team. Freshers with good technical skills are welcome to apply.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    responsibilities: [
      "Develop responsive websites.",
      "Maintain web applications.",
      "Fix bugs and improve performance.",
      "Collaborate with the design team."
    ]
  },
};

export default async function JobDetails({
  searchParams,
}: {
  searchParams: Promise<{ title?: string }>;
}) {
  const params = await searchParams;
  const title = params.title || "";
  const supabase = await createClient();

const { data: databaseJob } = await supabase
  .from("jobs")
  .select("*")
  .eq("title", title)
  .maybeSingle();

const fallbackJob = jobDetails[title];

const job = databaseJob
  ? {
      ...databaseJob,
      skills: fallbackJob?.skills ?? [],
      responsibilities: fallbackJob?.responsibilities ?? [],
    }
  : fallbackJob;
  return (
    <div className="min-h-screen bg-gray-50">

      <nav className="bg-white shadow-sm px-10 py-5">
        <a href="/" className="text-3xl font-bold text-blue-600">
          HireHub
        </a>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-12">

        {job ? (
          <div className="bg-white p-8 rounded-xl shadow-md border">

            <h1 className="text-3xl font-bold text-blue-900">
              {title}
            </h1>

            <p className="text-gray-600 mt-3">{job.company}</p>

            <div className="flex flex-wrap gap-6 mt-6 text-gray-600">
              <p>📍 {job.location}</p>
              <p>💰 {job.salary}</p>
              <p>💼 Full Time</p>
            </div>

            <hr className="my-8" />

            <h2 className="text-xl font-bold text-blue-900">
              Job Description
            </h2>
            <p className="text-gray-600 mt-3 leading-7">
              {job.description}
            </p>

            <h2 className="text-xl font-bold text-blue-900 mt-8">
              Required Skills
            </h2>
            <ul className="list-disc ml-6 mt-3 text-gray-600 space-y-2">
              {(job.skills ?? []).map((skill: string) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>

            <h2 className="text-xl font-bold text-blue-900 mt-8">
              Responsibilities
            </h2>
            <ul className="list-disc ml-6 mt-3 text-gray-600 space-y-2">
             {(job.responsibilities ?? []).map((item: string) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <a
              href={`/apply?title=${encodeURIComponent(title)}`}
              className="inline-block mt-10 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
            >
              Apply Now
            </a>

          </div>
        ) : (
          <div className="bg-white p-8 rounded-xl text-center shadow-sm">
            <h2 className="text-2xl font-bold text-blue-900">
              Job Not Found
            </h2>
            <p className="text-gray-600 mt-3">
              Please select a valid job opportunity.
            </p>
          </div>
        )}

        <div className="text-center mt-8">
          <a href="/jobs" className="text-blue-600 hover:underline">
            ← Back to Jobs
          </a>
        </div>

      </main>
    </div>
  );
}
