"use client";

import React, { useState } from "react";
import { FaPhoneAlt, FaWhatsapp, FaTimes } from "react-icons/fa";

const BrokerCard = ({ broker }) => {
  const [open, setOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <div className="sm:w-auto h-auto bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden flex-shrink-0 transition hover:shadow-lg duration-300">
        
        {/* Top Section */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3 flex items-center justify-between">
          
          <div className="flex items-center gap-3">

            {/* ✅ Image / Fallback */}
            {!imgError && broker.agentImage ? (
              <img
                src={broker.agentImage}
                alt={broker.name}
                onError={() => setImgError(true)}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-white"
              />
            ) : (
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white text-blue-600 font-bold flex items-center justify-center border-2 border-white">
                {broker.name?.charAt(0)?.toUpperCase() || "N"}
              </div>
            )}

            <div className="min-w-0">
              <h4 className="text-white text-sm sm:text-base font-bold truncate max-w-[160px]">
                {broker.name}
              </h4>
              <p className="text-white/90 text-xs sm:text-sm truncate max-w-[160px]">
                {broker.contact.location}
              </p>
            </div>
          </div>

          {/* Badge */}
          {broker.badge ? (
            <img
              src={broker.badge}
              alt="Verified"
              onError={(e) => (e.target.style.display = "none")}
              className="w-12 h-12 object-contain"
            />
          ) : null}
        </div>

        {/* Company Info */}
        <div className="px-4 py-3 border-b">
          <h5 className="font-semibold text-gray-900 truncate">
            {broker.company}
          </h5>

          <p className="text-sm text-gray-900">
            Operating Since: {broker.since || "N/A"}
          </p>

          <p className="text-sm text-gray-900">
            Buyers Served: {broker.buyers || "N/A"}
          </p>
        </div>

        {/* Contact Button */}
        <div className="px-4 py-3">
          <button
            onClick={() => setOpen(true)}
            className="w-full text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition rounded-md py-2"
          >
            Contact Agent
          </button>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/30 px-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm relative">

            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              <FaTimes />
            </button>

            {/* Content */}
            <div className="p-6 text-center">

              <h3 className="text-lg font-bold text-gray-900">
                {broker.name}
              </h3>

              <p className="text-sm text-gray-500 mb-5">
                Contact Agent
              </p>

              <div className="flex gap-3">
                
                {/* Call */}
                <a
                  href={`tel:${broker.contact.phone}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 text-white py-2 rounded-md text-sm font-semibold"
                >
                  <FaPhoneAlt /> Call
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${broker.contact.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2 rounded-md text-sm font-semibold"
                >
                  <FaWhatsapp /> WhatsApp
                </a>

              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default BrokerCard;



