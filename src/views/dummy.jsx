import React from "react";
import { Link } from "react-router-dom";
import { MdArticle } from "react-icons/md";

const BlogHero = () => {
  return (
    <section className="container mx-auto mt-10 px-4 lg:px-[5.4rem] mb-16">
      <div
        className="rounded-2xl overflow-hidden shadow-xl
        bg-gradient-to-r from-[#064e3b] via-[#047857] to-[#16a34a]"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 p-8 sm:p-12">

          {/* LEFT CONTENT */}
          <div className="text-white">
            <div className="flex items-center gap-2 text-emerald-200 font-semibold mb-3">
              <MdArticle className="text-xl" />
              <span>PlotPatta Insights</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold leading-tight">
              Learn Before You <span className="text-yellow-300">Invest</span><br />
              Smart Real Estate Blogs
            </h1>

            <p className="mt-4 text-emerald-100 max-w-xl">
              Explore expert guides, location insights, and investment tips
              to buy plots in Kota, Jaipur & beyond with confidence.
            </p>

            {/* CTA */}
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/blog">
                <button
                  className="px-6 py-3 rounded-xl font-semibold
                  text-green-900 bg-white hover:bg-emerald-50
                  transition-all shadow-md"
                >
                  Explore Blogs
                </button>
              </Link>

              <Link to="/kota/residential-plots">
                <button
                  className="px-6 py-3 rounded-xl font-semibold
                  text-white border border-white/30
                  hover:bg-white/10 transition-all"
                >
                  View Properties
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-white rounded-2xl shadow-xl p-4 w-[280px]">
              
              <div
                className="h-44 rounded-xl flex items-center justify-center
                bg-gradient-to-br from-emerald-100 to-lime-100"
              >
                <MdArticle className="text-emerald-600 text-6xl" />
              </div>

              <p className="mt-3 text-center font-semibold text-gray-800">
                Latest Blogs
              </p>

              <p className="text-sm text-center text-gray-500">
                Tips, guides & investment insights
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BlogHero;