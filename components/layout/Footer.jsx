"use client";

import { Link } from "@/components/shared/navigation";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import { useState } from "react";
import { useNavigate } from "@/components/shared/navigation";



const socialIcons = [
  {
    icon: <FaInstagram size={18} />,
    label: "Instagram",
    url: "https://www.instagram.com/plotpatta/?utm_source=ig_web_button_share_sheet",
  },

  {
    icon: <FaFacebookF size={18} />,
    label: "Facebook",
    url: "https://www.facebook.com/sharer/sharer.php?u=https://www.facebook.com/profile.php?id=61575751906222",
  },

  {
    icon: <FaYoutube size={18} />,
    label: "YouTube",
    url: "https://www.youtube.com/@PlotPatta",
  },

  {
    icon: <FaLinkedinIn size={18} />,
    label: "LinkedIn",
    url: "https://www.linkedin.com/company/plotpatta/",
  },

  {
    icon: <FaXTwitter size={18} />,
    label: "Twitter",
    url: "https://x.com/Plotpattaindia",
  },
];

const Footer = () => {


  const navigate = useNavigate();


const [formData, setFormData] = useState({
  name: "",
  email: "",
  phone: "",
  interest: "",
});

const handleChange = (e) => {
  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });
};

const [subscribing, setSubscribing] = useState(false);


