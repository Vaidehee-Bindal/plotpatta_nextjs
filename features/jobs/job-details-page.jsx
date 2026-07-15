"use client";

import { useParams } from "@/components/shared/navigation";
import {
  MapPin,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  User,
  Mail,
  MessageSquare,
  FileText,
} from "lucide-react";

const jobs = [
  {
    id: 1,
    title: "Business Development Executive",
    location: "Jaipur / Kota",
    type: "Full-Time",
    description:
      "Identify new business opportunities, build strong client relationships, and help expand PlotPatta’s presence in the real estate market.",
    responsibilities: [
      "Generate leads and maintain client relations",
      "Develop and execute business strategies",
      "Collaborate with marketing and sales team",
    ],
    requirements: [
      "Bachelor’s degree in Business/Marketing or related field",
      "Excellent communication & negotiation skills",
      "1+ years of experience in business development",
    ],
  },
  {
    id: 2,
    title: "Graphic Designer",
    location: "Jaipur, Rajasthan",
    type: "Full-Time",
    description:
      "Create visually appealing graphics, social media creatives, and marketing materials to enhance PlotPatta’s brand identity.",
    responsibilities: [
      "Design creatives for web, social media, and print",
      "Work closely with marketing team",
      "Maintain brand consistency",
    ],
    requirements: [
      "Proficiency in Photoshop, Illustrator, Figma",
      "Strong creative portfolio",
      "1+ years of design experience",
    ],
  },
  {
    id: 3,
    title: "Marketing Executive",
  location: "Jaipur, Rajasthan",
    type: "Full-Time",
    description:
      "Handle PlotPatta brand promotions, digital marketing campaigns, and organic growth strategies.",
    responsibilities: [
      "Plan and execute marketing campaigns",
      "Manage social media presence",
      "Track and report campaign performance",
    ],
    requirements: [
      "Knowledge of digital marketing tools",
      "Creative content writing skills",
      "Experience in social media marketing",
    ],
  },
];



const JobDetails = () => {

    const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));

  if (!job) return <p className="text-center py-10">Job not found.</p>;

  return (
   <div className="max-w-6xl mx-auto p-6 mt-16">
      {/* Job Hero Section */}
      <div className="rounded-lg p-6 shadow-md border">
        <h1 className="text-green-700 text-xl sm:text-3xl font-bold">{job.title}</h1>
        <div className="flex flex-wrap gap-6 mt-4 text-sm">
          <p className="flex items-center gap-2">
            <MapPin size={18} /> {job.location}
          </p>
          <p className="flex items-center gap-2">
            <Briefcase size={18} /> {job.type}
          </p>
        </div>
        <p className="mt-5 text-base">{job.description}</p>
      </div>

      {/* Job Details */}
      <div className="mt-8 grid md:grid-cols-2 gap-8">
        <div className="bg-white shadow-lg rounded-lg p-6 border">
          <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-semibold text-green-700 mb-4">
            <ClipboardList size={22} /> Responsibilities
          </h2>
          <ul className="space-y-3 text-gray-700">
            {job.responsibilities.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-green-600 mt-1" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white shadow-md rounded-lg p-6 border">
          <h2 className="flex items-center gap-2 text-xl sm:text-2xl font-semibold text-green-700 mb-4">
            <ClipboardList size={22} /> Requirements
          </h2>
          <ul className="space-y-3 text-gray-700">
            {job.requirements.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 size={18} className="text-green-600 mt-1" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Apply Form */}
      <div className="mt-8 border rounded-lg p-8 shadow-xl bg-white mb-6">
        <h2 className="text-xl sm:text-3xl font-bold mb-6 text-green-700">
          🚀 Apply for this role
        </h2>
        <form
      action="https://getform.io/f/amdyjkjb" method="POST" encType="multipart/form-data"
  className="space-y-6"
          // encType="multipart/form-data"
        >
          {/* Name */}
          <div>
            <label className="block mb-1 font-medium text-base">Full Name</label>
            <div className="flex items-center border rounded-lg px-3">
              <User size={18} className="text-gray-500" />
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="w-full border-0 focus:ring-0 px-2 py-2 text-sm"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <div className="flex items-center border rounded-lg px-3">
              <Mail size={18} className="text-gray-500" />
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="w-full border-0 focus:ring-0 px-2 py-2 text-sm"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block mb-1 font-medium">Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 9876543210"
              required
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* LinkedIn */}
          <div>
            <label className="block mb-1 font-medium">LinkedIn Profile</label>
            <input
              type="url"
              name="linkedin"
              placeholder="https://linkedin.com/in/yourprofile"
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>

          {/* Cover Letter */}
          <div>
            <label className="block mb-1 font-medium">
              Why do you want to join PlotPatta?
            </label>
            <div className="flex items-start border rounded-lg px-3">
              <MessageSquare size={18} className="mt-2 text-gray-500" />
              <textarea
                name="message"
                required
                rows="4"
                placeholder="Write your motivation..."
                className="w-full border-0 focus:ring-0 px-2 py-2 text-sm"
              ></textarea>
            </div>
          </div>

          {/* Resume Upload */}
      <div>
    <label className="block mb-1 font-medium flex items-center gap-2">
      <FileText size={18} /> Upload Resume
    </label>
    <input
      type="file"
      name="resume"
      accept=".pdf,.doc,.docx"
      required
      className="w-full text-sm"
    />
  </div>
          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg shadow-md font-medium"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  )
}

export default JobDetails;




