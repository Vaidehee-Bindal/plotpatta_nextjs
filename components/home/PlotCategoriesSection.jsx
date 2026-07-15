"use client";

// React import unnecessary with automatic JSX runtime
import { FaHome, FaBuilding, FaIndustry } from "react-icons/fa";
import { useNavigate } from "@/components/shared/navigation";

const getCityContent = (city) => {
  const cityName = city || "Jaipur";

  return [
 {
  title: `Residential Plots in ${cityName}`,
  desc: `Buy residential plots in ${cityName} to build your dream home in prime and fast-growing locations with high appreciation potential.`,
  tag: "Best for Living",
  img: "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,dpr_auto,w_620/v1780397117/resid_1_s6bmki.webp",
  icon: <FaHome />,
  link: `/${cityName.toLowerCase()}/residential-plots`,
},
{
  title: `Commercial Plots in ${cityName}`,
  desc: `Explore commercial plots in ${cityName} ideal for shops, offices, and high-return investment opportunities.`,
  tag: "High ROI",
  img: "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,dpr_auto,w_620/v1780396957/commercial_1_1_1_1_cw36ea.webp",
  icon: <FaBuilding />,
  link: `/${cityName.toLowerCase()}/commercial-plots`,
},
{
  title: `Industrial Plots in ${cityName}`,
  desc: `Invest in industrial plots near ${cityName} for warehouses, factories, and scalable business expansion.`,
  tag: "Business Growth",
  img: "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,dpr_auto,w_620/v1780396956/industrial_1_1_1_iv2pvq.webp",
  icon: <FaIndustry />,
  link: `/${cityName.toLowerCase()}/industrial-plots`,
},
  ];
};

const PlotCategories = ({ selectedCity }) => {
  const categories = getCityContent(selectedCity);
  const navigate = useNavigate();

  return (
    <section className="mt-10 mb-10 px-2 sm:mt-12 py-2 rounded-2xl">
      <div className="container mx-auto px-3 lg:px-20">
        
        {/* Heading */}
        <div className="px-2">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 inline-block tracking-tight">
            Explore Plots in {selectedCity}
            <span className="block w-12 h-1 bg-black rounded-full mt-1"></span>
          </h2>

          <p className="mt-2 text-gray-600 text-sm max-w-md leading-relaxed">
            Discover premium residential, commercial, and industrial plots in{" "}
            <span className="font-medium text-gray-800">{selectedCity}</span> with verified listings and high growth potential.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8 px-2">
          {categories.map((item, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm hover:shadow-xl transition duration-500"
            >
              
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
            <img
  src={item.img}
  alt={item.title}
  loading="lazy"
  decoding="async"
  width="640"
  height="480"
  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
/>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Tag */}
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs px-3 py-1 rounded-full font-medium shadow">
                  {item.tag}
                </span>

                {/* Icon */}
                <div className="absolute top-3 right-3 text-white bg-black/40 p-2 rounded-full text-sm">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="absolute bottom-3 left-4 text-white font-semibold text-lg leading-tight">
                  {item.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col justify-between min-h-[150px]">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>

                {/* CTA */}
              <button
  onClick={(e) => {
    e.stopPropagation();
    navigate(item.link);
  }}
  className="mt-4 w-fit px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition shadow-sm"
>
  Explore Now →
</button>
              </div>

              {/* Hover Border Glow */}
             <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-indigo-500/40 transition duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PlotCategories;




