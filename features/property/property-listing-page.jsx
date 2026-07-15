"use client";

import { useEffect, useRef, useState } from "react";
import { useUser } from "@/components/shared/clerk";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import JobCard from "@/components/property/job-card";
import { Slider } from "@/components/ui/slider";
import {  Fragment } from "react";
import featuredProjects from "@/data/featuredProjects";

import { Combobox, Transition } from "@headlessui/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useInView } from 'react-intersection-observer';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getRangeProperties } from "@/services/property";
import { useNavigate, useParams, useSearchParams } from "@/components/shared/navigation";
import { useMemo } from "react"; // already imported probably
import { X } from "lucide-react";
import { Helmet } from "react-helmet-async";
import PlotPattaLoader from "@/components/shared/PlotPattaLoader";
import { cityContent, localityContent, CityContent, LocalityContent } from "@/features/locality/locality-page";


const listingSEO = {
residential: {
title: (city, locality) =>
locality
? `Plots in ${locality}, ${city} | Residential Plots for Sale`
: `Buy Plots in ${city} | Plots for Sale in ${city}`,

description: (city, locality) =>
  locality
    ? `Explore plots in ${locality}, ${city} with verified listings. Compare prices, plot sizes, and locations to find your ideal property.`
    : `Explore verified residential plots in ${city}. Find the best plots for sale across top localities on PlotPatta.`,
},

commercial: {
title: (city, locality) =>
locality
? `Commercial Plots in ${locality}, ${city} | Commercial Land for Sale`
: `Commercial Land for Sale in ${city} | Explore & Buy Today`,

description: (city, locality) =>
locality
? `Explore commercial plots in ${locality}, ${city} on PlotPatta.com. Browse verified listings in prime locations for business and investment.`
: `Explore commercial plots in ${city} on PlotPatta.com. Browse verified listings in prime locations for business and investment.`,

},

industrial: {
title: (city, locality) =>
locality
? `Industrial Plots for Sale in ${locality}, ${city} | Top Deals on PlotPatta.com`
: `Industrial Plots for Sale in ${city} | Top Deals on PlotPatta.com`,

description: (city, locality) =>
locality
? `Discover industrial plots in ${locality}, ${city} on PlotPatta.com. Browse verified listings for manufacturing, warehousing, and investment.`
: `Discover industrial plots in ${city} on PlotPatta.com. Browse verified listings for manufacturing, warehousing, and investment.`,
},
farmhouse: {
title: (city, locality) =>
locality
? `Farmhouse Plots in ${locality}, ${city} | Farmhouse Land for Sale`
: `Farmhouse Plots for Sale in ${city} | Explore Farmhouse Land`,

description: (city, locality) =>
locality
? `Explore farmhouse plots in ${locality}, ${city} on PlotPatta.com. Browse verified land listings for weekend homes, farm stays, and investment.`
: `Explore farmhouse plots in ${city} on PlotPatta.com. Browse verified land listings for weekend homes, farm stays, and investment.`,
},
};

