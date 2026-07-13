"use client";

import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    question: "How can I find plots in my city on PlotPatta?",
    answer:
      "You can easily explore residential, commercial, and industrial plots by selecting your city like Jaipur, Kota, or Ajmer. Use filters to refine by location, budget, and type.",
  },
  {
    question: "Are the plots listed on PlotPatta verified?",
    answer:
      "Yes, we ensure that listings go through a verification process. However, we still recommend users verify documents and legal status before finalizing any purchase.",
  },
  {
    question: "Can brokers and builders list properties on PlotPatta?",
    answer:
      "Absolutely. Brokers and builders can register on PlotPatta and list their properties to connect with genuine buyers and investors.",
  },
  {
    question: "Is PlotPatta free for buyers?",
    answer:
      "Yes, buyers can explore listings and view details for free. Additional premium features may be introduced in future phases.",
  },
  {
    question: "How do I contact the seller or agent?",
    answer:
      "Each listing includes contact details of the broker, builder, or owner. You can directly call or send an enquiry through the platform.",
  },
  {
    question: "Why should I invest in plots instead of flats?",
    answer:
      "Plots generally offer better long-term appreciation, flexibility in construction, and lower maintenance costs compared to flats.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="mt-6 mb-14 px-2 sm:mt-6 bg-transparent py-0 rounded-2xl">
      <div className="container mx-auto px-3 lg:px-20">
        
        {/* Heading */}
        <div className="px-2 text-left">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 inline-block">
            Frequently Asked Questions
            <span className="block w-12 h-1 bg-black rounded-full mt-2"></span>
          </h2>

          <p className="mt-3 text-gray-600 text-base max-w-lg">
            Everything you need to know about buying, selling, and investing in plots on PlotPatta.
          </p>
        </div>

        {/* FAQ List */}
        <div className="mt-10 space-y-4 px-2">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="border border-gray-200 rounded-xl bg-gray-50 hover:bg-white transition"
              >
                {/* Question */}
                <button
                  onClick={() => toggle(index)}
                  className="w-full flex justify-between items-center p-5 text-left"
                >
                  <span className="text-base font-semibold text-gray-900">
                    {faq.question}
                  </span>

                  <span className="text-indigo-600">
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </span>
                </button>

                {/* Answer */}
                <div
                  className={`px-5 overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-40 pb-5" : "max-h-0"
                  }`}
                >
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;



