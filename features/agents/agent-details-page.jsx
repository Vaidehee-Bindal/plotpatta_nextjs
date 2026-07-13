"use client";

import Navbar from "@/components/layout/Navbar";
import agents from "@/data/TopBrokers";
import { useParams } from "@/components/shared/navigation";
import { useState, useEffect } from "react";
import {
  FaUsers,
  FaMapMarkerAlt,
  FaGlobe,
  FaPhoneAlt,
  FaWhatsapp,
  FaTimes,
  FaIdBadge,
} from "react-icons/fa";
import { useAuth } from "@/components/shared/clerk";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { getAgentProperties } from "@/services/property";
import JobCard from "@/components/property/job-card";

const AgentProfilePage = () => {
  const { id } = useParams();
  const [open, setOpen] = useState(false);
  const { getToken } = useAuth(); // ✅ CORRECT

  const agent = agents.find((a) => String(a.id) === id);

  const [page, setPage] = useState(1);
const limit = 6;

  const {
    loading: loadingJobs,
    data: agentJobs,
    fn: fnJobs,
    
  } = useFetch(getAgentProperties);

  // ✅ FETCH WITH REAL TOKEN
useEffect(() => {
  if (agent?.id) {
    fnJobs({
      user_id: agent.id,
      page,
      limit,
    });
  }
}, [agent?.id, page]);

  if (!agent) {
    return (
      <>
        <Navbar />
        <div className="mt-32 text-center text-xl font-semibold">
          Agent not found
        </div>
      </>
    );
  }

  const reraId = agent?.reraNo || "N/A";

  return (
    <>
      <Navbar />

      {/* ================= PROFILE CARD ================= */}
      <div className="mt-[4.1rem] flex items-center justify-center py-10 
        bg-gradient-to-r from-pink-50 via-gray-50 to-gray-50 p-6">

        <div className="bg-white rounded-xl shadow-md flex w-full max-w-5xl overflow-hidden">

          {/* LEFT */}
          <div className="w-full sm:w-1/3 flex flex-col items-center p-6 border-r">
            <img
              src={agent.images?.agentPhoto}
              alt={agent.name}
              className="w-36 h-36 rounded-md object-cover border-4 border-green-500"
            />

            {agent.images?.verifiedLogo && (
              <img
                src={agent.images.verifiedLogo}
                alt="Verified"
                className="w-20 h-20 object-contain mx-auto mt-4"
              />
            )}

            <button
              onClick={() => setOpen(true)}
              className="mt-6 bg-green-900 hover:bg-green-800 
              text-white px-6 py-2 rounded-full font-semibold transition"
            >
              Contact Agent
            </button>
          </div>

          {/* RIGHT */}
          <div className="w-full sm:w-2/3 p-6">
            <h2 className="text-2xl font-semibold text-gray-800">
              {agent.name}
            </h2>

            <p className="text-gray-600 font-bold">
              {agent.company || "Independent Agent"}
            </p>

            <p className="text-sm text-gray-500 font-bold">
              Working since: {agent.workingSince}
            </p>

            <div
              className="mt-2 inline-flex items-center gap-2 
              bg-green-100 text-green-800 
              px-3 py-1 rounded-full text-xs sm:text-sm font-semibold"
            >
              <FaIdBadge />
              RERA ID: {reraId}
            </div>

            <div className="flex gap-10 mt-6 border-b pb-4">
              <div>
                <p className="text-xl font-bold">
                  {agentJobs?.count || 0}
                </p>
                <p className="text-sm text-gray-500">
                  Properties For Sale
                </p>
              </div>

              <div>
                <p className="text-xl font-bold">
                  {agent.inventorySold?.gaj || 0}+
                </p>
                <p className="text-sm text-gray-500">
                  Area Sold (Sq. Ft.)
                </p>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-semibold">Deals in</p>
              <p className="text-gray-600 text-sm">
                Residential Plots, Pre-launch, Resale
              </p>
            </div>

            <div className="mt-4">
              <p className="font-semibold">Operates in</p>
              <p className="text-gray-600 text-sm">
                {agent.workingLocation.area}, {agent.workingLocation.city}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= AGENT PROPERTIES ================= */}
      <div className="mt-12 pt-2 mb-10 relative container min-h-screen">
        <div className="max-w-5xl mx-auto mb-8 pl-2">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">
            Properties Posted by {agent.name}
          </h2>
          <div className="w-14 h-1 bg-green-600 mt-2 rounded"></div>
        </div>

        {loadingJobs && (
          <BarLoader className="mt-6" width="100%" color="#36d7b7" />
        )}

        {!loadingJobs && (
          <div className="space-y-6 max-w-5xl mx-auto">
        {agentJobs?.data?.length ? (
  agentJobs.data.map((job) => (
    <JobCard key={job.id} job={job} />
  ))
) : (
              <div className="text-center text-lg sm:text-xl font-semibold text-gray-700 py-20">
                No properties listed by this agent yet.
              </div>
            )}
          </div>
        )}
 <div className="flex items-center justify-center gap-3 mt-12 flex-wrap">
  {/* Previous */}
  <button
    disabled={page === 1}
    onClick={() => setPage((prev) => prev - 1)}
    className="
      px-5 py-2.5
      rounded-xl
      border border-green-200
      bg-white
      text-green-700
      font-medium
      shadow-sm
      hover:bg-green-50
      hover:border-green-400
      transition-all duration-200
      disabled:opacity-40
      disabled:cursor-not-allowed
    "
  >
    ← Previous
  </button>

  {/* Page Indicator */}
  <div
    className="
      px-4 py-2
      rounded-xl
      bg-green-100
      text-green-800
      font-semibold
      text-sm
      shadow-sm
    "
  >
    Page {page}
  </div>

  {/* Next */}
  <button
    disabled={page * limit >= (agentJobs?.count || 0)}
    onClick={() => setPage((prev) => prev + 1)}
    className="
      px-5 py-2.5
      rounded-xl
      bg-green-700
      text-white
      font-medium
      shadow-sm
      hover:bg-green-800
      transition-all duration-200
      disabled:opacity-40
      disabled:cursor-not-allowed
    "
  >
    Next →
  </button>
</div>
      </div>

      {/* ================= CONTACT MODAL ================= */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-xl w-full max-w-sm p-6 relative shadow-lg">

            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-500"
            >
              <FaTimes />
            </button>

            <h3 className="text-xl font-semibold text-center">
              {agent.name}
            </h3>

            <div className="space-y-4 mt-6">
              <a
                href={`tel:${agent.contact.phone}`}
                className="flex justify-center items-center gap-3 
                bg-green-800 text-white py-3 rounded-lg font-semibold"
              >
                <FaPhoneAlt />
                Call Now
              </a>

              <a
                href={`https://wa.me/91${agent.contact.phone}`}
                className="flex justify-center items-center gap-3 
                bg-green-500 text-white py-3 rounded-lg font-semibold"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AgentProfilePage;






