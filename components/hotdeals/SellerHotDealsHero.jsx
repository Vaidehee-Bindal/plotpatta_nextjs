import { FaWhatsapp, FaFire } from "react-icons/fa";
import { Link } from "@/components/shared/navigation";

const SellerHotDealsHero = () => {
  return (
    <section className="container mx-auto mt-6 px-4 lg:px-[5.4rem] sm:mt-10 mb-10">
      <div
      className="mx-autu rounded-xl overflow-hidden
bg-gradient-to-r from-[#b91c1c] via-[#ef4444] to-[#ef4444]
shadow-xl"

      >
        <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 p-8 sm:p-12">
          
          {/* Left Content */}
          <div className="text-white">
            <div className="flex items-center gap-2 text-orange-200 font-semibold mb-3">
              <FaFire />
              <span>Hot Deals for Sellers</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
              Sell Faster with <span className="text-yellow-300">Hot Deals</span>
            </h2>

            <p className="mt-4 text-red-100 max-w-xl">
              Feature your property as a Hot Deal to get higher visibility,
              faster enquiries, and serious buyers at the right price.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-wrap gap-4">
          <Link to="/post-hotdeal">
  <button
    className="px-6 py-3 rounded-xl font-semibold text-red-700
    bg-white hover:bg-red-50 transition-all shadow-md"
  >
    Post Hot Deal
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
    flex items-center gap-2 hover:bg-white/10 transition-all"
  >
    <FaWhatsapp className="text-green-400 text-lg" />
    Post via WhatsApp
  </button>
</a>

            </div>
          </div>

          {/* Right Card */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-white rounded-2xl shadow-xl p-4 w-[260px]">
              <div className="h-44 bg-gradient-to-br from-red-100 to-orange-100 rounded-xl flex items-center justify-center">
                <FaFire className="text-red-500 text-5xl" />
              </div>
              <p className="mt-3 text-center font-semibold text-gray-800">
                Hot Deal Listing
              </p>
              <p className="text-sm text-center text-gray-500">
                Boosted for faster selling
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SellerHotDealsHero;




