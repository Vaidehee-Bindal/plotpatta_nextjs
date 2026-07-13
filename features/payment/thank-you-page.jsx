import { Link } from "@/components/shared/navigation";
import { CheckCircle } from "lucide-react";

const ThankYou = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 to-white px-6">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
        <CheckCircle
          size={80}
          className="mx-auto text-green-600 mb-6"
        />

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Thank You for Subscribing!
        </h1>

        <p className="text-gray-600 text-lg mb-6">
          You're now part of the PlotPatta community.
        </p>

        <p className="text-gray-500 mb-8">
          We'll keep you updated with the latest plot launches,
          hot deals, investment opportunities, and trusted
          property sellers.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition"
          >
            Explore Properties
          </Link>

          <Link
            to="/contact"
            className="px-6 py-3 rounded-lg border border-green-600 text-green-600 font-medium hover:bg-green-50 transition"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;