const handleSubmit = async (e) => {
  e.preventDefault();
  setSubscribing(true);

  try {
    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("interest", formData.interest);

    const response = await fetch(
      "https://script.google.com/macros/s/AKfycbxo656zSwFK0qfml91Zxq3oCpnxUrG30k_k6njcu87XfrJTmPmAdMBqQipnwdl4Rq2v/exec",
      {
        method: "POST",
        body: formDataToSend,
      }
    );

    if (response.ok) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        interest: "",
      });

      navigate("/thankyou");
    }
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  } finally {
    setSubscribing(false);
  }
};




  return (
    <footer className="bg-gray-100 text-black px-6 sm:px-10 md:px-16 py-12 border-t border-gray-200">
      <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-12">
        {/* LEFT SECTION */}
        <div className="md:flex-1 max-w-xl">
          <h2 className="text-green-700 text-2xl sm:text-3xl font-semibold mb-3 leading-tight">
            Stay Updated with PlotPatta
          </h2>

          <p className="text-sm sm:text-base text-[#555] mb-5">
            Subscribe for updates on top plots,
            hot deals, and trusted sellers near you.
          </p>

<form
  className="space-y-4"
  onSubmit={handleSubmit}
>

<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
  {/* Name */}
  <div className="flex flex-col">
    <label
      htmlFor="name"
      className="text-xs font-medium mb-1 uppercase"
    >
      Name*
    </label>

    <input
      id="name"
      name="name"
      type="text"
      value={formData.name}
      onChange={handleChange}
      placeholder="Enter your name"
      className="bg-white border border-gray-300 px-4 py-2 text-sm rounded focus:outline-none focus:border-[#145c52]"
      required
    />
  </div>

  {/* Email */}
  <div className="flex flex-col">
    <label
      htmlFor="email"
      className="text-xs font-medium mb-1 uppercase"
    >
      Email*
    </label>

    <input
      id="email"
      name="email"
      type="email"
      value={formData.email}
      onChange={handleChange}
      placeholder="Enter your email"
      className="bg-white border border-gray-300 px-4 py-2 text-sm rounded focus:outline-none focus:border-[#145c52]"
      required
    />
  </div>

  {/* Contact Number */}
  <div className="flex flex-col">
    <label
      htmlFor="phone"
      className="text-xs font-medium mb-1 uppercase"
    >
      Contact Number*
    </label>

    <input
      id="phone"
      name="phone"
      type="tel"
      value={formData.phone}
      onChange={handleChange}
      placeholder="Enter your mobile number"
      pattern="[0-9]{10}"
      maxLength={10}
      className="bg-white border border-gray-300 px-4 py-2 text-sm rounded focus:outline-none focus:border-[#145c52]"
      required
    />
  </div>

  {/* Plot Interest */}
  <div className="flex flex-col">
    <label
      htmlFor="interest"
      className="text-xs font-medium mb-1 uppercase"
    >
      Plot Interest*
    </label>

    <select
      id="interest"
      name="interest"
      value={formData.interest}
      onChange={handleChange}
      className="bg-white border border-gray-300 px-4 py-2 text-sm rounded focus:outline-none focus:border-[#145c52]"
      required
    >
      <option value="">Select Interest</option>
      <option value="Residential Plot">Residential Plot</option>
      <option value="Commercial Plot">Commercial Plot</option>
      <option value="Farm Land">Farm Land</option>
      <option value="Investment Plot">Investment Plot</option>
    </select>
  </div>
</div>

  <button
    type="submit"
    disabled={subscribing}
    className="w-full sm:w-auto px-6 py-3 rounded text-sm uppercase tracking-wider bg-gradient-to-r from-green-700 to-emerald-500 hover:from-green-800 hover:to-emerald-600 text-white transition-all duration-300 hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed"
  >
    {subscribing ? (
      <span className="flex items-center gap-2">
        <svg
          className="animate-spin h-5 w-5"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
        Subscribing...
      </span>
    ) : (
      "Subscribe"
    )}
  </button>
</form>

   <p className="text-sm mt-4 text-[#555]">
  We respect your privacy and will only use your email to send relevant plot updates and offers.
</p>
        </div>

        {/* RIGHT SECTION */}
        <div className="flex flex-wrap gap-12 text-sm sm:text-base justify-between">
          {/* COMPANY */}
          <div>
            <h3 className="uppercase text-sm font-bold tracking-widest mb-3 text-green-700">
              Company
            </h3>

            <ul className="space-y-1">
              <li>
                <Link
                  to="/about"
                  className="hover:underline"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/careers"
                  className="hover:underline"
                >
                  Careers
                </Link>
              </li>

              <li>
                <Link
                  to="/services"
                  className="hover:underline"
                >
                  Services
                </Link>
              </li>
                 <li>
                <Link
                  to="/blogs"
                  className="hover:underline"
                >
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <h3 className="uppercase text-sm font-bold tracking-widest mb-3 text-green-700">
              Support
            </h3>

            <ul className="space-y-1">
              <li>
                <Link
                  to="/contact"
                  className="hover:underline"
                >
                  Contact Us
                </Link>
              </li>

              <li>
                <Link
                  to="/faq"
                  className="hover:underline"
                >
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* PARTNER */}
          <div>
            <h3 className="uppercase text-sm font-bold tracking-widest mb-3 text-green-700">
              Partner With Us
            </h3>

            <ul className="space-y-1">
              <li>
                <Link
                  to="/contact"
                  className="hover:underline"
                >
                  Broker
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:underline"
                >
                  Builder
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:underline"
                >
                  Investor
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:underline"
                >
                  Banks
                </Link>
              </li>
            </ul>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="uppercase text-sm font-bold tracking-widest mb-3 text-green-700">
              Explore
            </h3>

            <ul className="space-y-1">
              <li>
                <Link
                  to="/"
                  className="hover:underline"
                >
                  City's Top Project
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="hover:underline"
                >
                  Hot Deals
                </Link>
              </li>

              <li>
                <Link
                  to="/"
                  className="hover:underline"
                >
                  Pre-Launch Projects
                </Link>
              </li>
            </ul>
          </div>

          {/* MOBILE SOCIAL */}
          <div className="sm:hidden block mt-6">
            <div className="flex gap-4">
              {socialIcons.map((item, index) => (
                <a
                  key={index}
                  href={item.url}
                  aria-label={item.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#145c52] rounded-full p-2 w-10 h-10 flex items-center justify-center hover:bg-[#0f4d44] transition"
                >
                  <span className="text-white">
                    {item.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <hr className="border-gray-300 my-6" />

      {/* BOTTOM */}
      <div className="flex flex-col sm:flex-row justify-between items-center text-xs sm:text-sm text-[#555]">
        <div className="flex gap-4 items-center text-center sm:text-left">
          <span>
            © 2025 PlotPatta – Your trusted plot
            partner, operated by NextWave Plotpatta
            Soft Tech Solution Pvt Limited
          </span>

          {/* DESKTOP SOCIAL */}
          <div className="hidden sm:flex gap-3 ml-4">
            {socialIcons.map((item, index) => (
              <a
                key={index}
                href={item.url}
                aria-label={item.label}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#145c52] rounded-full p-2 w-10 h-10 flex items-center justify-center hover:bg-[#0f4d44] transition"
              >
                <span className="text-white">
                  {item.icon}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;





