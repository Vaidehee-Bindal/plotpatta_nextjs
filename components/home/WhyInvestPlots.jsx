// React import unnecessary with automatic JSX runtime
import { FaChartLine, FaUniversity, FaLeaf, FaHome } from "react-icons/fa";

const reasons = [
  {
    title: "High Appreciation",
    desc: "Plots appreciate faster than built properties, offering higher returns over time.",
    icon: <FaChartLine className="text-blue-500 w-7 h-7" />,
  },
  {
    title: "Lower Investment Risk",
    desc: "Land is a tangible asset with minimal maintenance, making it a safer choice.",
    icon: <FaUniversity className="text-green-500 w-7 h-7" />,
  },
  {
    title: "Freedom to Build",
    desc: "Design and build your dream home or commercial project on your terms.",
    icon: <FaHome className="text-purple-500 w-7 h-7" />,
  },
  {
    title: "Eco-Friendly Future",
    desc: "Plots allow sustainable designs with open green spaces and eco-friendly planning.",
    icon: <FaLeaf className="text-orange-500 w-7 h-7" />,
  },
];

const WhyInvestPlots = () => {
  return (
    <section className="container mx-auto px-4 lg:px-20 mb-10 mt-12 sm:mb-[2.8rem] sm:mt-[5.2rem]">
      <div className="bg-gradient-to-r from-white to-gray-50 p-8 rounded-md shadow-md border">
        {/* Title & Subheading */}
        <h2 className="text-xl md:text-2xl font-extrabold text-gray-800 mb-2">
          Why You Should <span className="text-yellow-500">Invest in Plots</span>
        </h2>
        <p className="text-gray-600 text-sm md:text-base mb-6 max-w-4xl">
          Discover the key advantages of investing in plots — from long-term
          appreciation to the freedom of building your dream home or commercial
          property.
        </p>

        {/* Reason Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl">
          {reasons.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-start border border-gray-300 rounded-lg p-5 hover:shadow-md transition-shadow"
            >
              <div className="mb-3">{item.icon}</div>
              <h3 className="text-gray-800 font-semibold text-base mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyInvestPlots;



