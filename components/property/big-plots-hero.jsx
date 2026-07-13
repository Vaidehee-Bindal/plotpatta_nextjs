import { FaWhatsapp } from "react-icons/fa";
import { Link } from "@/components/shared/navigation";
import { MdLandscape } from "react-icons/md";

const BigPlotsHero = () => {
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
              <MdLandscape className="text-xl" />
              <span>Exclusive for Big Plots</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Sell <span className="text-yellow-300">Large Plots</span><br />
              to Serious Buyers
            </h2>

            <p className="mt-4 text-emerald-100 max-w-xl">
              List plots above <strong>5000 sq.ft</strong> and attract
              developers, investors, and high-budget buyers looking
              for premium land parcels.
            </p>

            {/* CTA */}
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/post-bigchunk-property">
                <button
                  className="px-6 py-3 rounded-xl font-semibold
                  text-green-900 bg-white hover:bg-emerald-50
                  transition-all shadow-md"
                >
                  Post Big Chunk
                </button>
              </Link>

              <a
                href="https://wa.me/918829901400"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button
                  type="button"
                  className="px-6 py-3 rounded-xl font-semibold
                  text-white border border-white/30
                  flex items-center gap-2
                  hover:bg-white/10 transition-all"
                >
                  <FaWhatsapp className="text-green-300 text-lg" />
                  Post via WhatsApp
                </button>
              </a>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-white rounded-2xl shadow-xl p-4 w-[280px]">
              <div
                className="h-44 rounded-xl flex items-center justify-center
                bg-gradient-to-br from-emerald-100 to-lime-100"
              >
                <MdLandscape className="text-emerald-600 text-6xl" />
              </div>

              <p className="mt-3 text-center font-semibold text-gray-800">
                Big Plot Listing
              </p>
              <p className="text-sm text-center text-gray-500">
                Ideal for builders & investors
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BigPlotsHero;




