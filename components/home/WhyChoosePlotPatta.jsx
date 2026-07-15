"use client";

// React import unnecessary with automatic JSX runtime

const WhyChoosePlotPatta = () => {
  const points = [
    {
      title: "Unique Focus",
      desc: "India’s first and only platform dedicated exclusively to plots, solving one of the most unorganized segments in real estate.",
    },
    {
      title: "Brand Meaning",
      desc: "Plot = universal search for land. Patta = government-recognized ownership document. Together, they stand for authentic, legal, and trusted deals.",
    },
    {
      title: "Problem-Solving",
      desc: "A single platform where builders, brokers, and customers connect directly to ensure genuine buyers, genuine sellers, and transparent transactions at fair market value.",
    },
  ];

  return (
    <section className="container mx-auto px-4 lg:px-20 py-12">
      <div className="flex flex-col lg:flex-row items-center gap-14">
        {/* Image Section */}
     <div className="w-full lg:w-1/2 h-[300px] sm:h-[400px] lg:h-[500px]">
 <img
  src="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,c_fill,w_600/v1780306789/pexels-anastasia-shuraeva-5495063_sze96g_1_lt7yas.webp"
  srcSet={`
    https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,c_fill,w_400/v1780306789/pexels-anastasia-shuraeva-5495063_sze96g_1_lt7yas.webp 400w,
    https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,c_fill,w_600/v1780306789/pexels-anastasia-shuraeva-5495063_sze96g_1_lt7yas.webp 800w,
    https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:eco,c_fill,w_600/v1780306789/pexels-anastasia-shuraeva-5495063_sze96g_1_lt7yas.webp 1200w
  `}
  sizes="(max-width: 768px) 100vw, 50vw"
  alt="Plots and real estate aerial view"
  className="rounded-lg shadow-lg w-full h-full object-cover"
  loading="lazy"
  decoding="async"
/>
</div>


        {/* Text Section */}
        <div className="w-full lg:w-1/2">
          <h2 className="text-xl md:text-3xl font-extrabold text-gray-800 mb-6">
            Why Choose <span className="text-yellow-500">PlotPatta.com</span>?
          </h2>

          <div className="space-y-6">
            {points.map((point, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {point.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  {point.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoosePlotPatta;




