import { useState } from "react";
import { Helmet } from "react-helmet-async";

const Contactus = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    
    <>
      <Helmet>
        <title>Contact Us | Plot Buying & Listing Support</title>

        <meta
          name="description"
          content="Get in touch with PlotPatta for property listing assistance, buyer inquiries, or platform support related to plots and land listings."
        />

        <link rel="canonical" href="https://plotpatta.com/contact-us" />

        {/* Open Graph */}
        <meta property="og:title" content="Contact Us | Plot Buying & Listing Support" />
        <meta
          property="og:description"
          content="Get in touch with PlotPatta for property listing assistance, buyer inquiries, or platform support related to plots and land listings."
        />
        <meta property="og:url" content="https://plotpatta.com/contact-us" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact PlotPatta" />
        <meta
          name="twitter:description"
          content="Get in touch with PlotPatta for buying, selling, or investment queries."
        />
      </Helmet>
      
      <div className="bg-[#f9f9f9] text-gray-800 mt-20">
        <main className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-4 py-10 mb-12">
          <div className="flex flex-col md:flex-row gap-12 lg:gap-20 items-center md:items-start">
            {/* Left: Contact Info */}
            <div className="md:w-1/2 space-y-8">
              <div className="text-sm text-green-700 uppercase font-semibold">
                Connect with PlotPatta
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Get in Touch with Our Team
              </h2>

              <div className="space-y-6 border-t border-gray-300 pt-6">
                <div>
                  <div className="uppercase text-xs font-semibold text-gray-600 mb-1">Opening Hours</div>
                  <p className="text-sm sm:text-base">
                    Monday to Saturday <br /> 10:00 AM – 7:00 PM
                  </p>
                </div>

                <div>
                  <div className="uppercase text-xs font-semibold text-gray-600 mb-1">Email</div>
                  <p className="text-sm sm:text-base text-green-800 font-medium">contact@plotpatta.com</p>
                </div>

                <div>
                  <div className="uppercase text-xs font-semibold text-gray-600 mb-1">Phone</div>
                  <p className="text-sm sm:text-base text-green-800 font-medium">+91 89556 65566</p>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="text-xl sm:text-2xl font-semibold mb-3">We're Here to Help</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Questions about plots, site visits, or investments? Reach out and our team will respond promptly!
                </p>

                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-gradient-to-r from-green-700 to-emerald-500 hover:from-green-800 hover:to-emerald-600 text-white uppercase text-sm font-semibold px-6 py-3 tracking-wider rounded shadow transition-transform transform hover:scale-105"
                >
                  Write a Message
                </button>
              </div>
            </div>

            {/* Right: Decorative Panel */}
            <div className="md:w-1/2 w-full h-64 md:h-auto rounded-xl bg-gradient-to-r from-green-50 to-emerald-100 flex items-center justify-center shadow-inner">
              <div className="text-center p-6">
                <h4 className="text-2xl font-bold text-green-800 mb-2">Let's Build Dreams Together</h4>
                <p className="text-sm text-green-700 max-w-xs mx-auto">
                  Discover your perfect plot and make smart investments with PlotPatta by your side.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-2xl shadow-2xl p-6 w-[90%] max-w-md relative animate-fade-in">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
            >
              &times;
            </button>

            <h3 className="text-xl font-bold mb-4 text-green-800">Send a Message to PlotPatta</h3>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:border-green-700"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:border-green-700"
              />
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:border-green-700"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-green-700 to-emerald-500 hover:from-green-800 hover:to-emerald-600 text-white uppercase font-semibold px-4 py-2 rounded transition-transform transform hover:scale-105"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Contactus;
