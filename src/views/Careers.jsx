import { Link } from "react-router-dom";
import { MapPin, Briefcase, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const jobs = [
  {
    id: 1,
    title: "Business Development Executive",
    location: "Jaipur / Kota",
    type: "Full-Time",
    description:
      "Identify new business opportunities, build strong client relationships, and help expand PlotPatta’s presence in the real estate market."
  },
];


export default function Careers() {
  return (
    <>
    <Helmet>
  <title>Join PlotPatta | Work With Our Real Estate Platform</title>

  <meta
    name="description"
    content="Explore career opportunities at PlotPatta and join our growing proptech platform. Help build innovative solutions for the future of real estate and plot discovery."
  />

  <link rel="canonical" href="https://plotpatta.com/careers" />

  {/* Open Graph */}
  <meta
    property="og:title"
    content="Join PlotPatta | Work With Our Real Estate Platform"
  />
  <meta
    property="og:description"
    content="Join PlotPatta and be part of a fast-growing real estate platform transforming plot buying and selling."
  />
  <meta property="og:url" content="https://plotpatta.com/careers" />
  <meta property="og:type" content="website" />
  <meta
    property="og:image"
    content="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png"
  />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="Careers at PlotPatta | Join Our Team"
  />
  <meta
    name="twitter:description"
    content="Explore job openings at PlotPatta and grow your career in the real estate tech space."
  />
  <meta
    name="twitter:image"
    content="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png"
  />

  {/* Schema */}
  <script type="application/ld+json">
    {`
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Careers at PlotPatta",
      "url": "https://plotpatta.com/careers",
      "description": "Explore career opportunities at PlotPatta and join our growing team."
    }
    `}
  </script>
</Helmet>
    <div className="max-w-6xl mx-auto p-6 mt-16 pt-10 min-h-[40rem]">
      {/* Heading */}
      <h2 className="text-3xl sm:text-4xl font-bold text-center text-green-700 mb-3">
        Careers at PlotPatta
      </h2>
    <p className="text-center text-gray-600 text-base mb-10">
  At PlotPatta, we’re on a mission to make real estate simple, transparent,  
  and accessible. Join us and grow your career while creating real impact.
</p>


      {/* Job Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 sm:mt-14">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="p-6 border rounded-md shadow hover:shadow-lg transition bg-white flex flex-col"
          >
            <h1 className="text-xl font-semibold mb-2">{job.title}</h1>

            <div className="flex items-center text-gray-600 text-base mb-1">
              <MapPin className="w-4 h-4 mr-1" /> {job.location}
            </div>
            <div className="flex items-center text-indigo-600 text-base mb-3 font-medium">
              <Briefcase className="w-4 h-4 mr-1" /> {job.type}
            </div>

            <p className="text-base text-gray-500 flex-1">{job.description}</p>

            {/* Apply Button */}
            <Link
              to={`/jobs/${job.id}`}
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white text-base font-medium rounded-lg shadow hover:bg-green-700 transition"
            >
              View & Apply <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        ))}
      </div>
    </div>
    </>
  );
}
