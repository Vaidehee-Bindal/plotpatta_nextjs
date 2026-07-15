"use client";

import { useNavigate } from "@/components/shared/navigation";
import { useEffect, useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaTimes, FaIdBadge } from "react-icons/fa";
import { getAgentPropertyCount } from "@/services/property";


const AgentCard = ({ agent = {} }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleCardClick = () => {
    if (open) return;
    if (!agent?.id) return;
    navigate(`/agents/${agent.id}`);
  };

  const [propertyCount, setPropertyCount] = useState(0);

  useEffect(() => {
    const fetchPropertyCount = async () => {
      if (!agent?.id) return;

      const count = await getAgentPropertyCount(
        null,
        {},
        { user_id: agent.id },
      );

      setPropertyCount(count || 0);
    };

    fetchPropertyCount();
  }, [agent?.id]);

  const phone = agent?.contact?.phone;
  const reraId = agent?.reraNo || agent?.reraNo;

  const getOptimizedAgentImage = (url) => {
    if (!url) return "/placeholder-agent.png";

    if (url.includes("res.cloudinary.com")) {
      return url.replace(
        "/upload/",
        "/upload/f_auto,q_auto:eco,w_200,h_200,c_fill,dpr_auto/",
      );
    }

    return url;
  };

const areaData = agent?.workingLocation?.area;

const areas = Array.isArray(areaData)
  ? areaData
  : typeof areaData === "string"
    ? areaData.split(",").map(item => item.trim()).filter(Boolean)
    : [];

const displayedAreas =
  areas.length > 1
    ? `${areas[0]} +${areas.length - 1} more`
    : areas[0] || "";

const locationText = [displayedAreas, agent?.workingLocation?.city]
  .filter(Boolean)
  .join(", ");

 const formatArea = (value = 0) => {
  if (value >= 10000000) return `${Math.round(value / 10000000)} Cr`;
  if (value >= 100000) return `${Math.round(value / 100000)} Lakh`;
  if (value >= 1000) return `${Math.round(value / 1000)}K`;
  return value;
};

  return (
    <>
      <div className="flex items-center justify-center mb-4 sm:mb-6">
        <div
          onClick={handleCardClick}
          className="
      cursor-pointer
      bg-white
      rounded-2xl
      shadow-sm hover:shadow-md
      transition-all duration-300
      w-full max-w-6xl
      border border-yellow-300
      hover:border-green-400
      overflow-hidden
      flex flex-col lg:flex-row
    "
        >
          {/* LEFT SECTION */}
          <div
            className="
        w-full
        lg:w-[320px]
        xl:w-[360px]
        flex flex-col items-center
        px-4 py-6
        md:px-5 md:py-7
        lg:px-6 lg:py-8
        lg:border-r
        bg-gradient-to-br
        from-emerald-400
        via-emerald-100
        to-green-100
      "
          >
            <div
              className="
          bg-white/80
          backdrop-blur-lg
          rounded-2xl
          shadow-lg
          p-4 md:p-5
          flex flex-col items-center
          w-full
          max-w-[280px]
        "
            >
              {/* IMAGE */}
              <img
                src={getOptimizedAgentImage(agent?.images?.agentPhoto)}
                alt={agent?.name || "Agent"}
                loading="lazy"
                decoding="async"
                width={128}
                height={128}
                className="
            w-24 h-24
            md:w-28 md:h-28
            lg:w-32 lg:h-32
            rounded-2xl
            object-cover
            border-4 border-green-700
            shadow-md
          "
                onError={(e) => {
                  e.target.src = "/placeholder-agent.png";
                }}
              />

              {/* VERIFIED */}
              {agent?.images?.verifiedLogo && (
                <img
                  src={agent.images.verifiedLogo}
                  alt="Verified"
                  className="
              w-12 h-12
              md:w-14 md:h-14
              object-contain
              mt-3
            "
                />
              )}

              {/* CONTACT BUTTON */}
              {phone && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(true);
                  }}
                  className="
              mt-4
              w-full
              bg-gradient-to-r
              from-green-800 to-green-600
              hover:from-green-700
              hover:to-green-500
              text-white
              px-4 py-2.5
              rounded-xl
              text-sm
              font-medium
              shadow-sm hover:shadow
              transition-all duration-200
            "
                >
                  Contact Agent
                </button>
              )}
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div
            className="
        flex-1
        px-4 py-5
        md:px-6 md:py-6
        lg:px-8 lg:py-7
      "
          >
            {/* HEADER */}
            <div className="flex flex-col gap-2">
          <h2
  className="
    text-base
    sm:text-lg
    md:text-xl
    lg:text-2xl
    font-semibold
    text-gray-800
    leading-tight
    line-clamp-1
  "
>
  {agent?.name || "Unnamed Agent"}
</h2>

              <p className="text-sm md:text-base text-gray-600 truncate">
                {agent?.company || "Independent Agent"}
              </p>

              {/* RERA */}
           <div
  className="
    inline-flex
    max-w-full
    items-center
    gap-1 sm:gap-2
    bg-green-100
    text-green-800
    px-2 sm:px-3
    py-1
    rounded-full
    text-[10px] sm:text-xs md:text-sm
    font-semibold
    overflow-hidden
  "
>
  <FaIdBadge className="shrink-0" />

  <span className="truncate">
    RERA: {reraId || "N/A"}
  </span>
</div>

              <p className="text-xs md:text-sm text-gray-500 font-bold">
                Working since: {agent?.workingSince || "—"}
              </p>
            </div>

            {/* STATS */}
            <div
              className="
          grid
          grid-cols-2
          gap-4 md:gap-6
          mt-5
          border-b
          pb-5
        "
            >
              <div>
                <p className="text-xl md:text-2xl font-bold text-green-700">
                  {propertyCount}
                </p>

                <p className="text-xs md:text-sm text-gray-500 truncate">
                  Plots For Sale
                </p>
              </div>

              <div>
  <p className="text-xl md:text-2xl font-bold text-green-700">
  {formatArea(agent?.inventorySold?.gaj)}+
</p>

<p className="text-xs md:text-sm text-gray-500 truncate">
  Sq. Yd. Sold
</p>
              </div>
            </div>

            {/* INFO */}
            <div className="mt-5 space-y-4">
         <div>
  <p className="text-sm font-semibold">Specialization</p>

  <p className="text-xs md:text-sm text-gray-600">
    Plots & Land Investments
  </p>
</div>

              <div>
                <p className="text-sm font-semibold">Operates in</p>

    <p className="text-xs md:text-sm text-gray-600 truncate">
  {locationText || "N/A"}
</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTACT MODAL */}
      {open && phone && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-white rounded-xl w-full max-w-sm p-6 relative shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 text-gray-500"
            >
              <FaTimes />
            </button>

            <h3 className="text-xl font-semibold text-center">{agent?.name}</h3>
            <p className="text-sm text-center text-gray-500 mb-6">
              {agent?.company || "Independent Agent"}
            </p>

            <div className="space-y-4">
              <a
                href={`tel:${phone}`}
                className="flex justify-center items-center gap-3 
                bg-green-800 text-white py-3 rounded-lg font-semibold"
              >
                <FaPhoneAlt />
                Call Now
              </a>

              <a
                href={`https://wa.me/91${phone}`}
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

export default AgentCard;