const listingContent = {
  Jaipur: {
    residential: {
      title: "Plots in Jaipur — Buy Verified Land with PlotPatta ",
      intro: "PlotPatta is Jaipur's trusted platform for buying and selling land. We offer a wide range of verified residential plots, commercial plots, and industrial land across Jaipur - all in one place. Whether you are a homebuyer looking to build your own house, an entrepreneur scouting a commercial space, or an investor seeking long-term returns, PlotPatta helps you find the right plot at the right price.",

      sections: [
        {
          content:"Jaipur is one of India's fastest-growing cities, with expanding metro infrastructure, smart city development, and rising demand from homebuyers, businesses, and NRI investors. Buying a plot in Jaipur today means securing your future in a city where land values are growing steadily across every zone."
        },
        {
          content:"At PlotPatta, we have made it simple, transparent, and trustworthy to buy plots in Jaipur. From budget-friendly plots near the outskirts to premium residential layouts in Mansarovar, Jagatpura, and Ajmer Road every listing on PlotPatta is verified and ready for you to explore."
        },
        {
          heading: "Residential Plots in Jaipur",
          content: "PlotPatta lists residential plots across Jaipur's most established and fast-growing localities. Owning a residential plot in Jaipur gives you the freedom to build your dream home exactly the way you want — the right size, the right design, at your own pace. Our residential plot listings cover a wide range of sizes, from compact plots for small families to spacious layouts ideal for bungalows and independent villas."
        },
        {
          content:"Whether you are a first-time buyer looking for an affordable plot in a developing area or an investor looking for a premium layout in an established locality, PlotPatta has residential plots in Jaipur to match every requirement and budget."
        },
        {
          heading:"Buy Plots in Jaipur",
          content:"Buying a plot in Jaipur is one of the most reliable ways to invest in real estate today. Jaipur's land market is driven by Metro Phase II expansion, the Delhi-Mumbai Expressway access, a rising IT corridor near Sitapura, and consistent residential demand from a growing urban population. Areas like Sirsi Road, Achrol, and the southern periphery of Jaipur once considered outskirts are now among the fastest-appreciating zones in the city."
        },
        {
          content:"PlotPatta makes the process of buying plots in Jaipur simple and transparent. Every listing includes complete details, plot dimensions, location, ownership type, legal approval status, and direct seller contact so you can evaluate, compare, and decide without confusion or delay. There are no middlemen and no brokerage charges. You connect directly with landowners and developers."
        }
      ]
    },

     commercial: {
      title: "Commercial Land in Jaipur - Buy Verified Land with PlotPatta.com ",
      intro: "PlotPatta.com is Jaipur’s trusted platform for buying and selling commercial land and plots. We offer a wide range of verified commercial plots, business land parcels, and investment-ready properties across Jaipur all in one place. Whether you are an entrepreneur planning your next business location, a brand looking for retail space, or an investor targeting long-term commercial returns, PlotPatta.com helps you find the right property at the right price.",

      sections: [
        {
          content:"Jaipur is rapidly evolving into a commercial hotspot, with expanding infrastructure, improved connectivity, and rising demand from businesses, retailers, and investors. Buying commercial land in Jaipur today means securing a high-potential asset in a city where business opportunities and land values are growing consistently."
        },
        {
          heading: "Commercial Plots in Jaipur",
          content: "PlotPatta.com lists ommercial plots across Jaipur’s most strategic and high-growth areas. Owning a commercial plot gives you the flexibility to develop your business space exactly the way you want whether it’s a retail shop, office building, showroom, or warehouse. Our commercial plot listings include a wide range of options, from small plots for retail outlets to large land parcels suitable for commercial complexes and industrial use.",
        },
        {
          content: "Whether you are a business owner looking for a prime location, a developer planning a commercial project, or an investor seeking high-return opportunities, PlotPatta.com has commercial plots in Jaipur to match every requirement and budget"
        },
        {
          heading: "Buy Commercial Plots in Jaipur",
          content: "Buying Commercial land in Jaipur is one of the most strategic real estate investments today. The city's industrial growth is driven by strong government support under Rajasthan's industrial policy, RIICO infrastructure development, and rising demand from manufacturing, textiles, gems and jewellery, and logistics sectors."
        },
        {
          content:"Key growth drivers include Metro expansion, better highway connectivity, industrial development near Sitapura, and the rise of new business corridors across the city. Areas like Ajmer Road, Jagatpura, Sirsi Road, and Tonk Road are emerging as strong commercial investment zones with high appreciation potential."
        },
        {
          content:"PlotPatta.com makes the process of buying commercial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying."
        }
      ],

      bottomSection: {
        heading: "Looking for Residential Options?",
        content: (
  <>
    While commercial land is ideal for manufacturing, warehousing, and business operations, many buyers also explore{" "}
    
    <a
      href="/jaipur/residential-plots"
      className="text-green-600 font-semibold hover:underline"
    >
      residential plots in Jaipur
    </a>{" "}
    
    for personal and family investment. You can explore all property types across Jaipur on PlotPatta.com.
  </>
)
      }
    },

    industrial: {
      title: "Industrial Land in Jaipur - Buy Verified Plots with PlotPatta.com",
      intro: "PlotPatta.com is Jaipur's trusted platform for buying and selling industrial land and plots. We offer a wide range of verified industrial plots, RIICO-approved land parcels, warehouse-ready properties, and factory land across Jaipur all in one place. Whether you are a manufacturer setting up a new unit, a logistics company looking for warehouse land, or an investor targeting industrial real estate returns, PlotPatta.com helps you find the right property at the right price.",

      sections: [
        {
          content:"Jaipur is one of Rajasthan's fastest-growing industrial destinations, with well-developed RIICO industrial areas, expanding logistics corridors, strong road and rail connectivity, and rising demand from manufacturing, warehousing, and export-oriented businesses. Buying industrial land in Jaipur today means securing a high-potential asset in a city where industrial activity and land values are growing consistently."
        },
        {
          heading: "Industrial Plots in Jaipur",
          content: "PlotPatta.com lists industrial plots across Jaipur's most strategic and high-growth industrial zones. Owning an industrial plot gives you the flexibility to develop your facility exactly the way you need whether it's a manufacturing unit, warehouse, logistics hub, cold storage facility, or factory complex.",
        },
        {
          content: "Our industrial plot listings include a wide range of options, from compact plots for small manufacturing units to large land parcels suitable for heavy industry, warehousing clusters, and integrated industrial complexes."
        },
        {
          content:"Whether you are a business owner setting up production, a developer planning an industrial park, or an investor seeking stable long-term returns, PlotPatta.com has industrial plots in Jaipur to match every requirement and budget."
        },
        {
          heading: "Buy Industrial Plots in Jaipur",
          content: "Buying industrial land in Jaipur is one of the most strategic real estate investments today. The city's industrial growth is driven by strong government support under Rajasthan's industrial policy, RIICO infrastructure development, and rising demand from manufacturing, textiles, gems and jewellery, and logistics sectors."
        },
        {
          content:"Key growth drivers include RIICO industrial area expansion in Sitapura and Bindayaka, Delhi–Mumbai Industrial Corridor proximity, improved connectivity via NH-48 and NH-21, and rising demand for warehouse and logistics land near Jaipur's ring road. Areas like Sitapura Industrial Area, Vishwakarma Industrial Area, Malviya Industrial Area, and Bindayaka are emerging as strong industrial investment zones with high appreciation potential.PlotPatta.com makes the process of buying industrial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying experience."
        }
      ],

      bottomSection: {
        heading: "Looking for Residential Options?",
        content: (
  <>
    While industrial land is ideal for manufacturing, warehousing, and business operations, many buyers also explore{" "}
    
    <a
      href="/jaipur/residential-plots"
      className="text-green-600 font-semibold hover:underline"
    >
      residential plots in Jaipur
    </a>{" "}
    
    for personal and family investment. You can explore all property types across Jaipur on PlotPatta.com.
  </>
)
      }
    }
  },

   Kota: {
    residential: {
      title: "Plots in Kota — Buy Verified Land with PlotPatta ",
      intro: "PlotPatta is Kota's trusted platform for buying and selling land. We offer a wide range of verified residential plots, commercial plots, and industrial land across Kota all in one place. Whether you are a homebuyer looking to build your own house, an entrepreneur scouting a commercial space, or an investor seeking long-term returns, PlotPatta helps you find the right plot at the right price.",

      sections: [
        {
          content:"Kota is one of Rajasthan's most dynamic cities, renowned as India's education capital and now rapidly emerging as an industrial and commercial hub. With growing infrastructure, expanding urban limits, and strong real estate demand from students, professionals, and investors, buying a plot in Kota today means securing your future in a city that is constantly evolving."
        },
        {
          content:"At PlotPatta, we have made it simple, transparent, and trustworthy to buy plots in Kota. From budget-friendly plots on the outskirts to premium residential layouts in Vigyan Nagar, Talwandi, and Kunhari every listing on PlotPatta is verified and ready for you to explore."
        },
        {
          heading: "Residential Plots in Kota",
          content: "PlotPatta lists residential plots across Kota's most established and fast-growing localities. Owning a residential plot in Kota gives you the freedom to build your dream home exactly the way you want the right size, the right design, at your own pace. Our residential plot listings cover a wide range of sizes, from compact plots for small families to spacious layouts ideal for bungalows and independent villas."
        },
        {
          content:"Whether you are a first-time buyer looking for an affordable plot in a developing area or an investor seeking a premium layout in an established locality, PlotPatta has residential plots in Kota to match every requirement and budget. Popular residential zones include Vigyan Nagar, Talwandi, Kunhari, Mahaveer Nagar, and the emerging sectors along the bypass road."
        },
        {
          heading:"Buy Plots in Kota",
          content:"Buying a plot in Kota is one of the most reliable ways to invest in real estate today. Kota's land market is driven by its thriving education ecosystem, expanding industrial zones, strong demand from coaching institute operators, and consistent residential demand from a growing urban population. Areas like Kunhari, Ladpura, and the southern periphery of Kota once considered outskirts are now among the fastest-appreciating zones in the city."
        },
        {
          content:"PlotPatta makes the process of buying plots in Kota simple and transparent. Every listing includes complete details, plot dimensions, location, ownership type, legal approval status, and direct seller contact so you can evaluate, compare, and decide without confusion or delay. There are no middlemen and no brokerage charges. You connect directly with landowners and developers."
        }
      ]
    },

    commercial: {
    title: "Commercial Land in Kota - Buy Verified Land with PlotPatta.com",

    intro: `PlotPatta.com is Kota's trusted platform for buying and selling commercial land and plots. We offer a wide range of verified commercial plots, business land parcels, and investment-ready properties across Kota all in one place. Whether you are an entrepreneur planning your next business location, a brand looking for retail space, or an investor targeting long-term commercial returns, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Kota is rapidly evolving into a commercial and industrial hub, with a booming coaching industry, expanding RIICO industrial zones, strong highway connectivity via NH-27, and rising demand from businesses, retailers, and investors. Buying commercial land in Kota today means securing a high-potential asset in a city where business opportunities and land values are growing consistently.`
      },
      {
        heading: "Commercial Plots in Kota",
        content: `PlotPatta.com lists commercial plots across Kota's most strategic and high-growth areas. Owning a commercial plot gives you the flexibility to develop your business space exactly the way you want whether it's a retail shop, office building, showroom, or warehouse.`
      },
      {
        content: `Our commercial plot listings include a wide range of options, from small plots for retail outlets to large land parcels suitable for commercial complexes and mixed-use developments.`
      },
      {
        content: `Whether you are a business owner looking for a prime location, a developer planning a commercial project, or an investor seeking high-return opportunities, PlotPatta.com has commercial plots in Kota to match every requirement and budget.`
      },
      {
        heading: "Buy Commercial Plots in Kota",
        content: `Buying commercial land in Kota is one of the most strategic real estate investments today. The city's commercial growth is driven by infrastructure expansion, increasing business activity, and rising demand for retail and office spaces.`
      },
      {
        content: `Key growth drivers include the thriving coaching industry that draws lakhs of students annually, RIICO industrial zone development, NH-27 highway connectivity, and the rise of new business corridors across the city. Areas like DCM Road, Vigyan Nagar, Rangbari Road, and Nayapura are emerging as strong commercial investment zones with high appreciation potential.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While commercial land is ideal for business and investment purposes, many buyers also explore{" "}
          <a
            href="/kota/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Kota
          </a>{" "}
          for building their own homes or for long-term living. If your goal is personal use or family investment, you can also explore a wide range of residential options available across Kota on PlotPatta.com.
        </>
      )
    }
  },

    industrial: {
      title: "Industrial Land in Kota - Buy Verified Plots with PlotPatta.com",
      intro: "PlotPatta.com is Kota's trusted platform for buying and selling industrial land and plots. We offer a wide range of verified industrial plots, RIICO-approved land parcels, warehouse-ready properties, and factory land across Kota all in one place. Whether you are a manufacturer setting up a new unit, a logistics company looking for warehouse land, or an investor targeting industrial real estate returns, PlotPatta.com helps you find the right property at the right price.",

      sections: [
        {
          content:"Kota is Rajasthan's most established industrial city, home to large-scale chemical, engineering, and power sector industries, well-developed RIICO industrial zones, and excellent connectivity via NH-27 and the Kota railway junction one of the busiest in the country. Buying industrial land in Kota today means securing a high-potential asset in a city with a deep industrial legacy and a strong future growth trajectory."
        },
        {
          heading: "Industrial Plots in Kota",
          content: "PlotPatta.com lists industrial plots across Kota's most strategic and established industrial zones. Owning an industrial plot gives you the flexibility to develop your facility exactly the way you need whether it's a manufacturing unit, warehouse, logistics hub, chemical processing plant, or factory complex.",
        },
        {
          content: "Our industrial plot listings include a wide range of options, from compact plots for small manufacturing units to large land parcels suitable for heavy industry, warehousing clusters, and integrated industrial complexes."
        },
        {
          content:"Whether you are a business owner setting up production, a developer planning an industrial park, or an investor seeking stable long-term returns, PlotPatta.com has industrial plots in Kota to match every requirement and budget."
        },
        {
          heading: "Buy Industrial Plots in Kota",
          content: "Buying industrial land in Kota is one of the most strategic real estate investments today. The city's industrial growth is driven by its established base of chemical, fertilizer, and engineering industries, strong RIICO infrastructure, and rising demand from logistics and warehousing sectors."
        },
        {
          content:"Key growth drivers include RIICO industrial zone expansion in Rangbari and Dadwara, Kota's position as a major rail and road freight hub on NH-27, proximity to Rajasthan's power generation corridor, and growing demand for warehousing land from e-commerce and logistics companies. Areas like RIICO Industrial Area, Rangbari Road, DCM Road Industrial Belt, and Dadwara are strong industrial investment zones with consistent appreciation potential.PlotPatta.com makes the process of buying industrial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying experience."
        }
      ],

      bottomSection: {
        heading: "Looking for Residential Options?",
        content: (
  <>
    While industrial land is ideal for manufacturing, warehousing, and business operations, many buyers also explore{" "}
    
    <a
      href="/kota/residential-plots"
      className="text-green-600 font-semibold hover:underline"
    >
      residential plots in Kota
    </a>{" "}
    
    for personal and family investment. You can explore all property types across Kota on PlotPatta.com.
  </>
)
      }
    }
  },

 Ajmer: {
residential: {
  title: "Plots in Ajmer — Buy Verified Land with PlotPatta",

  intro: "PlotPatta is Ajmer's trusted platform for buying and selling land. We offer a wide range of verified residential plots, commercial plots, and industrial land across Ajmer all in one place. Whether you are a homebuyer looking to build your own house, an entrepreneur scouting a commercial space, or an investor seeking long-term returns, PlotPatta helps you find the right plot at the right price.",

  sections: [
    {
      content: "Ajmer, situated at the geographical heart of Rajasthan, is one of the state's most strategically located cities. With its religious significance drawing millions of visitors annually, strong connectivity via the Delhi–Mumbai rail and road corridor, expanding urban infrastructure, and rising real estate demand, buying a plot in Ajmer today means securing your future in a city of immense spiritual, commercial, and residential importance."
    },
    {
      content: "At PlotPatta, we have made it simple, transparent, and trustworthy to buy plots in Ajmer. From affordable plots in developing areas to premium residential layouts in Vaishali Nagar, Ramganj, and Pushkar Road, every listing on PlotPatta is verified and ready for you to explore."
    },
    {
      heading: "Residential Plots in Ajmer",
      content: "PlotPatta lists residential plots across Ajmer's most established and fast-growing localities. Owning a residential plot in Ajmer gives you the freedom to build your dream home exactly the way you want — the right size, the right design, at your own pace. Our residential plot listings cover a wide range of sizes, from compact plots for small families to spacious layouts ideal for bungalows and independent villas."
    },
    {
      content: "Whether you are a first-time buyer looking for an affordable plot in a developing area or an investor seeking a premium layout in an established locality, PlotPatta has residential plots in Ajmer to match every requirement and budget. Popular residential zones include Vaishali Nagar, Ramganj, Pushkar Road, Nasirabad Road, Madar Gate, and the fast-developing areas along the Beawar Road corridor."
    },
    {
      heading: "Buy Plots in Ajmer",
      content: "Buying a plot in Ajmer is one of the most reliable ways to invest in real estate today. Ajmer's land market is driven by year-round religious tourism from Dargah Sharif, expansion of the Ajmer–Jaipur Expressway, a growing industrial base in Nasirabad, and consistent residential demand from an expanding urban population."
    },
    {
      content: "Areas like Pushkar Road, Beawar Road, and the periphery of Ajmer — once considered outskirts — are now among the fastest-appreciating zones in the city."
    },
    {
      content: "PlotPatta makes the process of buying plots in Ajmer simple and transparent. Every listing includes complete details such as plot dimensions, location, ownership type, legal approval status, and direct seller contact so you can evaluate, compare, and decide without confusion or delay. There are no middlemen and no brokerage charges — you connect directly with landowners and developers."
    }
  ]
},

 commercial: {
    title: "Commercial Land in Ajmer - Buy Verified Land with PlotPatta.com",

    intro: `PlotPatta.com is Ajmer's trusted platform for buying and selling commercial land and plots. We offer a wide range of verified commercial plots, business land parcels, and investment-ready properties across Ajmer all in one place. Whether you are an entrepreneur planning your next business location, a brand looking for retail space, or an investor targeting long-term commercial returns, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Ajmer is rapidly evolving into a strategic commercial center in Rajasthan, driven by its position on the Delhi–Mumbai Industrial Corridor, strong religious tourism generating year-round retail and hospitality demand, improved connectivity via NH-58, and rising interest from businesses, retailers, and investors. Buying commercial land in Ajmer today means securing a high-potential asset in a city where business opportunities and land values are growing consistently.`
      },
      {
        heading: "Commercial Plots in Ajmer",
        content: `PlotPatta.com lists commercial plots across Ajmer's most strategic and high-growth areas. Owning a commercial plot gives you the flexibility to develop your business space exactly the way you want whether it's a retail shop, office building, showroom, or warehouse.`
      },
      {
        content: `Our commercial plot listings include a wide range of options, from small plots for retail outlets to large land parcels suitable for commercial complexes and mixed-use developments.`
      },
      {
        content: `Whether you are a business owner looking for a prime location, a developer planning a commercial project, or an investor seeking high-return opportunities, PlotPatta.com has commercial plots in Ajmer to match every requirement and budget.`
      },
      {
        heading: "Buy Commercial Plots in Ajmer",
        content: `Buying commercial land in Ajmer is one of the most strategic real estate investments today. The city's commercial growth is driven by infrastructure expansion, increasing business activity, and rising demand for retail and office spaces.`
      },
      {
        content: `Key growth drivers include Ajmer's position on the Delhi–Mumbai Industrial Corridor, year-round pilgrimage and religious tourism to Dargah Sharif and Pushkar, RIICO industrial zone development near Nasirabad, and the rise of new business corridors across the city. Areas like Vaishali Nagar, Pushkar Road, Nasirabad Road, and Makrana Gate are emerging as strong commercial investment zones with high appreciation potential.`
      },
      {
        content: `PlotPatta.com makes the process of buying commercial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying experience.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While commercial land is ideal for business and investment purposes, many buyers also explore{" "}
          <a
            href="/ajmer/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Ajmer
          </a>{" "}
          for building their own homes or for long-term living. If your goal is personal use or family investment, you can also explore a wide range of residential options available across Ajmer on PlotPatta.com.
        </>
      )
    }
  },

  industrial: {
    title: "Industrial Land in Ajmer - Buy Verified Plots with PlotPatta.com",

    intro: `PlotPatta.com is Ajmer's trusted platform for buying and selling industrial land and plots. We offer a wide range of verified industrial plots, RIICO-approved land parcels, warehouse-ready properties, and factory land across Ajmer all in one place. Whether you are a manufacturer setting up a new unit, a logistics company looking for warehouse land, or an investor targeting industrial real estate returns, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Ajmer is one of Rajasthan's strategically located industrial cities, with strong connectivity via NH-58, proximity to the Delhi–Mumbai Industrial Corridor, and growing RIICO industrial zones. Buying industrial land in Ajmer today means securing a high-potential asset in a city where industrial activity and land values are steadily growing.`
      },
      {
        heading: "Industrial Plots in Ajmer",
        content: `PlotPatta.com lists industrial plots across Ajmer's most strategic and high-growth industrial zones. Owning an industrial plot gives you the flexibility to develop your facility exactly the way you need whether it's a manufacturing unit, warehouse, logistics hub, packaging facility, or factory complex.`
      },
      {
        content: `Our industrial plot listings include a wide range of options, from compact plots for small manufacturing units to large land parcels suitable for heavy industry, warehousing clusters, and integrated industrial complexes.`
      },
      {
        content: `Whether you are a business owner setting up production, a developer planning an industrial park, or an investor seeking stable long-term returns, PlotPatta.com has industrial plots in Ajmer to match every requirement and budget.`
      },
      {
        heading: "Buy Industrial Plots in Ajmer",
        content: `Buying industrial land in Ajmer is one of the most strategic real estate investments today. The city's industrial growth is driven by its central location, strong SME base, RIICO infrastructure, and increasing demand from logistics, packaging, and distribution sectors.`
      },
      {
        content: `Key growth drivers include RIICO industrial zone development in Nasirabad and Pisangan, Ajmer's connectivity via NH-58, and its position as a distribution hub between Jaipur and western Rajasthan. Areas like Nasirabad RIICO Industrial Area, Pisangan, Pushkar Road Industrial Belt, and Makrana Gate are emerging as strong industrial investment zones with high appreciation potential. PlotPatta.com makes the process of buying industrial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying experience.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While industrial land is ideal for manufacturing, warehousing, and business operations, many buyers also explore{" "}
          
          <a
            href="/ajmer/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Ajmer
          </a>{" "}
          
          for personal and family investment. You can explore all property types across Ajmer on PlotPatta.com.
        </>
      )
    }
  }
},

Jodhpur: {
 residential: {
  title: "Plots in Jodhpur — Buy Verified Land with PlotPatta",

  intro: "PlotPatta is Jodhpur's trusted platform for buying and selling land. We offer a wide range of verified residential plots, commercial plots, and industrial land across Jodhpur all in one place. Whether you are a homebuyer looking to build your own house, an entrepreneur scouting a commercial space, or an investor seeking long-term returns, PlotPatta helps you find the right plot at the right price.",

  sections: [
    {
      content: "Jodhpur, the Blue City of Rajasthan, is one of India's most rapidly growing Tier-II cities. With expanding urban limits, a booming tourism economy, strong connectivity via Jodhpur Airport and national highways, and rising NRI investment, buying a plot in Jodhpur today means securing your future in a city that blends heritage with modern growth."
    },
    {
      content: "At PlotPatta, we have made it simple, transparent, and trustworthy to buy plots in Jodhpur. From affordable plots near developing localities to premium residential layouts in Pratap Nagar, Pal Road, and Shastri Nagar, every listing on PlotPatta is verified and ready for you to explore."
    },
    {
      heading: "Residential Plots in Jodhpur",
      content: "PlotPatta lists residential plots across Jodhpur's most established and fast-growing localities. Owning a residential plot in Jodhpur gives you the freedom to build your dream home exactly the way you want — the right size, the right design, at your own pace. Our residential plot listings cover a wide range of sizes, from compact plots for small families to spacious layouts ideal for bungalows and independent villas."
    },
    {
      content: "Whether you are a first-time buyer looking for an affordable plot in a developing area or an investor seeking a premium layout in an established locality, PlotPatta has residential plots in Jodhpur to match every requirement and budget. Popular residential zones include Pratap Nagar, Pal Road, Shastri Nagar, Chopasni Housing Board, and the fast-developing Mandore and Kudi Bhagtasni corridors."
    },
    {
      heading: "Buy Plots in Jodhpur",
      content: "Buying a plot in Jodhpur is one of the most reliable ways to invest in real estate today. Jodhpur's land market is driven by a booming tourism economy, its status as a global handicraft export centre, expanding urban infrastructure, and strong NRI demand."
    },
    {
      content: "Areas like Kudi Bhagtasni, Mandore, and the northern periphery of Jodhpur — once considered outskirts — are now among the fastest-appreciating zones in the city."
    },
    {
      content: "PlotPatta makes the process of buying plots in Jodhpur simple and transparent. Every listing includes complete details such as plot dimensions, location, ownership type, legal approval status, and direct seller contact so you can evaluate, compare, and decide without confusion or delay. There are no middlemen and no brokerage charges — you connect directly with landowners and developers."
    }
  ]
},

commercial: {
    title: "Commercial Land in Jodhpur - Buy Verified Land with PlotPatta.com",

    intro: `PlotPatta.com is Jodhpur's trusted platform for buying and selling commercial land and plots. We offer a wide range of verified commercial plots, business land parcels, and investment-ready properties across Jodhpur all in one place. Whether you are an entrepreneur planning your next business location, a brand looking for retail space, or an investor targeting long-term commercial returns, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Jodhpur is rapidly evolving into a commercial powerhouse in western Rajasthan, with a thriving handicraft and textile export industry, expanding defence and aerospace sectors, improved connectivity via NH-62 and the new Jodhpur airport terminal, and rising demand from businesses, retailers, and investors. Buying commercial land in Jodhpur today means securing a high-potential asset in a city where business opportunities and land values are growing consistently.`
      },
      {
        heading: "Commercial Plots in Jodhpur",
        content: `PlotPatta.com lists commercial plots across Jodhpur's most strategic and high-growth areas. Owning a commercial plot gives you the flexibility to develop your business space exactly the way you want whether it's a retail shop, office building, showroom, or warehouse.`
      },
      {
        content: `Our commercial plot listings include a wide range of options, from small plots for retail outlets to large land parcels suitable for commercial complexes and mixed-use developments.`
      },
      {
        content: `Whether you are a business owner looking for a prime location, a developer planning a commercial project, or an investor seeking high-return opportunities, PlotPatta.com has commercial plots in Jodhpur to match every requirement and budget.`
      },
      {
        heading: "Buy Commercial Plots in Jodhpur",
        content: `Buying commercial land in Jodhpur is one of the most strategic real estate investments today. The city's commercial growth is driven by infrastructure expansion, increasing business activity, and rising demand for retail and office spaces.`
      },
      {
        content: `Key growth drivers include the booming handicraft and furniture export economy, defence sector expansion near Jodhpur Airbase, RIICO industrial development in Basni, and the rise of new business corridors across the city. Areas like Paota, Shastri Nagar, Pratap Nagar, and Basni Industrial Area are emerging as strong commercial investment zones with high appreciation potential.`
      },
      {
        content: `PlotPatta.com makes the process of buying commercial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying experience.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While commercial land is ideal for business and investment purposes, many buyers also explore{" "}
          <a
            href="/jodhpur/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Jodhpur
          </a>{" "}
          for building their own homes or for long-term living. If your goal is personal use or family investment, you can also explore a wide range of residential options available across Jodhpur on PlotPatta.com.
        </>
      )
    }
  },

  industrial: {
    title: "Industrial Land in Jodhpur - Buy Verified Plots with PlotPatta.com",

    intro: `PlotPatta.com is Jodhpur's trusted platform for buying and selling industrial land and plots. We offer a wide range of verified industrial plots, RIICO-approved land parcels, warehouse-ready properties, and factory land across Jodhpur all in one place. Whether you are a manufacturer setting up a new unit, an exporter, or a logistics company looking for warehouse land, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Jodhpur is one of Rajasthan's leading industrial and export hubs, known for its thriving furniture, handicrafts, textile, and defense-related industries. With strong connectivity and growing export demand, buying industrial land in Jodhpur means investing in a high-potential industrial city.`
      },
      {
        heading: "Industrial Plots in Jodhpur",
        content: `PlotPatta.com lists industrial plots across Jodhpur's key industrial zones such as Basni, Boranada, and Mandore. Owning an industrial plot gives you the flexibility to develop manufacturing units, export warehouses, logistics hubs, or production facilities based on your business needs.`
      },
      {
        content: `Our listings include a wide range of options, from compact plots for small and medium enterprises to large land parcels suitable for heavy industries and export-oriented businesses.`
      },
      {
        content: `Whether you are expanding an existing business or setting up a new manufacturing unit, PlotPatta.com offers industrial plots in Jodhpur that match every scale and budget.`
      },
      {
        heading: "Buy Industrial Plots in Jodhpur",
        content: `Buying industrial land in Jodhpur is one of the most strategic real estate investments today. The city's industrial growth is driven by its strong export economy, RIICO infrastructure development, and rising demand for warehousing and logistics land.`
      },
      {
        content: `Key areas include Basni Industrial Area, Boranada Industrial Area, Salawas Road Industrial Belt, and Mandore. With connectivity via NH-62 and Jodhpur Airport, the city is well-positioned for industrial and export growth. PlotPatta.com ensures a transparent buying process with direct seller connections and zero brokerage.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While industrial land is ideal for manufacturing, warehousing, and business operations, many buyers also explore{" "}
          <a
            href="/jodhpur/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Jodhpur
          </a>{" "}
          for personal and family investment. You can explore all property types across Jodhpur on PlotPatta.com.
        </>
      )
    }
  }
},
Udaipur: {
  residential: {
  title: "Plots in Udaipur — Buy Verified Land with PlotPatta",

  intro: "PlotPatta is Udaipur's trusted platform for buying and selling land. We offer a wide range of verified residential plots, commercial plots, and industrial land across Udaipur all in one place. Whether you are a homebuyer looking to build your own house, an entrepreneur scouting a commercial space, or an investor seeking long-term returns, PlotPatta helps you find the right plot at the right price.",

  sections: [
    {
      content: "Udaipur, the City of Lakes, is one of Rajasthan's most sought-after real estate destinations. With a thriving tourism economy, expanding urban infrastructure, growing IT and hospitality sectors, and strong demand from HNIs and NRI investors, buying a plot in Udaipur today means securing your future in a city where heritage and modernity blend seamlessly."
    },
    {
      content: "At PlotPatta, we have made it simple, transparent, and trustworthy to buy plots in Udaipur. From affordable plots in developing localities to premium residential layouts in Hiran Magri, Pratap Nagar, and Bhuwana, every listing on PlotPatta is verified and ready for you to explore."
    },
    {
      heading: "Residential Plots in Udaipur",
      content: "PlotPatta lists residential plots across Udaipur's most established and fast-growing localities. Owning a residential plot in Udaipur gives you the freedom to build your dream home exactly the way you want — the right size, the right design, at your own pace. Our residential plot listings cover a wide range of sizes, from compact plots for small families to spacious layouts ideal for bungalows and independent villas."
    },
    {
      content: "Whether you are a first-time buyer looking for an affordable plot in a developing area or an investor seeking a premium layout in an established locality, PlotPatta has residential plots in Udaipur to match every requirement and budget. Popular residential zones include Hiran Magri, Pratap Nagar, Bhuwana, Shobhagpura, Madhuban, and the fast-developing Bedla and Mavli Road corridors."
    },
    {
      heading: "Buy Plots in Udaipur",
      content: "Buying a plot in Udaipur is one of the most reliable ways to invest in real estate today. Udaipur's land market is driven by its world-class tourism infrastructure, growing hospitality sector, expansion of Udaipur Airport, and consistent demand from a growing urban population and NRI investors."
    },
    {
      content: "Areas like Bhuwana, Mavli Road, and the southern periphery of Udaipur — once considered outskirts — are now among the fastest-appreciating zones in the city."
    },
    {
      content: "PlotPatta makes the process of buying plots in Udaipur simple and transparent. Every listing includes complete details such as plot dimensions, location, ownership type, legal approval status, and direct seller contact so you can evaluate, compare, and decide without confusion or delay. There are no middlemen and no brokerage charges — you connect directly with landowners and developers."
    }
  ]
},
  commercial: {
    title: "Commercial Land in Udaipur - Buy Verified Land with PlotPatta.com",

    intro: `PlotPatta.com is Udaipur's trusted platform for buying and selling commercial land and plots. We offer a wide range of verified commercial plots, business land parcels, and investment-ready properties across Udaipur all in one place. Whether you are an entrepreneur planning your next business location, a brand looking for retail space, or an investor targeting long-term commercial returns, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Udaipur is rapidly evolving into a commercial and tourism-driven business hub, with growing hospitality infrastructure, expanding IT and manufacturing sectors, improved connectivity via NH-48, and rising demand from businesses, retailers, and investors. Buying commercial land in Udaipur today means securing a high-potential asset in a city where business opportunities and land values are growing consistently.`
      },
      {
        heading: "Commercial Plots in Udaipur",
        content: `PlotPatta.com lists commercial plots across Udaipur's most strategic and high-growth areas. Owning a commercial plot gives you the flexibility to develop your business space exactly the way you want whether it's a retail shop, office building, showroom, or warehouse.`
      },
      {
        content: `Our commercial plot listings include a wide range of options, from small plots for retail outlets to large land parcels suitable for commercial complexes and mixed-use developments.`
      },
      {
        content: `Whether you are a business owner looking for a prime location, a developer planning a commercial project, or an investor seeking high-return opportunities, PlotPatta.com has commercial plots in Udaipur to match every requirement and budget.`
      },
      {
        heading: "Buy Commercial Plots in Udaipur",
        content: `Buying commercial land in Udaipur is one of the most strategic real estate investments today. The city's commercial growth is driven by infrastructure expansion, increasing business activity, and rising demand for retail and office spaces.`
      },
      {
        content: `Key growth drivers include tourism-linked commercial demand, RIICO industrial development in Sukher and Debari, improved airport connectivity, and the rise of new business corridors across the city. Areas like Madhuban, Bhuwana, Sukher Road, and Debari are emerging as strong commercial investment zones with high appreciation potential.`
      },
      {
        content: `PlotPatta.com makes the process of buying commercial plots simple and transparent. There are no middlemen and no brokerage charges. You connect directly with landowners and developers, ensuring a smooth and hassle-free buying experience.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While commercial land is ideal for business and investment purposes, many buyers also explore{" "}
          <a
            href="/udaipur/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Udaipur
          </a>{" "}
          for building their own homes or for long-term living. If your goal is personal use or family investment, you can also explore a wide range of residential options available across Udaipur on PlotPatta.com.
        </>
      )
    }
  },

  industrial: {
    title: "Industrial Land in Udaipur - Buy Verified Plots with PlotPatta.com",

    intro: `PlotPatta.com is Udaipur's trusted platform for buying and selling industrial land and plots. We offer a wide range of verified industrial plots, RIICO-approved land parcels, warehouse-ready properties, and factory land across Udaipur all in one place. Whether you are a manufacturer setting up a new unit, a logistics company looking for warehouse land, or an investor targeting industrial real estate returns, PlotPatta.com helps you find the right property at the right price.`,

    sections: [
      {
        content: `Udaipur is a growing industrial hub in southern Rajasthan, driven by its strong base in mining, zinc production, marble and granite processing, and expanding RIICO industrial zones. Buying industrial land in Udaipur today means investing in a city with steady industrial growth and rising land values.`
      },
      {
        heading: "Industrial Plots in Udaipur",
        content: `PlotPatta.com lists industrial plots across Udaipur's key industrial areas. Owning an industrial plot gives you flexibility to develop manufacturing units, marble processing plants, warehouses, logistics hubs, or factory setups as per your business needs.`
      },
      {
        content: `Our listings include options from small plots for SMEs to large land parcels for heavy industries and export-focused businesses.`
      },
      {
        content: `Whether you're starting a manufacturing unit or expanding operations, PlotPatta.com offers industrial plots in Udaipur suited to every scale and budget.`
      },
      {
        heading: "Buy Industrial Plots in Udaipur",
        content: `Buying industrial land in Udaipur is a strategic investment backed by industries like zinc, mining, marble, and logistics.`
      },
      {
        content: `Key areas include Sukher, Debari, Madri RIICO Industrial Area, and Bedla. Strong connectivity via NH-48 and Udaipur Airport further boosts industrial demand. PlotPatta.com ensures a transparent buying process with direct seller connections and zero brokerage.`
      }
    ],

    bottomSection: {
      heading: "Looking for Residential Options?",
      content: (
        <>
          While industrial land is ideal for manufacturing and business operations, many buyers also explore{" "}
          <a
            href="/udaipur/residential-plots"
            className="text-green-600 font-semibold hover:underline"
          >
            residential plots in Udaipur
          </a>{" "}
          for personal investment. Explore all property types on PlotPatta.com.
        </>
      )
    }
  }
}
};

