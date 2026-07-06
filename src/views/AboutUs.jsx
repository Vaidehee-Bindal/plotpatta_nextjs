import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

const AboutUs = () => {
  return (
    <>
    <Helmet>
  <title>About PlotPatta | Trusted Plot Marketplace in Jaipur</title>

  <meta
    name="description"
    content="Discover PlotPatta, a platform created to make plot discovery and property listings transparent and accessible for buyers and sellers in Jaipur."
  />

  <link rel="canonical" href="https://plotpatta.com/aboutus" />

  {/* Open Graph */}
  <meta
    property="og:title"
    content="About PlotPatta | Trusted Plot Marketplace in Jaipur"
  />
  <meta
    property="og:description"
    content="Learn about PlotPatta and how we are simplifying plot buying and selling in Jaipur with transparency and trust."
  />
  <meta property="og:url" content="https://plotpatta.com/aboutus" />
  <meta property="og:type" content="website" />
  <meta
    property="og:image"
    content="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png"
  />

  {/* Twitter */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta
    name="twitter:title"
    content="About PlotPatta | Trusted Plot Marketplace"
  />
  <meta
    name="twitter:description"
    content="Explore PlotPatta’s mission to bring transparency and trust in plot buying and selling."
  />
  <meta
    name="twitter:image"
    content="https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png"
  />

  {/* Schema */}
  <script type="application/ld+json">
    {`
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About PlotPatta",
      "url": "https://plotpatta.com/aboutus",
      "description": "Learn about PlotPatta and our mission to simplify plot buying and selling."
    }
    `}
  </script>
</Helmet>
  
  <div className="bg-white text-gray-800">
      {/* Hero Section */}
     <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-yellow-50 py-20 px-6 lg:px-16">
  
  {/* Background Glow */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-green-200/20 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-72 h-72 bg-yellow-200/20 rounded-full blur-3xl"></div>

  <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
    
    {/* Left Content */}
    <div>
      <span
        className="
          inline-flex items-center
          rounded-full
          bg-green-100
          px-4 py-1.5
          text-sm font-semibold
          text-green-700
          border border-green-200
          shadow-sm
        "
      >
        India’s Trusted Platform For Plot Discovery
      </span>

      <h2 className="mt-6 text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">
        About{" "}
        <span className="text-green-700">
          PlotPatta.com
        </span>
      </h2>

      <p className="mt-6 text-lg text-gray-600 leading-relaxed max-w-xl">
        PlotPatta.com is a dedicated online platform built exclusively for
        plot listings, plot discovery, and direct buyer-seller
        connections across India.
      </p>
    </div>

    {/* Right Cards */}
    <div className="relative">
      <div className="absolute inset-0 bg-gradient-to-br from-green-200/20 to-yellow-200/20 blur-3xl rounded-full"></div>

      <div
        className="
          relative
          rounded-[32px]
          border border-green-100
          bg-white/90
          backdrop-blur
          p-8
          shadow-2xl shadow-green-100/40
        "
      >
        <div className="grid grid-cols-2 gap-5">
          {[
          {
  title: "Customer First",
  desc: "Helping Buyers Find the Right Plot with Trust & Transparency",
},
            {
              title: "Focused",
              desc: "Dedicated Only To Plots & Land",
            },
         {
  title: "Transparent",
  desc: "Verified, Legal & Title Clear Plots",
},
 {
  title: "Wide Range of Plots",
  desc: "Find Residential, Commercial & Industrial Plots in One Place",
},
          ].map((item, i) => (
            <div
              key={i}
              className="
                rounded-2xl
                border border-gray-100
                bg-gradient-to-br
                from-white
                to-green-50/40
                p-5
                hover:shadow-lg
                hover:-translate-y-1
                transition-all duration-300
              "
            >
              <h3 className="text-xl md:text-2xl font-extrabold text-green-700">
                {item.title}
              </h3>

              <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>

  </div>
</section>

      {/* Who We Are */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <span className="text-yellow-600 font-semibold uppercase tracking-widest text-sm">
              Who We Are
            </span>

            <h1 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
              Built Specifically For India’s Plot & Land Market
            </h1>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-10 text-gray-600 text-lg leading-relaxed">
            <p>
              PlotPatta.com is not a generic property portal. We are specialists
              in plots — designed from the ground up to solve the unique
              challenges buyers and sellers face in India’s rapidly evolving
              real estate market.
            </p>

            <p>
              Founded by a seasoned real estate professional with nearly two
              decades of industry experience, PlotPatta.com was built with one
              clear conviction: finding the right plot should be simple,
              transparent, and accessible to everyone.
            </p>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-20 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-yellow-600 font-semibold uppercase tracking-widest text-sm">
              The Problem We Solve
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              India’s Plot Market Is Still Deeply Unorganized
            </h2>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Buying or selling plot often involves scattered listings, lack of
              transparency, limited verification, and dependence on
              intermediaries.
            </p>
          </div>

      <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {[
    "Scattered & inconsistent listings",
    "Lack of pricing & ownership transparency",
    "Difficulty verifying authenticity",
    "Over dependence on brokers",
    "Limited hyperlocal data",
    "Slow & confusing buying experience",
  ].map((item, i) => (
    <div
      key={i}
      className="rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-lg transition"
    >
      <div className="flex items-start gap-4">
        <div className="min-w-[56px] h-14 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-700 font-bold text-2xl">
          0{i + 1}
        </div>

        <p className="text-gray-800 font-semibold text-lg leading-relaxed">
          {item}
        </p>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* What We Offer */}
<section className="py-16 px-6 lg:px-16">
  <div className="max-w-6xl mx-auto">

    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        Built For Buyers & Sellers
      </h2>

      <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
        Everything you need to discover, list, and manage plots across India.
      </p>
    </div>

    <div className="grid lg:grid-cols-2 gap-6">

      {/* Buyers */}
      <div
        className="
          rounded-3xl
          border border-gray-200
          bg-white
          p-7
          shadow-sm
          hover:shadow-xl
          hover:-translate-y-1
          transition-all duration-300
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              w-12 h-12 rounded-2xl
              bg-yellow-400
              flex items-center justify-center
              text-black font-bold text-lg
              shadow-md
            "
          >
            B
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              For Buyers
            </h3>

            <p className="text-sm text-gray-500">
              Discover verified plots faster
            </p>
          </div>
        </div>

        <ul className="mt-7 space-y-4">
          {[
            "Comprehensive plot listings",
            "Advanced filters",
            "Detailed listing pages",
            "Direct seller access",
            "Hyperlocal search",
          ].map((item, i) => (
            <li
              key={i}
              className="
                flex items-start gap-3
                rounded-2xl
                border border-gray-100
                bg-gray-50
                px-4 py-3
                hover:border-yellow-200
                hover:bg-yellow-50/50
                transition
              "
            >
              <div
                className="
                  w-6 h-6 rounded-full
                  bg-yellow-100
                  text-yellow-700
                  flex items-center justify-center
                  text-xs font-bold
                  shrink-0 mt-0.5
                "
              >
                ✓
              </div>

              <span className="text-gray-700 font-medium">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Sellers */}
      <div
        className="
          rounded-3xl
          border border-gray-200
          bg-white
          p-7
          shadow-sm
          hover:shadow-xl
          hover:-translate-y-1
          transition-all duration-300
        "
      >
        <div className="flex items-center gap-3">
          <div
            className="
              w-12 h-12 rounded-2xl
              bg-yellow-400
              flex items-center justify-center
              text-black font-bold text-lg
              shadow-md
            "
          >
            S
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              For Sellers
            </h3>

            <p className="text-sm text-gray-500">
              Reach serious buyers across India
            </p>
          </div>
        </div>

        <ul className="mt-7 space-y-4">
          {[
            "Easy listing creation",
            "Reach serious buyers",
            "Manage listings",
            "Verified buyer trust",
            "Grow visibility",
          ].map((item, i) => (
            <li
              key={i}
              className="
                flex items-start gap-3
                rounded-2xl
                border border-gray-100
                bg-gray-50
                px-4 py-3
                hover:border-yellow-200
                hover:bg-yellow-50/50
                transition
              "
            >
              <div
                className="
                  w-6 h-6 rounded-full
                  bg-yellow-100
                  text-yellow-700
                  flex items-center justify-center
                  text-xs font-bold
                  shrink-0 mt-0.5
                "
              >
                ✓
              </div>

              <span className="text-gray-700 font-medium">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  </div>
</section>

      {/* Mission & Vision */}
  <section className="bg-gradient-to-br from-green-700 to-green-900 py-20 px-6 lg:px-16">
  <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

    {/* Mission */}
    <div
      className="
        rounded-3xl
        border border-white/10
        bg-white/10
        backdrop-blur
        p-8
        shadow-xl
      "
    >
      <span
        className="
          inline-flex items-center
          rounded-full
          bg-yellow-400/15
          border border-yellow-300/20
          px-4 py-1.5
          text-sm font-semibold
          text-yellow-300
        "
      >
        Our Mission
      </span>

      <h3 className="mt-5 text-3xl font-bold leading-tight text-white">
        Making Plot Buying Transparent & Hassle Free
      </h3>

      <p className="mt-6 text-green-100/90 leading-relaxed text-lg">
        Our mission is to create an easy and transparent platform for
        every middle-class plot buyer while making the selling process
        smooth and accessible for sellers.
      </p>
    </div>

    {/* Vision */}
    <div
      className="
        rounded-3xl
        border border-yellow-200/20
        bg-yellow-400
        p-8
        shadow-xl shadow-yellow-500/20
      "
    >
      <span
        className="
          inline-flex items-center
          rounded-full
          bg-black/10
          border border-black/10
          px-4 py-1.5
          text-sm font-semibold
          text-black
        "
      >
        Our Vision
      </span>

      <h3 className="mt-5 text-3xl font-bold leading-tight text-black">
        Building India’s Most Trusted Plot Platform
      </h3>

      <p className="mt-6 text-black/80 leading-relaxed text-lg">
        To become India’s most trusted and comprehensive platform for
        plot and plot transactions — making organized, transparent,
        and accessible real estate a reality for every Indian.
      </p>
    </div>

  </div>
</section>

      {/* Founder Section */}
      <section className="py-20 px-6 lg:px-16">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-yellow-600 font-semibold uppercase tracking-widest text-sm">
              Meet The Founder
            </span>

            <h2 className="mt-4 text-4xl font-bold text-gray-900">
              Anil Dadhich
            </h2>

            <p className="mt-2 text-lg text-yellow-600 font-medium">
              Founder & CEO, PlotPatta.com
            </p>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              With over 18 years of hands-on experience in India’s real estate
              industry across Mumbai, Kolkata, NCR, and Jaipur, Anil Dadhich
              built PlotPatta.com to bring transparency, structure, and trust
              into India’s plot buying & selling ecosystem.
            </p>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              His vision was never to build just another property portal — but
              a platform that genuinely solves the challenges faced by buyers
              and sellers in the plot market.
            </p>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-yellow-100 bg-gradient-to-br from-yellow-50 to-white p-10 shadow-xl">
              <div className="space-y-6">
                {[
                  "18+ Years Industry Experience",
                  "MBA Graduate From Mumbai",
                  "Worked Across Major Indian Markets",
                  "Focused On Transparency & Trust",
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-4 rounded-2xl bg-white p-5 border border-gray-100"
                  >
                    <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center text-yellow-700 font-bold">
                      ✓
                    </div>
                    <p className="font-medium text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 lg:px-16 bg-yellow-400">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-black leading-tight">
            Let’s Build A Better Real Estate Future Together
          </h2>

          <p className="mt-6 text-lg text-black/80 leading-relaxed max-w-3xl mx-auto">
            Whether you are looking for your dream plot, ready to list your
            Plot, or want to partner with us — we would love to hear from you.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="/"
              className="rounded-xl bg-black px-8 py-4 text-white font-semibold hover:bg-gray-900 transition"
            >
              Browse Plots
            </a>

            <a
              href="/plans"
              className="rounded-xl border border-black px-8 py-4 font-semibold hover:bg-black hover:text-white transition"
            >
              List Your Plot For Free
            </a>
          </div>
        </div>
      </section>
    </div>
      </>
  );
};

export default AboutUs;
