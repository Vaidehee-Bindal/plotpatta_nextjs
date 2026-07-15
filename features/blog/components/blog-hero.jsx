import React from "react";
import { Link } from "@/components/shared/navigation";
import { MdArticle } from "react-icons/md";

const BlogHero = () => {
  return (
    <section className="w-full mt-0 mb-12">

      {/* FULL WIDTH BACKGROUND */}
      <div
        className="w-full rounded-none md:rounded-none
        bg-gradient-to-r from-[#064e3b] via-[#047857] to-[#16a34a]"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-12 pt-24 pb-12 md:pt-28 md:pb-16">

          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">

            {/* LEFT CONTENT */}
            <div className="text-white">
              <div className="flex items-center gap-2 text-emerald-200 font-semibold mb-3">
                <MdArticle className="text-xl" />
                <span>PlotPatta Insights</span>
              </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.25] md:leading-[1.3] tracking-tight max-w-2xl">
  Learn Before You <span className="text-yellow-300">Invest</span><br />
  Smart Real Estate Blogs
</h2>

<p className="mt-6 text-emerald-100 max-w-lg text-base md:text-lg leading-relaxed">
  Explore expert guides, location insights, and investment tips
  to buy plots in Jaipur, Kota & beyond with confidence.
</p>

              {/* CTA */}
          <div className="mt-6 flex flex-wrap gap-4">
  <Link to="/jaipur/residential-plots">
    <button
      className="px-6 py-3 rounded-xl font-semibold
      text-green-900 bg-white hover:bg-emerald-50
      transition-all shadow-md"
    >
      Explore Plots
    </button>
  </Link>

  <Link to="/plans">
    <button
      className="px-6 py-3 rounded-xl font-semibold
      text-white border border-white/30
      hover:bg-white/10 transition-all"
    >
      List Your Plot For Free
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
                  Tips, guides & insights
                </p>

              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
};

export default BlogHero;