const Property_listingPage = () => {
const navigate = useNavigate();
const { city: cityParam, type: typeParam, locality: localityParam } = useParams();
const [searchParams, setSearchParams] = useSearchParams();
const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
const [allJobs, setAllJobs] = useState([]);

const [showMobileFilters, setShowMobileFilters] = useState(false);
const [showPrice, setShowPrice] = useState(false);






const initialCity = cityParam
  ? cityParam
      .split("-")
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ")
  : "";

const initialType = typeParam
  ? typeParam.replace("-plots", "").replace(/^./, c => c.toUpperCase())
  : "Residential"; // default type

const initialLocality = localityParam
  ? localityParam
      .split("-")
      .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ")
  : "";
const initialSearch = searchParams.get("q") || "";
const initialPostedBy = searchParams.get("postedBy") || "";
const initialPriceMin = searchParams.get("priceMin") || "";
const initialPriceMax = searchParams.get("priceMax") || "";
const initialAreaMin = searchParams.get("areaMin") || "";
const initialAreaMax = searchParams.get("areaMax") || "";
const initialAuthority = searchParams.get("authority") || "";
const initialGated = searchParams.get("isGated") || "";
const initialOpenSides = searchParams.get("openSides") || "";
  

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [inputQuery, setInputQuery] = useState(initialSearch);
  const [city, setCity] = useState(initialCity);
  const [type, setType] = useState(initialType);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [postedBy, setPostedBy] = useState(initialPostedBy);
  const [locality, setLocality] = useState(initialLocality);


  const [priceMin, setPriceMin] = useState(initialPriceMin);
  const [priceMax, setPriceMax] = useState(initialPriceMax);
  const [areaMin, setAreaMin] = useState(initialAreaMin);
  const [areaMax, setAreaMax] = useState(initialAreaMax);
  const [authority, setAuthority] = useState(initialAuthority);
  const [isGated, setIsGated] = useState(initialGated);
  const [openSides, setOpenSides] = useState(initialOpenSides);
  const [selectedRoadWidth, setSelectedRoadWidth] = useState("");

  

  const { isLoaded } = useUser();
 const initialPage = Number(searchParams.get("page")) - 1 || 0;
const [page, setPage] = useState(initialPage);
const PAGE_SIZE = 10;
const scrollRef = useRef(null);


const [hideBillboard, setHideBillboard] = useState(false);

useEffect(() => {
  const handleScroll = () => {
    const seoSection = document.getElementById("seo-content");

    if (!seoSection) return;

    const rect = seoSection.getBoundingClientRect();

    setHideBillboard(rect.top <= 1200);
  };

  window.addEventListener("scroll", handleScroll);

  return () => window.removeEventListener("scroll", handleScroll);
}, []);

const {
  loading: loadingJobs,
  data: response,
  fn: fnJobs,
} = useFetch(getRangeProperties, {
  city: city !== "All" ? city?.toLowerCase() : undefined,
  searchQuery,
  type: type || undefined,
  posted_by: postedBy !== "All" ? postedBy : undefined,
  locality: locality !== "All" ? locality?.toLowerCase() : undefined,
  road_width: selectedRoadWidth || undefined,

  price_min: priceMin ? Number(priceMin) : undefined,
  price_max: priceMax ? Number(priceMax) : undefined,
  area_min: areaMin ? Number(areaMin) : undefined,
  area_max: areaMax ? Number(areaMax) : undefined,

  authority_bodies:
    authority !== "All" && authority ? [authority] : undefined,

  is_gated:
    isGated === "true" ? true : isGated === "false" ? false : undefined,

  open_sides: openSides ? Number(openSides) : undefined,

  // pagination
  limit: PAGE_SIZE,
  offset: page * PAGE_SIZE,
});

const jobs = useMemo(() => {
  return response?.data || [];
}, [response]);

const validJobs = useMemo(() => {
  return allJobs || [];
}, [allJobs]);

const totalResults = response?.count || 0;

const firstRender = useRef(true);

useEffect(() => {
  if (firstRender.current) {
    firstRender.current = false;
    return;
  }

  setPage(0);
}, [
  city,
  searchQuery,
  type,
  postedBy,
  selectedRoadWidth,
  locality,
  priceMin,
  priceMax,
  areaMin,
  areaMax,
  authority,
  isGated,
  openSides,
]);

useEffect(() => {
  const urlPage = Number(searchParams.get("page")) || 1;
  setPage(urlPage - 1);
}, [searchParams]);


useEffect(() => {
  if (!jobs) return;

  setAllJobs(prev => {
    if (page === 0) return jobs;

    const existingIds = new Set(prev.map(j => j.id));
    const filteredJobs = jobs.filter(j => !existingIds.has(j.id));

    return [...prev, ...filteredJobs];
  });
}, [jobs, page]);


const updateURLParams = () => {
  let path = "";

  if (city && city !== "All") {
    path += `/${city.toLowerCase()}`;
  }

  if (type) {
    path += `/${type.toLowerCase()}-plots`;
  }

  if (locality && locality !== "All") {
    path += `/${locality.toLowerCase().replace(/\s+/g, "-")}`;
  }

  const query = new URLSearchParams();

  if (searchQuery) query.set("q", searchQuery);
  if (postedBy) query.set("postedBy", postedBy);
  if (priceMin) query.set("priceMin", priceMin);
  if (priceMax) query.set("priceMax", priceMax);
  if (selectedRoadWidth) query.set("road_width", selectedRoadWidth);
  if (areaMin) query.set("areaMin", areaMin);
  if (areaMax) query.set("areaMax", areaMax);
  if (authority) query.set("authority", authority);
  if (isGated) query.set("isGated", isGated);
  if (openSides) query.set("openSides", openSides);

  // ✅ ADD THIS
if (page > 0) query.set("page", page + 1);

  const finalURL = path + (query.toString() ? `?${query.toString()}` : "");

  navigate(finalURL || "/properties");
};


useEffect(() => {
  if (!loadingJobs) {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
}, [jobs]); // run after new jobs arrive



    // const { city } = useParams(); // city from URL
  const [localities, setLocalities] = useState([]);

useEffect(() => {
  async function fetchLocalities() {
    try {
      const response = await fetch("/api/localities");
      const data = await response.json();

      const filtered = data.filter(
        (loc) => loc.city.toLowerCase() === city.toLowerCase()
      );



      setLocalities(filtered);
    } catch (error) {
      console.error("Error fetching localities:", error);
    }
  }

  if (city) fetchLocalities();
}, [city]);

useEffect(() => {
  if (!isLoaded) return;

  const handler = setTimeout(() => {
    updateURLParams();
  }, 300);

  return () => clearTimeout(handler);
}, [
  isLoaded,
  city,
  searchQuery,
  type,
  postedBy,
  selectedRoadWidth,
  locality,
  priceMin,
  priceMax,
  areaMin,
  areaMax,
  authority,
  isGated,
  openSides,
  page
]);

const isFetchingRef = useRef(false);

useEffect(() => {
 if (!isLoaded || isFetchingRef.current) return;

  const timer = setTimeout(() => {
    if (isFetchingRef.current) return;

    isFetchingRef.current = true;

    fnJobs().finally(() => {
      isFetchingRef.current = false;
    });
  }, 300); // debounce

  return () => clearTimeout(timer);
}, [
  isLoaded,
  city,
  searchQuery,
  type,
  postedBy,
  selectedRoadWidth,
  locality,
  priceMin,
  priceMax,
  areaMin,
  areaMax,
  authority,
  isGated,
  openSides,
  page
]);




const clearFilters = () => {
  setSearchQuery("");
  setInputQuery("");
  setType("Residential"); // or "All" if you prefer
  setPostedBy("");
  setSelectedRoadWidth("");
  setPriceMin("");
  setPriceMax("");
  setAreaMin("");
  setLocality("");
  setAreaMax("");
  setAuthority("");
  setIsGated("");
  setOpenSides("");

  let path = "";

  if (city && city !== "All") {
    path += `/${city.toLowerCase()}`;
  }

  if (type && type !== "All") {
    path += `/${type.toLowerCase()}-plots`;
  }

  navigate(path);
};

const cityList = useMemo(
  () => Object.keys(cityContent),
  []
);
const typeList = useMemo(() => ["Residential", "Commercial", "Industrial", "Farmhouse"], []);
const postedByOptions = useMemo(() => ["Owner", "Agent", "Builder", "All"], []);
const authorityBodies = useMemo(() => ["JDA", "KDA", "Nagar Nigam", "All"], []);

  const [query, setQuery] = useState("");

  const filteredLocalities =
    query === ""
      ? localities
      : localities.filter((loc) =>
          loc.locality.toLowerCase().includes(query.toLowerCase())
        );


const dynamicHeading = (() => {
  const propertyText = totalResults === 1 ? "Plot" : "Plots";

  const typeText = type ? `${type} ` : "";

  if (city && locality) {
    return `${totalResults} ${typeText}${propertyText} for Sale in ${locality}, ${city}`;
  } else if (city) {
    return `${totalResults} ${typeText}${propertyText} for Sale in ${city}`;
  } else {
    return `${totalResults} ${typeText}${propertyText} for Sale`;
  }
})();



const shuffleArray = (arr = []) => {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};
const { cityTopJobs, featuredJobs, normalJobs } = useMemo(() => {
  if (!jobs?.length) {
    return {
      cityTopJobs: [],
      featuredJobs: [],
      normalJobs: [],
    };
  }

  const filtered =
    postedBy && postedBy !== "All"
      ? jobs.filter(j => j?.posted_by === postedBy)
      : jobs;

  return {
    cityTopJobs: filtered.filter(j => j?.is_citytopproject),
    featuredJobs: filtered.filter(
      j => j?.is_featuredproject && !j?.is_citytopproject
    ),
    normalJobs: filtered.filter(
      j => !j?.is_citytopproject && !j?.is_featuredproject
    ),
  };
}, [jobs, postedBy]);



const formattedCity = cityParam
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

const typeSlug = typeParam?.replace("-plots", "");

const pageContent =
  listingContent[city]?.[typeSlug] ||
  listingContent[city]?.residential;

const seoConfig = listingSEO[typeSlug] || listingSEO["residential"];

const formattedLocality = localityParam
  ?.split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

const seoTitle = seoConfig.title(
  formattedCity,
  formattedLocality
);

const seoDescription = seoConfig.description(
  formattedCity,
  formattedLocality
);

const isResidential = typeSlug === "residential";
const isIndustrial = typeSlug === "industrial";

const slugify = (text) =>
  text
    ?.toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const getJobUrl = (job) => {
  return `https://plotpatta.com/properties/${slugify(job.title)}-${job.id}`;
};

const localityProjects =
  featuredProjects[locality?.toLowerCase()] ||
  featuredProjects.default;

const featuredProject = localityProjects[0];
const recommendedProjects = localityProjects.slice(1, 5);


    const baseUrl = localityParam
  ? `https://plotpatta.com/${cityParam}/${typeParam}/${localityParam}`
  : `https://plotpatta.com/${cityParam}/${typeParam}`;

const dynamicSchema =
  isResidential || isIndustrial
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Organization",
            "@id": "https://plotpatta.com/#organization",
            name: "PlotPatta",
            url: "https://plotpatta.com/",
            logo: {
              "@type": "ImageObject",
              url: "https://res.cloudinary.com/dbv77rbsv/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1749716092/plotpatta-03_1_ltav8t.png",
            },
            sameAs: [
              "https://www.instagram.com/plotpatta/",
              "https://www.linkedin.com/company/plotpatta/",
              "https://www.youtube.com/@PlotPatta",
            ],
          },

          {
            "@type": "WebSite",
            "@id": "https://plotpatta.com/#website",
            url: "https://plotpatta.com/",
            name: "PlotPatta",
            publisher: {
              "@id": "https://plotpatta.com/#organization",
            },
          },

        {
  "@type": "CollectionPage",
  "@id": `${baseUrl}/#webpage`,
  url: baseUrl,
  name: seoTitle,
  description: seoDescription,

  isPartOf: {
    "@id": "https://plotpatta.com/#website",
  },

  about: {
    "@id": "https://plotpatta.com/#organization",
  },

  inLanguage: "en-IN",

  mainEntity: {
    "@id": `${baseUrl}/#itemlist`,
  },

  breadcrumb: {
    "@id": `${baseUrl}/#breadcrumb`,
  },
},

          // ✅ CORRECT Breadcrumbs (STATIC)
       {
  "@type": "BreadcrumbList",
  "@id": `${baseUrl}/#breadcrumb`,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://plotpatta.com/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: `${type} Plots in ${city}`,
      item: baseUrl,
    },
        {
        "@type": "ListItem",
        position: 3,
        name: formattedLocality,
        item: baseUrl
      }
  ],
},

          // ✅ CORRECT ItemList (DYNAMIC)
        {
  "@type": "ItemList",
  "@id": `${baseUrl}/#itemlist`,
  name: seoTitle,
  itemListOrder: "https://schema.org/ItemListOrderDescending",
  numberOfItems: Math.min(totalResults, 10),

  itemListElement:
    validJobs.length > 0
      ? validJobs.slice(0, 10).map((job, index) => {
          const url = getJobUrl(job);

          return {
            "@type": "ListItem",
            position: index + 1,
            url,

            item: {
              "@type": "Product",
              name: job.title,
              url,
              image:
                job.images?.[0] ||
                "https://res.cloudinary.com/dz6qkksvj/image/upload/v1777961128/a5be3e5c-2f30-4f0e-8589-b4b0c1f2f065.png",

              offers: job.price
                ? {
                    "@type": "Offer",
                    price: job.price,
                    priceCurrency: "INR",
                    availability: "https://schema.org/InStock",
                  }
                : undefined,

              additionalProperty: [
                job.locality && {
                  "@type": "PropertyValue",
                  name: "Locality",
                  value: job.locality,
                },
                job.rera_id && {
                  "@type": "PropertyValue",
                  name: "RERA ID",
                  value: job.rera_id,
                },
              ].filter(Boolean),
            },
          };
        })
      : undefined,
}
        ],
      }
    : null;



