"use client";

import { useState } from "react";
import { FaWhatsapp, FaTimes } from "react-icons/fa";

const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(true);

  const phoneNumber = "918829901400";

  const message = encodeURIComponent(
    "Hi, I’m interested in PlotPatta. I’d like to buy a plot or list my property. Please guide me."
  );

  const handleClick = () => {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "whatsapp_click",
      event_category: "engagement",
      event_label: window.location.pathname,
    });
  };

  if (!isVisible) {
    return (
      <button
        type="button"
        aria-label="Show WhatsApp support"
        onClick={() => setIsVisible(true)}
        className="
          fixed bottom-5 left-5 z-50
          bg-[#25D366]
          hover:bg-[#1ebe5d]
          text-white
          p-4
          rounded-full
          shadow-lg
          transition-all duration-300
          hover:scale-105
        "
      >
        <FaWhatsapp size={24} />
      </button>
    );
  }

  return (
    <div className="fixed bottom-5 left-5 z-50 flex items-center gap-2">
      {/* Close Button */}
      <button
        type="button"
        aria-label="Hide WhatsApp support"
        onClick={() => setIsVisible(false)}
        className="
          bg-white
          text-gray-600
          hover:text-red-500
          shadow-md
          rounded-full
          w-8 h-8
          flex items-center justify-center
          transition-all duration-300
        "
      >
        <FaTimes size={14} />
      </button>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PlotPatta on WhatsApp"
        onClick={handleClick}
        className="
          group
          relative
          flex items-center gap-3
          bg-[#25D366]
          hover:bg-[#1ebe5d]
          text-white
          px-4 py-3
          rounded-full
          shadow-xl
          transition-all duration-300
          hover:scale-105
          backdrop-blur-md
        "
      >
        {/* Glow Effect */}
        <span className="absolute inset-0 rounded-full bg-green-800 opacity-20 animate-pulse" aria-hidden="true"></span>

        {/* Icon */}
        <FaWhatsapp size={22} className="relative z-10" />

        {/* Text */}
        <div className="hidden sm:flex flex-col relative z-10 leading-tight">
          <span className="text-sm font-semibold">
            WhatsApp Us
          </span>
          <span className="text-[11px] opacity-90">
            Quick Support
          </span>
        </div>
      </a>
    </div>
  );
};

export default WhatsAppButton;