return (
  <>
  
<Helmet
  prioritizeSeoTags
  defer={false}
  key={`${cityParam}-${typeParam}-${page}-${validJobs.length}`}
>
  <title>{seoTitle}</title>

  {/* ✅ SCHEMA ONLY FOR RESIDENTIAL */}
{(isResidential || isIndustrial) && (
  <script type="application/ld+json">
    {JSON.stringify(dynamicSchema)}
  </script>
)}

  {/* ✅ META DESCRIPTION */}
  <meta name="description" content={seoDescription} />

  {/* ✅ OPEN GRAPH */}
  <meta property="og:title" content={seoTitle} />
  <meta property="og:description" content={seoDescription} />

  {/* ✅ ROBOTS */}
  <meta name="robots" content="index, follow"/>

  {/* ✅ CANONICAL */}
<link
  rel="canonical"
  href={baseUrl}
/>

  {/* ✅ PREV */}
{page > 0 && (
  <link
    rel="prev"
    href={`${baseUrl}${page === 1 ? "" : `?page=${page}`}`}
  />
)}

  {/* ✅ NEXT */}

{(page + 1) * PAGE_SIZE < totalResults && (
 <link
  rel="next"
  href={`${baseUrl}?page=${page + 2}`}
/>
)}

</Helmet>
{/* ================= HORIZONTAL FILTER BAR ================= */}
<div className="hidden sm:block sticky top-16 z-40 px-8 py-2 bg-gradient-to-b from-white/95 to-gray-50/95 border-b border-gray-200 shadow-sm backdrop-blur-md">

    {/* ================= PRIMARY FILTER ROW ================= */}
    <div className="flex flex-wrap gap-4 items-end">

      {/* CITY */}
      <div className="min-w-[150px]">
        <label className="text-xs font-semibold text-gray-500">City</label>
        <Select value={city} onValueChange={setCity}>
          <SelectTrigger className="bg-gray-50 border-gray-300 hover:border-green-600 focus:ring-green-600">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            {cityList.map(c => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* LOCALITY */}
      <div className="min-w-[200px]">
        <label className="text-xs font-semibold text-gray-500">Locality</label>
    <Combobox value={locality || ""} onChange={setLocality}>
  <div className="relative">

    <Combobox.Input
      className="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-green-600"
      placeholder="Select locality"
      onChange={(e) => setQuery(e.target.value)}
      displayValue={(val) => val}
    />

    <Transition as={Fragment}>
      <Combobox.Options className="absolute z-50 mt-1 w-full max-h-72 overflow-auto rounded-lg bg-white shadow border">

        <Combobox.Option value="All">
          {({ active }) => (
            <div className={`px-4 py-2 ${active ? "bg-green-600 text-white" : ""}`}>
              All
            </div>
          )}
        </Combobox.Option>

        {filteredLocalities.map((loc) => (
          <Combobox.Option key={loc.locality} value={loc.locality}>
            {({ active }) => (
              <div className={`px-4 py-2 ${active ? "bg-green-600 text-white" : ""}`}>
                {loc.locality}
              </div>
            )}
          </Combobox.Option>
        ))}

      </Combobox.Options>
    </Transition>

  </div>
</Combobox>
      </div>

      {/* PROPERTY TYPE */}
      <div className="min-w-[160px]">
        <label className="text-xs font-semibold text-gray-500">Type</label>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="bg-gray-50 border-gray-300 hover:border-green-600 focus:ring-green-600">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            {typeList.map(t => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* PRICE */}
   {/* PRICE BUTTON */}
<div className="min-w-[160px]">
  <label className="text-xs font-semibold text-gray-500">Price</label>

  <Button
    variant="outline"
    className="w-full justify-between border-gray-300 bg-white hover:border-green-600 hover:bg-green-50 text-gray-700"
    onClick={() => setShowPrice(prev => !prev)}
  >
    {priceMax
      ? `Under ₹${priceMax >= 10000000
          ? `${(priceMax / 10000000).toFixed(1)} Cr`
          : `${(priceMax / 100000).toFixed(1)} Lac`}`
      : "Select Price"}
  </Button>
</div>

      {/* AREA */}
      <div className="min-w-[220px]">
        <label className="text-xs font-semibold text-gray-500">Area (sq ft)</label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min"
            className="bg-gray-50 border-gray-300 focus:ring-green-600"
            value={areaMin}
            onChange={e => setAreaMin(e.target.value)}
          />
          <Input
            type="number"
            placeholder="Max"
            className="bg-gray-50 border-gray-300 focus:ring-green-600"
            value={areaMax}
            onChange={e => setAreaMax(e.target.value)}
          />
        </div>
      </div>

      {/* TOGGLE ADVANCED */}
      <Button
        variant="outline"
        className="border-green-600 text-green-700 hover:bg-green-50"
        onClick={() => setShowAdvanced(prev => !prev)}
      >
        More Filters
      </Button>

      {/* CLEAR */}
<Button
  onClick={clearFilters}
  className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white rounded-lg px-4"
>
  <X size={16} />
  Clear
</Button>

    </div>

    {/* ================= ADVANCED FILTER ROW ================= */}
    {showAdvanced && (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-4 border-t">

        {/* POSTED BY */}
        <Select value={postedBy} onValueChange={setPostedBy}>
          <SelectTrigger className="bg-gray-50 border-gray-300 hover:border-green-600 focus:ring-green-600">
            <SelectValue placeholder="Posted By" />
          </SelectTrigger>
          <SelectContent>
            {postedByOptions.map(p => (
              <SelectItem key={p} value={p}>{p}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* AUTHORITY */}
        <Select value={authority} onValueChange={setAuthority}>
          <SelectTrigger className="bg-gray-50 border-gray-300 hover:border-green-600 focus:ring-green-600">
            <SelectValue placeholder="Authority" />
          </SelectTrigger>
          <SelectContent>
            {authorityBodies.map(a => (
              <SelectItem key={a} value={a}>{a}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* GATED */}
        <Select value={isGated} onValueChange={setIsGated}>
          <SelectTrigger className="bg-gray-50 border-gray-300 hover:border-green-600 focus:ring-green-600">
            <SelectValue placeholder="Gated Society" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">Yes</SelectItem>
            <SelectItem value="false">No</SelectItem>
          </SelectContent>
        </Select>

        {/* OPEN SIDES */}
        <Select value={openSides} onValueChange={setOpenSides}>
          <SelectTrigger className="bg-gray-50 border-gray-300 hover:border-green-600 focus:ring-green-600">
            <SelectValue placeholder="Open Sides" />
          </SelectTrigger>
          <SelectContent>
            {[1,2,3,4].map(n => (
              <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
            ))}
          </SelectContent>
        </Select>

      </div>
    )}
    {/* ================= PRICE PANEL ================= */}
{showPrice && (
  <div className="bg-white rounded-xl border border-gray-200 shadow-lg p-6 space-y-4 transition-all duration-300">

    <h4 className="text-sm font-semibold text-gray-700">
      Select Maximum Price
    </h4>

    <Slider
      min={0}
      max={100000000}
      step={100000}
      value={[Number(priceMax)]}
      onValueChange={([val]) => setPriceMax(val)}
    />

    <div className="flex justify-between text-sm font-semibold text-green-700">
      <span>₹0</span>
      <span>
        ₹{priceMax >= 10000000
          ? `${(priceMax / 10000000).toFixed(1)} Cr`
          : `${(priceMax / 100000).toFixed(1)} Lac`}
      </span>
    </div>

    <div className="flex justify-end gap-3 pt-2">
      <Button
        variant="ghost"
        onClick={() => setShowPrice(false)}
      >
        Cancel
      </Button>

      <Button
        className="bg-green-600 hover:bg-green-700 text-white"
        onClick={() => setShowPrice(false)}
      >
        Apply
      </Button>
    </div>

  </div>
)}

</div>
 <div className="mt-8 container min-h-screen overflow-visible">

  <div className="lg:hidden mb-4 px-2 space-y-3 mt-8">


  <Button
    className="w-full"
    onClick={() => setShowMobileFilters(true)}
  >
    Show Filters
  </Button>

</div>

    {/* ================= MOBILE FILTER DRAWER ================= */}
{showMobileFilters && (
  <div className="fixed inset-0 z-50 bg-black/40 lg:hidden">

    <div className="absolute right-0 top-0 h-full w-[92%] max-w-md bg-white shadow-xl flex flex-col">

      {/* HEADER */}
      <div className="flex justify-between items-center p-4 border-b">
        <h3 className="font-bold text-lg">Filters</h3>

        <Button variant="ghost" onClick={() => setShowMobileFilters(false)}>
          Close
        </Button>
      </div>

      {/* SCROLL AREA */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">

        {/* LOCATION */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold text-gray-500 uppercase">
            Location
          </h4>

          <Select value={city} onValueChange={setCity}>
            <SelectTrigger><SelectValue placeholder="City" /></SelectTrigger>
            <SelectContent>
              {cityList.map(c => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Combobox value={locality || ""} onChange={setLocality}>
            <div className="relative">
              <Combobox.Input
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="Locality"
                onChange={e => setQuery(e.target.value)}
                displayValue={val => val}
              />

              <Transition as={Fragment}>
                <Combobox.Options className="absolute z-50 mt-1 w-full max-h-72 overflow-auto rounded-lg bg-white shadow border">
                  <Combobox.Option value="All">
                    {({ active }) => (
                      <div className={`px-4 py-2 ${active ? "bg-indigo-600 text-white" : ""}`}>
                        All
                      </div>
                    )}
                  </Combobox.Option>

                  {filteredLocalities.map(loc => (
                    <Combobox.Option key={loc.locality} value={loc.locality}>
                      {({ active }) => (
                        <div className={`px-4 py-2 ${active ? "bg-indigo-600 text-white" : ""}`}>
                          {loc.locality}
                        </div>
                      )}
                    </Combobox.Option>
                  ))}
                </Combobox.Options>
              </Transition>
            </div>
          </Combobox>
        </div>

        {/* PROPERTY */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold text-gray-500 uppercase">
            Property
          </h4>

          <Select value={type} onValueChange={setType}>
            <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
            <SelectContent>
              {typeList.map(t => (
                <SelectItem key={t} value={t}>{t}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={postedBy} onValueChange={setPostedBy}>
            <SelectTrigger><SelectValue placeholder="Posted By" /></SelectTrigger>
            <SelectContent>
              {postedByOptions.map(p => (
                <SelectItem key={p} value={p}>{p}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* PRICE */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-gray-500 uppercase">
            Price Range
          </h4>

          <Slider
            min={0}
            max={100000000}
            step={100000}
            value={[Number(priceMax)]}
            onValueChange={([val]) => setPriceMax(val)}
          />

          <p className="text-sm font-medium text-gray-700">
            Max ₹{priceMax >= 10000000
              ? `${(priceMax / 10000000).toFixed(1)} Cr`
              : `${(priceMax / 100000).toFixed(1)} Lac`}
          </p>
        </div>

        {/* AREA */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-gray-500 uppercase">
            Plot Area
          </h4>

          <div className="flex gap-2">
            <Input
              type="number"
              placeholder="Min sq ft"
              value={areaMin}
              onChange={e => setAreaMin(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Max sq ft"
              value={areaMax}
              onChange={e => setAreaMax(e.target.value)}
            />
          </div>
        </div>

        {/* EXTRA */}
        <div className="space-y-4">
          <h4 className="text-xs font-semibold text-gray-500 uppercase">
            Extra
          </h4>

          <Select value={authority} onValueChange={setAuthority}>
            <SelectTrigger><SelectValue placeholder="Authority" /></SelectTrigger>
            <SelectContent>
              {authorityBodies.map(a => (
                <SelectItem key={a} value={a}>{a}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={isGated} onValueChange={setIsGated}>
            <SelectTrigger><SelectValue placeholder="Gated" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Yes</SelectItem>
              <SelectItem value="false">No</SelectItem>
            </SelectContent>
          </Select>

          <Select value={openSides} onValueChange={setOpenSides}>
            <SelectTrigger><SelectValue placeholder="Open Sides" /></SelectTrigger>
            <SelectContent>
              {[1,2,3,4].map(n => (
                <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

      </div>

      {/* FOOTER */}
      <div className="p-4 border-t flex gap-3">
        <Button
          className="w-full"
          onClick={() => setShowMobileFilters(false)}
        >
          Apply
        </Button>

        <Button
          variant="outline"
          className="w-full"
          onClick={clearFilters}
        >
          Clear
        </Button>
      </div>

    </div>
  </div>
)}

<div
  ref={scrollRef}
  className="
    w-full
    px-3
    lg:px-4
  "
>

  {/* ================= SECTION 1 ================= */}
  {/* LISTINGS + BILLBOARD */}

 {/* ================= LISTINGS + BILLBOARD ================= */}
<div
className="
  grid
  grid-cols-1
  lg:grid-cols-[minmax(0,1fr)_300px]
  xl:grid-cols-[minmax(0,1fr)_360px]
  gap-4
  lg:gap-6
  items-start
"
>

  {/* LEFT SIDE - LISTINGS */}
  <div className="min-w-0">

    <h1
      className="
        text-green-700
        font-extrabold
        text-xl
        sm:text-3xl
        text-center
        mt-4
      "
    >
      {dynamicHeading}
    </h1>

  {loadingJobs && (
  <PlotPattaLoader text="Finding the best plots for you..." />
)}

    {!loadingJobs && (
      <div
        className="
          space-y-6
          pb-10
          mt-12
        "
        ref={ref}
      >
        {(cityTopJobs.length ||
          featuredJobs.length ||
          normalJobs.length) ? (
          <>
            {cityTopJobs.map((job, index) => (
              <JobCard
                key={job.id}
                index={index}
                job={job}
                savedInit={job?.saved?.length > 0}
              />
            ))}

            {featuredJobs.map((job, index) => (
              <JobCard
                key={job.id}
                index={index + cityTopJobs.length}
                job={job}
                savedInit={job?.saved?.length > 0}
              />
            ))}

            {normalJobs.map((job, index) => (
              <JobCard
                key={job.id}
                index={
                  index +
                  cityTopJobs.length +
                  featuredJobs.length
                }
                job={job}
                savedInit={job?.saved?.length > 0}
              />
            ))}
          </>
        ) : (
          <div
            className="
              flex
              items-center
              justify-center
              h-[60vh]
            "
          >
            <div
              className="
                text-center
                text-xl
                sm:text-3xl
                font-semibold
                text-gray-700
                space-y-2
              "
            >
              <p>No Properties Found 😢</p>

              <p className="text-sm text-gray-500">
                Try adjusting your filters or check back later.
              </p>
            </div>
          </div>
        )}
      </div>
    )}

    {/* PAGINATION */}
   <div className="
        flex
        justify-center
        items-center
        gap-4
        mt-6
        pb-8
      ">

        {/* PREV */}
        <Button
          variant="outline"
          className="
            px-5
            py-2
            rounded-lg
            border-gray-300
            hover:border-green-600
            hover:text-green-700
          "
          onClick={() => {

            const newPage =
              Math.max(
                0,
                page - 1
              );

            setPage(newPage);

            const query =
              new URLSearchParams(
                window.location.search
              );

            if (newPage === 0) {

              query.delete("page");

            } else {

              query.set(
                "page",
                newPage + 1
              );
            }

            navigate(
              `${window.location.pathname}${
                query.toString()
                  ? `?${query.toString()}`
                  : ""
              }`
            );
          }}
          disabled={
            page === 0 ||
            loadingJobs
          }
        >
          ← Prev
        </Button>

        {/* PAGE */}
        <span className="
          px-5
          py-2
          text-sm
          sm:text-base
          font-semibold
          bg-gray-100
          rounded-lg
        ">
          Page {page + 1}
        </span>

        {/* NEXT */}
        <Button
          className="
            px-5
            py-2
            rounded-lg
            bg-green-600
            hover:bg-green-700
            text-white
          "
          onClick={() => {

            const newPage =
              page + 1;

            setPage(newPage);

            const query =
              new URLSearchParams(
                window.location.search
              );

            query.set(
              "page",
              newPage + 1
            );

            navigate(
              `${window.location.pathname}?${query.toString()}`
            );
          }}
          disabled={
            loadingJobs ||
            (page + 1) *
              PAGE_SIZE >=
              totalResults
          }
        >
          Next →
        </Button>

      </div>

  </div>

{/* RIGHT SIDE - HOUSING STYLE */}
<div className="hidden lg:block">
  <div className="sticky top-[100px] space-y-4">

    {/* FEATURED PROJECT */}
    {featuredProject && (
      <div className="bg-white rounded-xl border overflow-hidden shadow-sm">
        <img
          src={featuredProject.image}
          alt={featuredProject.title}
          className="w-full h-[220px] object-cover"
        />

        <div className="p-4">
          <span className="inline-flex px-2 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">
            Premium Project
          </span>

          <h3 className="font-bold text-lg mt-3 text-[#1F4B43]">
            {featuredProject.title}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {featuredProject.locality}, {featuredProject.city}
          </p>

          <div className="flex items-center justify-between mt-3">
            <span className="text-sm font-medium text-gray-700">
              {featuredProject.size}
            </span>

            <span className="text-sm font-bold text-[#1F4B43]">
              {featuredProject.price}
            </span>
          </div>

          <Button
            className="w-full mt-4 bg-[#1F4B43] hover:bg-[#173830]"
            onClick={() => navigate(featuredProject.link)}
          >
            View Project
          </Button>
        </div>
      </div>
    )}

    {/* RECOMMENDED PROJECTS */}
    {recommendedProjects.length > 0 && (
      <div className="bg-white rounded-xl border p-4 shadow-sm">
        <h3 className="font-semibold text-gray-800 mb-3">
          Recommended Projects
        </h3>

        <div className="space-y-3">
          {recommendedProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => navigate(project.link)}
              className="
                flex
                gap-3
                cursor-pointer
                rounded-lg
                p-2
                hover:bg-gray-50
                transition
              "
            >
              <img
                src={project.image}
                alt={project.title}
                className="
                  w-20
                  h-16
                  rounded-md
                  object-cover
                  flex-shrink-0
                "
              />

              <div>
                <h4 className="text-sm font-medium line-clamp-2">
                  {project.title}
                </h4>

                <p className="text-xs text-gray-500 mt-1">
                  {project.locality}, {project.city}
                </p>

                <p className="text-xs font-medium text-[#1F4B43] mt-1">
                  {project.price}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    )}

    {/* ADVERTISEMENT */}
    <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-xl p-5 text-white shadow-sm">
      <h3 className="font-bold text-lg">
        List Your Property
      </h3>

      <p className="text-sm mt-2 text-green-50">
        Reach thousands of buyers on PlotPatta.
      </p>

      <Button
        className="
          mt-4
          w-full
          bg-white
          text-green-700
          hover:bg-gray-100
        "
        onClick={() => navigate("/post-property")}
      >
        Post Property Free
      </Button>
    </div>

  </div>
</div>

</div>

  {/* ================= SECTION 2 ================= */}
  {/* SEO CONTENT FROM LOCALITY PAGE UI */}

    </div>

</div>
  <div className="w-full">
{locality && locality !== "All" ? (
    <LocalityContent locality={locality} type={type} />
  ) : (
    <CityContent city={city} type={type} />
  )}
  </div>
  
  </>
);

};

export default Property_listingPage;



 









