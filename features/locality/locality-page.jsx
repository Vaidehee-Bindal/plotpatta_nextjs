"use client";

import { useState, useEffect } from "react";
import { Link, useParams } from "@/components/shared/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import localitiesData from "@/data/localities.json";



const cityContent = {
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
          content:"Whether you are a first time buyer looking for an affordable plot in a developing area or an investor looking for a premium layout in an established locality, PlotPatta has residential plots in Jaipur to match every requirement and budget."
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
      title: "Commercial Land in Jaipur - Buy Verified Land with PlotPatta.com",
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
},
Kishangarh: {
  residential: {
    title: "Plots in Kishangarh - Buy Verified Land with PlotPatta",
    intro: "PlotPatta lists verified residential plots across Kishangarh, including Madanganj, Gandhi Nagar, Mahesh Nagar, Tilak Nagar, RIICO Industrial Area, Sawantsar, and nearby growing localities.",
    sections: [
      {
        heading: "Residential Plots in Kishangarh",
        content: "Kishangarh is a fast-growing real estate market with strong connectivity to Ajmer and Jaipur, marble industry activity, and steady demand for plotted development. Browse residential plots for home construction, family investment, and long-term land appreciation."
      }
    ]
  },
  commercial: {
    title: "Commercial Plots in Kishangarh - Buy Verified Land with PlotPatta",
    intro: "Explore verified commercial land and plots in Kishangarh for shops, offices, showrooms, warehouses, and investment-ready business locations.",
    sections: [
      {
        heading: "Commercial Plots in Kishangarh",
        content: "Kishangarh's marble trade, highway access, and growing residential zones support demand for commercial land across established and emerging localities."
      }
    ]
  },
  industrial: {
    title: "Industrial Plots in Kishangarh - Buy Verified Land with PlotPatta",
    intro: "Explore industrial plots and land parcels in Kishangarh for manufacturing, warehousing, marble-related businesses, logistics, and long-term investment.",
    sections: [
      {
        heading: "Industrial Plots in Kishangarh",
        content: "With RIICO Industrial Area and strong regional connectivity, Kishangarh is well suited for industrial and warehouse land buyers."
      }
    ]
  },
  farmhouse: {
    title: "Farmhouse Plots in Kishangarh - Buy Verified Land with PlotPatta",
    intro: "Explore farmhouse plots and open land around Kishangarh for weekend homes, private retreats, farm stays, and lifestyle investment.",
    sections: [
      {
        heading: "Farmhouse Land in Kishangarh",
        content: "Kishangarh offers farmhouse plot opportunities near peaceful developing pockets with access to city conveniences and regional road connectivity."
      }
    ]
  }
}
};

const localityContent = {
  "Jagatpura": {
  Residential: [
    {
      type: "h2",
      content: "Plots in Jagatpura, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for plots in Jagatpura, Jaipur? Jagatpura is one of Jaipur's fastest-growing residential locations, known for its excellent connectivity, modern infrastructure, and strong investment potential. With proximity to educational institutions, IT hubs, and Jaipur Airport, Jagatpura has become a preferred choice for homebuyers and investors.",
    },

    {
      type: "h2",
      content: "Why Buy Plots in Jagatpura?",
    },

    {
      type: "paragraph",
      content:
        "Jagatpura offers a perfect blend of residential comfort and future growth opportunities.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Excellent connectivity to Tonk Road and Ring Road",
        "Close to Jaipur International Airport",
        "Well-developed residential infrastructure",
        "Presence of reputed schools and universities",
        "Availability of JDA-approved plots",
        "Strong appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Jagatpura enjoys seamless connectivity to major areas of Jaipur.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Jaipur International Airport",
        "Sitapura Industrial Area",
        "Tonk Road",
        "Ring Road Jaipur",
        "JECRC University",
        "Poornima University",
        "Chokhi Dhani",
      ],
    },

    {
      type: "paragraph",
      content:
        "The area provides easy access to workplaces, educational institutions, and lifestyle amenities.",
    },

    {
      type: "h2",
      content: "Residential Development in Jagatpura",
    },

    {
      type: "paragraph",
      content:
        "Jagatpura is home to several residential townships, plotted developments, and gated communities. The locality offers a wide range of residential plots suitable for building a dream home or making a long-term investment.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Home Construction",
        "Family Living",
        "Residential Investment",
        "Long-Term Property Growth",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Plots in Jagatpura are in high demand due to rapid infrastructure development and growing residential expansion. The area's strategic location and increasing property values make it one of Jaipur's most attractive investment destinations.",
    },

    {
      type: "h2",
      content: "Find Verified Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified plots in Jagatpura, Jaipur, on PlotPatta. Compare available properties, review plot details, and find the ideal residential plot for your home or investment needs.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Jagatpura a good location to buy plots in Jaipur?",
          a: "Yes, Jagatpura is one of Jaipur's fastest-growing residential areas with excellent connectivity and future growth potential.",
        },
        {
          q: "Why invest in plots in Jagatpura?",
          a: "The area offers modern infrastructure, educational hubs, and strong property appreciation opportunities.",
        },
        {
          q: "Are JDA-approved plots available in Jagatpura?",
          a: "Yes, several residential projects in Jagatpura offer JDA-approved plots with proper documentation.",
        },
      ],
    },
  ],

  Commercial: [
    {
      type: "h2",
      content: "Commercial Plots in Jagatpura, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for commercial plots in Jagatpura, Jaipur? Jagatpura has emerged as one of Jaipur's rapidly growing commercial destinations due to its strategic location, educational hubs, and increasing residential population. The area offers excellent opportunities for businesses and investors seeking commercial property.",
    },

    {
      type: "h2",
      content: "Why Buy Commercial Plots in Jagatpura?",
    },

    {
      type: "paragraph",
      content:
        "Jagatpura offers a strong business environment supported by growing residential demand and excellent infrastructure.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Excellent connectivity to Tonk Road and Ring Road",
        "Close to Jaipur International Airport",
        "Rapid commercial development",
        "Presence of reputed educational institutions",
        "Growing customer base",
        "Strong appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Jagatpura provides seamless connectivity to major commercial and residential zones of Jaipur.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Jaipur International Airport",
        "Sitapura Industrial Area",
        "Tonk Road",
        "Ring Road Jaipur",
        "JECRC University",
        "Poornima University",
        "Chokhi Dhani",
      ],
    },

    {
      type: "paragraph",
      content:
        "The locality offers excellent visibility and easy accessibility for businesses.",
    },

    {
      type: "h2",
      content: "Commercial Development in Jagatpura",
    },

    {
      type: "paragraph",
      content:
        "Jagatpura is witnessing significant commercial growth with retail outlets, office spaces, showrooms, and mixed-use developments. The area's expanding population continues to drive commercial demand.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Retail Showrooms",
        "Office Spaces",
        "Commercial Investment",
        "Long-Term Business Growth",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Commercial plots in Jagatpura are gaining popularity due to increasing commercial activity and strong future growth prospects. The area's strategic location makes it an attractive destination for long-term investment.",
    },

    {
      type: "h2",
      content: "Find Verified Commercial Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified commercial plots in Jagatpura, Jaipur, on PlotPatta. Compare available properties, review plot details, and find the ideal commercial property for your business or investment needs.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Jagatpura a good location for commercial plots?",
          a: "Yes, Jagatpura is one of Jaipur's fastest-growing commercial locations with excellent connectivity and strong business potential.",
        },
        {
          q: "Why invest in commercial plots in Jagatpura?",
          a: "The area's rapid development, growing population, and excellent infrastructure make it attractive for commercial investment.",
        },
        {
          q: "Is Jagatpura suitable for long-term commercial investment?",
          a: "Yes, Jagatpura offers strong appreciation potential and excellent long-term business growth opportunities.",
        },
      ],
    },
  ],
},
  "Tonk Road": {
  Residential: [
    {
      type: "h2",
      content: "Plots in Tonk Road, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for plots in Tonk Road, Jaipur? Tonk Road is one of Jaipur's most sought-after real estate destinations, offering excellent connectivity, growing infrastructure, and strong investment potential. Whether you're planning to build your dream home or invest in residential land, Tonk Road offers a wide range of residential plots and new plotting projects.",
    },

    {
      type: "h2",
      content: "Why Buy Plots in Tonk Road?",
    },

    {
      type: "paragraph",
      content:
        "Tonk Road connects major residential, commercial, and industrial zones of Jaipur, making it a preferred choice for homebuyers and investors.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Close to Jaipur International Airport",
        "Well-connected to Jagatpura and Sitapura",
        "Easy access to Ring Road",
        "Growing residential communities",
        "JDA-approved plot options available",
        "Good investment potential",
      ],
    },

    {
      type: "h2",
      content: "New Plotting Projects on Tonk Road",
    },

    {
      type: "paragraph",
      content:
        "The demand for new plotting projects on Tonk Road is increasing due to rapid infrastructure development and growing residential demand. Multiple township and plotted developments are being launched in and around the Tonk Road corridor.",
    },

    {
      type: "h3",
      content: "Common Features",
    },

    {
      type: "list",
      items: [
        "Gated communities",
        "Wide roads",
        "Parks and open spaces",
        "Water and electricity facilities",
        "Security arrangements",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "With continuous development and increasing demand, Tonk Road has become one of Jaipur's fastest-growing real estate locations. Property values are expected to appreciate in the coming years, making it a smart investment choice.",
    },

    {
      type: "h2",
      content: "Find Verified Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "At PlotPatta, you can explore verified plots in Tonk Road, Jaipur compare available options and discover new plotting projects with complete property details.",
    },

    {
      type: "paragraph",
      content:
        "Browse residential plots today and find the right property for your home or investment goals.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Tonk Road a good location to buy plots in Jaipur?",
          a: "Yes, Tonk Road offers strong connectivity, infrastructure growth, and excellent investment potential.",
        },
        {
          q: "Are JDA-approved plots available on Tonk Road?",
          a: "Yes, several residential projects offer JDA-approved plots with proper documentation.",
        },
        {
          q: "Why are new plotting projects on Tonk Road popular?",
          a: "Due to airport connectivity, proximity to Sitapura and Jagatpura, and ongoing infrastructure development.",
        },
        {
          q: "Is Tonk Road suitable for long-term investment?",
          a: "Yes, it is considered one of Jaipur's most promising real estate corridors with strong future growth prospects.",
        },
      ],
    },
  ],

  Industrial: [
    {
      type: "h2",
      content: "Industrial Plot in Tonk Road, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for an Industrial Plot in Tonk Road, Jaipur? Tonk Road is one of Jaipur's fastest-growing industrial corridors, offering excellent connectivity, modern infrastructure, and strong business opportunities. With easy access to Sitapura Industrial Area, Ring Road, and Jaipur Airport, Tonk Road has become a preferred destination for industrial and commercial investments.",
    },

    {
      type: "h2",
      content: "Why Invest in Industrial Plots on Tonk Road?",
    },

    {
      type: "paragraph",
      content:
        "Tonk Road is well-connected to major industrial and commercial hubs, making it ideal for manufacturing, warehousing, and logistics businesses.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Excellent connectivity to NH-52 and Ring Road",
        "Close to Sitapura Industrial Area",
        "Near Jaipur International Airport",
        "Growing industrial and commercial development",
        "Suitable for warehouses and factories",
        "Strong future appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Prime Industrial Locations",
    },

    {
      type: "paragraph",
      content:
        "Industrial plots are available in and around:",
    },

    {
      type: "list",
      items: [
        "Sitapura Industrial Area",
        "Chaksu Bypass Road",
        "Greater Sitapura",
        "Tonk Road Industrial Belt",
        "RIICO Industrial Zones",
      ],
    },

    {
      type: "paragraph",
      content:
        "These areas are attracting businesses due to better infrastructure and connectivity.",
    },

    {
      type: "h2",
      content: "Infrastructure & Connectivity",
    },

    {
      type: "paragraph",
      content:
        "Tonk Road offers smooth transportation access for industrial operations.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Jaipur International Airport",
        "Sitapura Industrial Area",
        "Ring Road Jaipur",
        "Chaksu Bypass",
        "Jagatpura",
        "Mahindra World City",
      ],
    },

    {
      type: "paragraph",
      content:
        "The location provides easy movement of goods and access to major markets across Rajasthan.",
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Industrial land on Tonk Road is witnessing increasing demand due to industrial expansion, infrastructure projects, and growing business activity. The area's strategic location makes it a strong choice for long-term investment and business growth.",
    },

    {
      type: "h2",
      content: "Find Verified Industrial Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified industrial plots in Tonk Road, Jaipur, on PlotPatta. Compare available properties, check plot details, and find the right industrial land for your business or investment needs.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Tonk Road a good location for industrial plots?",
          a: "Yes, Tonk Road offers excellent connectivity, industrial infrastructure, and strong growth potential.",
        },
        {
          q: "What types of businesses can operate on industrial plots?",
          a: "Warehousing, manufacturing, logistics, storage, and industrial units can operate on industrial plots.",
        },
        {
          q: "Why invest in industrial land on Tonk Road?",
          a: "Its proximity to Sitapura Industrial Area, Airport, and Ring Road makes it one of Jaipur's most promising industrial locations.",
        },
      ],
    },
  ],
},
  "C-Scheme": {
  Residential: [
    {
      type: "h2",
      content: "Premium Plots in C-Scheme, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for Premium Plots in C-Scheme, Jaipur? C-Scheme is one of Jaipur's most prestigious and centrally located areas, known for its premium residential properties, commercial hubs, and excellent lifestyle. With top schools, hospitals, shopping destinations, and business centers nearby, C-Scheme remains a preferred choice for homebuyers and investors.",
    },

    {
      type: "h2",
      content: "Why Buy Premium Plots in C-Scheme?",
    },

    {
      type: "paragraph",
      content:
        "C-Scheme offers a prime location, modern infrastructure, and strong property appreciation, making it one of Jaipur's most desirable addresses.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Prime location in the heart of Jaipur",
        "Premium residential and commercial surroundings",
        "Excellent road connectivity",
        "Close to schools, hospitals, and shopping centers",
        "High demand for residential properties",
        "Strong long-term investment potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "C-Scheme provides seamless access to major landmarks and business districts.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "M.I. Road",
        "Statue Circle",
        "Central Park",
        "Rajasthan High Court",
        "Jaipur Railway Station",
        "SMS Hospital",
        "Jaipur International Airport",
      ],
    },

    {
      type: "paragraph",
      content:
        "The area offers a perfect blend of convenience, luxury, and connectivity.",
    },

    {
      type: "h2",
      content: "Premium Living in C-Scheme",
    },

    {
      type: "paragraph",
      content:
        "C-Scheme is known for its wide roads, upscale neighborhoods, and premium lifestyle. The locality attracts professionals, business owners, and families looking for a prestigious residential address in Jaipur.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Luxury Home Construction",
        "Premium Residential Investment",
        "Family Living",
        "Long-Term Property Growth",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Premium plots in C-Scheme are limited in availability and continue to witness strong demand. Its central location and established infrastructure make it one of Jaipur's most valuable real estate destinations.",
    },

    {
      type: "h2",
      content: "Find Verified Premium Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified premium plots in C-Scheme, Jaipur, on PlotPatta. Compare available properties, review plot details, and find the ideal plot for your dream home or investment portfolio.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is C-Scheme a good location to buy residential plots?",
          a: "Yes, C-Scheme is one of Jaipur's most premium and sought-after residential locations.",
        },
        {
          q: "Why are premium plots in C-Scheme popular?",
          a: "Due to their prime location, premium lifestyle, and excellent investment potential.",
        },
        {
          q: "Is C-Scheme suitable for long-term investment?",
          a: "Yes, the area offers high demand, limited supply, and strong property appreciation over time.",
        },
      ],
    },
  ],

  Commercial: [
    {
      type: "h2",
      content: "Commercial Plots in C-Scheme, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for commercial plots in C-Scheme, Jaipur? C-Scheme is one of Jaipur's most prestigious and centrally located areas, known for its premium commercial hubs, excellent lifestyle, and strong business ecosystem. With high footfall, excellent connectivity, and a central location, C-Scheme remains one of Jaipur's most sought-after destinations for commercial investments.",
    },

    {
      type: "h2",
      content: "Why Buy Commercial Plots in C-Scheme?",
    },

    {
      type: "paragraph",
      content:
        "C-Scheme offers a prime business location, modern infrastructure, and strong property appreciation, making it one of Jaipur's most desirable addresses for businesses and investors.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Prime location in the heart of Jaipur",
        "Premium residential and commercial surroundings",
        "Excellent road connectivity",
        "High footfall and visibility",
        "Close to business centers and commercial hubs",
        "Strong long-term investment potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "C-Scheme provides seamless access to major landmarks and business districts.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "M.I. Road",
        "Statue Circle",
        "Central Park",
        "Rajasthan High Court",
        "Jaipur Railway Station",
        "SMS Hospital",
        "Jaipur International Airport",
      ],
    },

    {
      type: "paragraph",
      content:
        "The area offers excellent visibility, accessibility, and business opportunities.",
    },

    {
      type: "h2",
      content: "Commercial Opportunities in C-Scheme",
    },

    {
      type: "paragraph",
      content:
        "C-Scheme is home to premium offices, retail outlets, showrooms, restaurants, and corporate establishments. The locality attracts entrepreneurs, established businesses, and investors looking for premium commercial properties in Jaipur.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Retail Showrooms",
        "Corporate Offices",
        "Commercial Investment",
        "Long-Term Business Growth",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Commercial plots in C-Scheme are limited in availability and continue to witness strong demand. Its central location, premium business environment, and established infrastructure make it one of Jaipur's most valuable commercial real estate destinations.",
    },

    {
      type: "h2",
      content: "Find Verified Commercial Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified commercial plots in C-Scheme, Jaipur, on PlotPatta. Compare available properties, review plot details, and find the ideal commercial property for your business or investment portfolio.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is C-Scheme a good location for commercial plots?",
          a: "Yes, C-Scheme is one of Jaipur's most premium commercial locations with excellent connectivity and high business potential.",
        },
        {
          q: "Why are commercial plots in C-Scheme in demand?",
          a: "Due to their prime location, high visibility, premium surroundings, and strong investment potential.",
        },
        {
          q: "Is C-Scheme suitable for long-term commercial investment?",
          a: "Yes, the area offers strong appreciation potential, high demand, and excellent long-term growth opportunities.",
        },
      ],
    },
  ],
},
  "Sitapura": {
  Industrial: [
    {
      type: "h2",
      content: "Industrial Plot in Sitapura, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for an industrial plot in Sitapura, Jaipur? Sitapura Industrial Area is one of Jaipur's largest and most developed industrial hubs. Known for its excellent infrastructure, connectivity, and business-friendly environment, Sitapura is a preferred destination for manufacturing units, warehouses, logistics companies, and industrial investors.",
    },

    {
      type: "h2",
      content: "Why Invest in Industrial Plots in Sitapura?",
    },

    {
      type: "paragraph",
      content:
        "Sitapura offers a strategic location with direct connectivity to major highways, Jaipur Airport, and commercial hubs, making it ideal for industrial growth.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Established industrial area in Jaipur",
        "Close to Jaipur International Airport",
        "Excellent road connectivity via Tonk Road",
        "Presence of RIICO industrial infrastructure",
        "Suitable for manufacturing and warehousing",
        "Strong investment and business growth potential",
      ],
    },

    {
      type: "h2",
      content: "Prime Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Sitapura Industrial Area enjoys seamless connectivity to key business destinations.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Jaipur International Airport",
        "Tonk Road",
        "Jagatpura",
        "Ring Road Jaipur",
        "Chaksu Industrial Corridor",
        "Mahindra World City",
      ],
    },

    {
      type: "paragraph",
      content:
        "Its strategic location helps businesses manage transportation and logistics efficiently.",
    },

    {
      type: "h2",
      content: "Industrial Infrastructure",
    },

    {
      type: "paragraph",
      content:
        "Sitapura is home to various industries, warehouses, export units, and commercial establishments. The area offers well-planned roads, power supply, water facilities, and industrial support infrastructure.",
    },

    {
      type: "h3",
      content: "Suitable For",
    },

    {
      type: "list",
      items: [
        "Manufacturing Units",
        "Warehouses",
        "Logistics Hubs",
        "Industrial Factories",
        "Commercial & Industrial Projects",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Industrial plots in Sitapura continue to attract investors due to growing industrial activity and infrastructure development. The area's proximity to the airport and major transport routes makes it one of Jaipur's most preferred industrial investment destinations.",
    },

    {
      type: "h2",
      content: "Find Verified Industrial Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified industrial plots in Sitapura, Jaipur, on PlotPatta. Compare available properties, check plot details, and find industrial land that matches your business and investment requirements.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Sitapura a good location for industrial plots?",
          a: "Yes, Sitapura is one of Jaipur's leading industrial areas with excellent infrastructure and connectivity.",
        },
        {
          q: "What businesses can operate in Sitapura Industrial Area?",
          a: "Manufacturing, warehousing, logistics, export units, and industrial facilities commonly operate in the area.",
        },
        {
          q: "Why invest in industrial plots in Sitapura?",
          a: "Strong infrastructure, airport connectivity, and growing industrial demand make Sitapura a valuable investment location.",
        },
      ],
    },
  ],
},
  "Ajmer Road": {
  Residential: [
    {
      type: "h2",
      content: "Plots in Ajmer Road, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for plots on Ajmer Road, Jaipur? Ajmer Road is one of Jaipur's fastest-growing real estate corridors, offering excellent connectivity, modern infrastructure, and promising investment opportunities. Whether you're planning to build your dream home or invest in land, Ajmer Road provides a range of residential plots and new plotting projects to suit every budget.",
    },

    {
      type: "h2",
      content: "Why Buy Plots in Ajmer Road?",
    },

    {
      type: "paragraph",
      content:
        "Ajmer Road has become a preferred destination for homebuyers and investors due to its strategic location and continuous development.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Direct connectivity to NH-48",
        "Easy access to Jaipur Ring Road",
        "Close to Vaishali Nagar and Mansarovar",
        "Growing residential townships",
        "Availability of JDA-approved plots",
        "Strong future appreciation potential",
        "Suitable for residential and investment purposes",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Ajmer Road offers smooth connectivity to major areas of Jaipur, making daily commuting convenient.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Jaipur Railway Station",
        "Jaipur International Airport",
        "Mahindra World City (SEZ)",
        "Vaishali Nagar",
        "Mansarovar",
        "Bhankrota",
        "Ring Road Jaipur",
      ],
    },

    {
      type: "paragraph",
      content:
        "The area's excellent road network and infrastructure development continue to attract property buyers and developers.",
    },

    {
      type: "h2",
      content: "New Plotting Projects on Ajmer Road",
    },

    {
      type: "paragraph",
      content:
        "Several new plotting projects on Ajmer Road offer modern amenities and planned infrastructure, making them ideal for families and investors.",
    },

    {
      type: "h3",
      content: "Common Project Features",
    },

    {
      type: "list",
      items: [
        "Gated communities",
        "Wide roads",
        "Parks and open spaces",
        "Water and electricity connections",
        "Security facilities",
        "Well-planned residential layouts",
      ],
    },

    {
      type: "h2",
      content: "JDA Approved Residential Plots",
    },

    {
      type: "paragraph",
      content:
        "Many buyers prefer JDA-approved plots on Ajmer Road for added legal security and better resale value.",
    },

    {
      type: "h3",
      content: "Benefits Include",
    },

    {
      type: "list",
      items: [
        "Clear documentation",
        "Planned infrastructure",
        "Easier loan approval",
        "Better long-term investment value",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Ajmer Road continues to witness strong demand due to infrastructure expansion, improved connectivity, and residential growth. Its proximity to key commercial and industrial hubs makes it one of Jaipur's most promising locations for property investment.",
    },

    {
      type: "paragraph",
      content:
        "Whether you are a first-time buyer or an experienced investor, plots in Ajmer Road offer excellent opportunities for long-term growth.",
    },

    {
      type: "h2",
      content: "Find Verified Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "At PlotPatta, you can explore verified plots in Ajmer Road Jaipur and discover new plotting projects with complete property details and transparent information.",
    },

    {
      type: "paragraph",
      content:
        "Browse available listings today and find the right plot for your home or investment needs.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Ajmer Road a good location for buying plots?",
          a: "Yes, Ajmer Road offers excellent connectivity, infrastructure, and strong investment potential.",
        },
        {
          q: "Are JDA-approved plots available on Ajmer Road?",
          a: "Yes, several residential projects offer JDA-approved plots with proper documentation.",
        },
        {
          q: "Why are new plotting projects on Ajmer Road popular?",
          a: "Due to growing infrastructure, better connectivity, and increasing demand for residential properties.",
        },
        {
          q: "Is Ajmer Road suitable for long-term investment?",
          a: "Yes, it is considered one of Jaipur's rapidly developing real estate corridors with good appreciation potential.",
        },
      ],
    },
  ],

  Industrial: [
    {
      type: "h2",
      content: "Industrial Plots in Ajmer Road, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for Industrial Plots in Ajmer Road, Jaipur? Ajmer Road is one of Jaipur's leading industrial and logistics corridors, offering excellent connectivity, growing infrastructure, and strong business opportunities. The area is home to industrial parks, warehouses, manufacturing units, and industrial townships, making it an ideal destination for industrial investment.",
    },

    {
      type: "h2",
      content: "Why Invest in Industrial Plots on Ajmer Road?",
    },

    {
      type: "paragraph",
      content:
        "Ajmer Road connects Jaipur to NH-48 and major industrial hubs, making it a preferred location for businesses and investors.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Direct connectivity to NH-48",
        "Close to Ring Road Jaipur",
        "Near Mahindra World City & SEZ",
        "Growing warehouse and logistics demand",
        "Availability of industrial parks",
        "Strong future appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Prime Industrial Locations on Ajmer Road",
    },

    {
      type: "paragraph",
      content:
        "Several industrial zones and projects are driving demand for industrial land in the area.",
    },

    {
      type: "h3",
      content: "Popular Industrial Hubs",
    },

    {
      type: "list",
      items: [
        "Mahindra World City",
        "Mahapura Industrial Belt",
        "Bagru Industrial Area",
        "RIICO Industrial Areas",
        "Industrial Parks near Ring Road",
      ],
    },

    {
      type: "paragraph",
      content:
        "These locations attract manufacturing, warehousing, logistics, and commercial businesses.",
    },

    {
      type: "h2",
      content: "Infrastructure & Connectivity",
    },

    {
      type: "paragraph",
      content:
        "Ajmer Road offers excellent transportation and business connectivity.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "NH-48 Jaipur-Ajmer Highway",
        "Jaipur Ring Road",
        "Mahindra SEZ",
        "Bagru Industrial Area",
        "Jaipur City",
        "Jaipur International Airport",
      ],
    },

    {
      type: "paragraph",
      content:
        "The area's strategic location helps businesses improve transportation efficiency and supply chain operations.",
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Industrial demand in Jaipur continues to grow due to increasing industrial activity and government support for new industrial developments. RIICO has also reported strong demand for industrial plot allotments across Rajasthan.",
    },

    {
      type: "h3",
      content: "Industrial Plots on Ajmer Road are Suitable For",
    },

    {
      type: "list",
      items: [
        "Warehouses",
        "Manufacturing Units",
        "Logistics Parks",
        "Industrial Facilities",
        "Commercial & Industrial Projects",
      ],
    },

    {
      type: "h2",
      content: "Find Verified Industrial Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified Industrial Plots in Ajmer Road Jaipur on PlotPatta. Compare locations, check property details, and find industrial land suitable for your business or investment requirements.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Ajmer Road a good location for industrial plots?",
          a: "Yes, Ajmer Road is one of Jaipur's fastest-growing industrial corridors with excellent highway connectivity and business infrastructure.",
        },
        {
          q: "What businesses can operate on industrial plots in Ajmer Road?",
          a: "Warehousing, manufacturing, logistics, storage, and industrial operations are common uses.",
        },
        {
          q: "Why invest in industrial land on Ajmer Road?",
          a: "Strong connectivity, industrial growth, and increasing demand make it a promising investment destination.",
        },
      ],
    },
  ],
},
  "Vaishali Nagar": {
  Residential: [
    {
      type: "h2",
      content: "Premium Plots in Vaishali Nagar, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for premium plots in Vaishali Nagar, Jaipur? Vaishali Nagar is one of Jaipur's most developed and sought-after residential areas, known for its modern infrastructure, excellent connectivity, and premium lifestyle. It is a preferred location for homebuyers and investors seeking high-value residential plots in a prime neighborhood.",
    },

    {
      type: "h2",
      content: "Why Buy Premium Plots in Vaishali Nagar?",
    },

    {
      type: "paragraph",
      content:
        "Vaishali Nagar offers the perfect combination of residential comfort, commercial convenience, and long-term investment potential.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Prime residential location in Jaipur",
        "Well-developed roads and infrastructure",
        "Close to schools, hospitals, and malls",
        "Excellent connectivity to Ajmer Road and Ring Road",
        "Premium residential environment",
        "Strong property appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Vaishali Nagar enjoys seamless connectivity to major areas of Jaipur.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Ajmer Road",
        "Queens Road",
        "Ring Road Jaipur",
        "Chitrakoot",
        "Nirman Nagar",
        "Jaipur Railway Station",
        "Major shopping and entertainment hubs",
      ],
    },

    {
      type: "paragraph",
      content:
        "The area offers easy access to daily essentials, business centers, and lifestyle amenities.",
    },

    {
      type: "h2",
      content: "Premium Living in Vaishali Nagar",
    },

    {
      type: "paragraph",
      content:
        "Vaishali Nagar is known for its wide roads, organized residential sectors, and premium housing developments. The locality attracts families, professionals, and investors looking for a well-established and secure neighborhood.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Luxury Home Construction",
        "Residential Investment",
        "Family Living",
        "Long-Term Property Investment",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Premium plots in Vaishali Nagar continue to witness strong demand due to limited land availability and its prime location. The area's established infrastructure and growing property values make it one of Jaipur's most attractive residential investment destinations.",
    },

    {
      type: "h2",
      content: "Find Verified Premium Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified premium plots in Vaishali Nagar, Jaipur, on PlotPatta. Compare available properties, check plot details, and find the ideal plot for your dream home or investment goals.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Vaishali Nagar a good location to buy residential plots?",
          a: "Yes, Vaishali Nagar is one of Jaipur's most premium residential areas with excellent infrastructure and connectivity.",
        },
        {
          q: "Why are premium plots in Vaishali Nagar in demand?",
          a: "Due to its prime location, modern amenities, and strong property appreciation potential.",
        },
        {
          q: "Is Vaishali Nagar suitable for long-term investment?",
          a: "Yes, the area offers excellent growth prospects and remains one of Jaipur's most desirable residential destinations.",
        },
      ],
    },
  ],
},
  "Mansarovar": {
  Residential: [
    {
      type: "h2",
      content: "Premium Plots in Mansarovar, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for Premium Plots in Mansarovar, Jaipur? Mansarovar is one of Jaipur's largest and most established residential areas, known for its excellent infrastructure, connectivity, and premium lifestyle. With well-planned sectors, wide roads, and modern amenities, Mansarovar is a preferred destination for homebuyers and property investors.",
    },

    {
      type: "h2",
      content: "Why Buy Premium Plots in Mansarovar?",
    },

    {
      type: "paragraph",
      content:
        "Mansarovar offers a perfect blend of residential comfort and investment potential, making it one of Jaipur's most desirable locations.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Prime residential area in Jaipur",
        "Well-developed infrastructure",
        "Excellent road and metro connectivity",
        "Close to schools, hospitals, and shopping centers",
        "Availability of JDA-approved plots",
        "Strong property appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Mansarovar provides easy access to major parts of Jaipur.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Jaipur Metro Station",
        "New Sanganer Road",
        "Ajmer Road",
        "Tonk Road",
        "Jaipur International Airport",
        "Mahatma Gandhi Hospital",
        "RIICO and commercial hubs",
      ],
    },

    {
      type: "paragraph",
      content:
        "The locality offers everything needed for a comfortable and convenient lifestyle.",
    },

    {
      type: "h2",
      content: "Premium Living in Mansarovar",
    },

    {
      type: "paragraph",
      content:
        "Mansarovar is known for its organized residential sectors, parks, educational institutions, and modern facilities. The area is ideal for families, working professionals, and investors looking for premium residential plots.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Luxury Home Construction",
        "Family Living",
        "Residential Investment",
        "Long-Term Property Growth",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Premium plots in Mansarovar continue to attract buyers due to high demand, excellent infrastructure, and limited availability of residential land. Its strategic location and established development make it a strong choice for long-term investment.",
    },

    {
      type: "h2",
      content: "Find Verified Premium Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified premium plots in Mansarovar, Jaipur, on PlotPatta. Compare available properties, review plot details, and find the perfect plot for your dream home or investment needs.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Mansarovar a good location to buy residential plots?",
          a: "Yes, Mansarovar is one of Jaipur's most developed and sought-after residential locations.",
        },
        {
          q: "Why are premium plots in Mansarovar popular?",
          a: "Due to excellent connectivity, modern infrastructure, and strong investment potential.",
        },
        {
          q: "Is Mansarovar suitable for long-term investment?",
          a: "Yes, the area offers consistent demand and strong property appreciation over time.",
        },
      ],
    },
  ],
},

"Tilak Nagar": {
  Residential: [
    {
      type: "h2",
      content: "Premium Plots in Tilak Nagar, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for Premium Plots in Tilak Nagar, Jaipur? Tilak Nagar is one of Jaipur's most prestigious residential areas, known for its prime location, excellent connectivity, and premium lifestyle. The area offers a peaceful environment while being close to major commercial, educational, and healthcare facilities.",
    },

    {
      type: "h2",
      content: "Why Buy Premium Plots in Tilak Nagar?",
    },

    {
      type: "paragraph",
      content:
        "Tilak Nagar is a preferred choice for homebuyers and investors looking for high-value residential properties in a well-developed neighborhood.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Prime residential location in Jaipur",
        "Well-developed roads and infrastructure",
        "Close to schools, hospitals, and shopping centers",
        "Excellent connectivity to Jawahar Nagar and Raja Park",
        "Premium residential environment",
        "Strong investment potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Tilak Nagar offers easy access to key areas of Jaipur.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Raja Park",
        "Jawahar Nagar",
        "Birla Mandir",
        "Moti Dungri",
        "SMS Hospital",
        "Jaipur Railway Station",
        "Jaipur International Airport",
      ],
    },

    {
      type: "paragraph",
      content:
        "The locality provides a comfortable lifestyle with all essential amenities nearby.",
    },

    {
      type: "h2",
      content: "Premium Living in Tilak Nagar",
    },

    {
      type: "paragraph",
      content:
        "Tilak Nagar is known for its organized residential colonies, wide roads, and quality living environment. It is ideal for families and individuals seeking a premium address in Jaipur.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Luxury Home Construction",
        "Family Living",
        "Residential Investment",
        "Long-Term Property Growth",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Premium plots in Tilak Nagar are in high demand due to limited land availability and its central location. The area's established infrastructure and premium status make it a strong choice for long-term investment.",
    },

    {
      type: "h2",
      content: "Find Verified Premium Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified premium plots in Tilak Nagar, Jaipur, on PlotPatta. Compare available properties, review plot details, and find the perfect plot for your dream home or investment needs.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Tilak Nagar a good location to buy residential plots?",
          a: "Yes, Tilak Nagar is one of Jaipur's premium residential areas with excellent connectivity and infrastructure.",
        },
        {
          q: "Why are premium plots in Tilak Nagar popular?",
          a: "Due to its prime location, quality lifestyle, and strong property appreciation potential.",
        },
        {
          q: "Is Tilak Nagar suitable for long-term investment?",
          a: "Yes, the area offers consistent demand and excellent growth opportunities for property investors.",
        },
      ],
    },
  ],
},
  "Diggi Road": {
  Residential: [
    {
      type: "h2",
      content: "Plots in Diggi Road, Jaipur",
    },

    {
      type: "paragraph",
      content:
        "Looking for Plots in Diggi Road Jaipur? Diggi Road is emerging as one of Jaipur's fast-growing residential corridors, offering affordable investment opportunities, excellent connectivity, and developing infrastructure. With increasing residential projects and improved road networks, the area is becoming a preferred choice for homebuyers and investors.",
    },

    {
      type: "h2",
      content: "Why Buy Plots in Diggi Road?",
    },

    {
      type: "paragraph",
      content:
        "Diggi Road offers a perfect combination of affordability and future growth potential.",
    },

    {
      type: "h3",
      content: "Key Benefits",
    },

    {
      type: "list",
      items: [
        "Well-connected to Tonk Road and Ring Road",
        "Growing residential developments",
        "Affordable plot options",
        "Peaceful residential environment",
        "Suitable for home construction and investment",
        "Strong future appreciation potential",
      ],
    },

    {
      type: "h2",
      content: "Location Advantages",
    },

    {
      type: "paragraph",
      content:
        "Diggi Road provides convenient access to important areas of Jaipur.",
    },

    {
      type: "h3",
      content: "Nearby Landmarks",
    },

    {
      type: "list",
      items: [
        "Tonk Road",
        "Ring Road Jaipur",
        "Jagatpura",
        "Sitapura Industrial Area",
        "Jaipur International Airport",
        "Educational Institutions and Hospitals",
      ],
    },

    {
      type: "paragraph",
      content:
        "Its strategic location makes daily commuting easy while offering a comfortable living environment.",
    },

    {
      type: "h2",
      content: "Residential Development in Diggi Road",
    },

    {
      type: "paragraph",
      content:
        "The area is witnessing steady growth with new residential projects, plotted developments, and infrastructure improvements. Buyers can find residential plots suitable for building homes as well as long-term investment purposes.",
    },

    {
      type: "h3",
      content: "Ideal For",
    },

    {
      type: "list",
      items: [
        "Home Buyers",
        "First-Time Investors",
        "Residential Construction",
        "Long-Term Property Investment",
      ],
    },

    {
      type: "h2",
      content: "Investment Potential",
    },

    {
      type: "paragraph",
      content:
        "Plots in Diggi Road are gaining popularity due to increasing demand, expanding infrastructure, and proximity to major growth corridors of Jaipur. As development continues, the area offers promising opportunities for property appreciation.",
    },

    {
      type: "h2",
      content: "Find Verified Plots on PlotPatta",
    },

    {
      type: "paragraph",
      content:
        "Explore verified plots in Diggi Road, Jaipur, on PlotPatta. Compare available properties, check plot details, and find the ideal residential plot for your future home or investment.",
    },

    {
      type: "h2",
      content: "FAQs",
    },

    {
      type: "faq",
      questions: [
        {
          q: "Is Diggi Road a good location to buy plots in Jaipur?",
          a: "Yes, Diggi Road offers affordable plot options, good connectivity, and strong future growth potential.",
        },
        {
          q: "Why invest in plots on Diggi Road?",
          a: "The area is developing rapidly and offers attractive investment opportunities at competitive prices.",
        },
        {
          q: "Is Diggi Road suitable for residential construction?",
          a: "Yes, the locality is ideal for building a home due to its peaceful surroundings and improving infrastructure.",
        },
      ],
    },
  ],
}
};

const CityContent = ({ city, type }) => {
  const cityData = cityContent[city] || cityContent["Jaipur"];
  
  // Map type to lowercase for cityContent
  const typeMap = {
    "Residential": "residential",
    "Commercial": "commercial",
    "Industrial": "industrial",
    "Farmhouse": "farmhouse",
    "residential": "residential",
    "commercial": "commercial",
    "industrial": "industrial",
    "residential-plots": "residential",
    "commercial-plots": "commercial",
    "industrial-plots": "industrial",
    "farmhouse-plots": "farmhouse"
  };
  
  const effectiveType = typeMap[type] || "residential";
  const content = cityData[effectiveType];

  if (!content) return null;

  return (
    <section className="py-12">
      <div className="px-3 md:px-4">
        <div className="border border-gray-200 rounded-xl p-6 md:p-10 bg-white">
          {/* Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            {content.title}
          </h2>

          {/* Intro */}
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
            {content.intro}
          </p>

          {/* Sections */}
          {content.sections?.map((section, index) => (
            <div key={index}>
              {section.heading && (
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-3">
                    {section.heading}
                  </h2>
                  <div className="h-1 w-12 bg-green-600 rounded-full mb-4"></div>
                </div>
              )}
              <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                {section.content}
              </p>
            </div>
          ))}

          {/* Bottom Section */}
          {content.bottomSection && (
            <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {content.bottomSection.heading}
              </h3>
              <div className="text-gray-600 text-base">
                {content.bottomSection.content}
              </div>
            </div>
          )}


        </div>
      </div>
    </section>
  );
};

const LocalityContent = ({ locality, type }) => {
  
  // Normalize function to handle spaces, hyphens, and capitalization
  const normalizeLocality = (str) => {
    if (!str) return "";
    const input = str.trim();
    
    // First check if we have an exact match in localityContent
    if (localityContent[input]) return input;
    
    // Then try to normalize by removing extra characters and matching loosely
    const normalizeKey = (key) => 
      key.toLowerCase().replace(/[\s-]/g, ""); // remove spaces and hyphens
    
    const inputNormalized = normalizeKey(input);
    
    // Find the matching key in localityContent
    for (const key of Object.keys(localityContent)) {
      if (normalizeKey(key) === inputNormalized) {
        return key;
      }
    }
    
    // If no match, return the original (maybe there's a typo)
    return input;
  };

  const normalizedLocality = normalizeLocality(locality);
  
  // Get content for the selected locality and type, fallback to Residential if type not found
  let blocks = [];
  const typeMap = {
  "residential-plots": "Residential",
  "commercial-plots": "Commercial",
  "industrial-plots": "Industrial",
  "residential": "Residential",
  "commercial": "Commercial",
  "industrial": "Industrial",
};

const effectiveType =
  typeMap[type?.toLowerCase()] || "Residential";

  const localityData = localityContent[normalizedLocality];
  
  if (localityData) {
    if (localityData[effectiveType]) {
      blocks = localityData[effectiveType];
    } else if (localityData['Residential']) {
      blocks = localityData['Residential'];
    }
  }
  
  if (blocks.length === 0) {
    return null;
  }

  // State for accordion
  const [expandedFaq, setExpandedFaq] = useState(null);

  return (
    <section className="py-12">
      <div className="px-3 md:px-4">
        <div className="border border-gray-200 rounded-xl p-6 md:p-10 bg-white">
          {blocks.map((block, index) => {
            switch (block.type) {
              case 'h2':
                return (
                  <h2
                    key={index}
                    className="text-2xl md:text-3xl font-bold text-gray-900 mb-4"
                  >
                    {block.content}
                  </h2>
                );
              case 'h2':
                return (
                  <div key={index}>
                    <h2 className="text-2xl font-semibold text-gray-900 mt-10 mb-3">
                      {block.content}
                    </h2>
                    <div className="h-1 w-12 bg-green-600 rounded-full mb-4"></div>
                  </div>
                );
              case 'h3':
                return (
                  <div key={index}>
                    <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
                      {block.content}
                    </h3>
                    <div className="h-0.5 w-8 bg-gray-300 rounded-full mb-4"></div>
                  </div>
                );
              case 'paragraph':
                return (
                  <p
                    key={index}
                    className="text-gray-600 text-base md:text-lg leading-relaxed mb-6"
                  >
                    {block.content}
                  </p>
                );
              case 'list':
                // Check if this list is "Key Benefits" or "Nearby Landmarks" or "Ideal For" or any other list
                const isKeyBenefits = blocks[index - 1]?.content === "Key Benefits";
                const isNearbyLandmarks = blocks[index - 1]?.content === "Nearby Landmarks";
                const isIdealFor = blocks[index - 1]?.content === "Ideal For" || blocks[index - 1]?.content === "Common Features" || blocks[index - 1]?.content === "Industrial Plots on Ajmer Road are Suitable For" || blocks[index - 1]?.content === "Suitable For" || blocks[index - 1]?.content === "Benefits Include";
                const isPrimeIndustrialLocations = blocks[index - 1]?.content === "Prime Industrial Locations";
                
                if (isKeyBenefits) {
                  return (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      {block.items?.map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                            <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  );
                } else if (isNearbyLandmarks || isPrimeIndustrialLocations) {
                  return (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
                      {block.items?.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-700">
                          <span className="text-gray-400">•</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  );
                } else if (isIdealFor) {
                  return (
                    <div key={index} className="flex flex-wrap gap-3 mb-6">
                      {block.items?.map((item, i) => (
                        <span key={i} className="px-4 py-2 border border-green-600 text-green-700 rounded-full text-sm font-medium">
                          {item}
                        </span>
                      ))}
                    </div>
                  );
                } else {
                  // For any other list, use 2-column layout
                  return (
                    <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                      {block.items?.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-gray-700">
                          <span className="text-gray-400">•</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  );
                }
            case 'faq':
              return (
                <div key={index} className="mt-6">
                  {block.questions?.map((qa, i) => (
                    <div key={i} className="mb-2 border border-gray-200 rounded-lg overflow-hidden">
                      <button 
                        className="w-full px-4 py-3 text-left font-medium text-gray-900 flex justify-between items-center hover:bg-gray-50 transition-colors"
                        onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                      >
                        <span>{qa.q}</span>
                        <svg 
                          className={`w-5 h-5 text-gray-500 transition-transform ${expandedFaq === i ? 'rotate-180' : ''}`} 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {expandedFaq === i && (
                        <div className="px-4 py-3 text-gray-600 border-t border-gray-200">
                          {qa.a}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              );
            default:
              return null;
          }
        })}


        </div>
      </div>
    </section>
  );
};

// Mock properties data
const mockProperties = [
  {
    id: 1,
    title: "Vrindavan Phase-2, Jagatpura",
    locality: "Jagatpura",
    city: "Jaipur",
    price: "₹ 65.50 Lac",
    area: "999.99 sqft",
    roadWidth: "30 ft",
    approvedBy: "JDA",
    nearby: ["School", "College/University"],
    verified: true,
    agent: {
      name: "Himanshu Banshiwal",
      verified: true,
      highResponse: true,
    },
    image: "https://c.animaapp.com/mqj9un6oir889A/assets/image-38-1600x850-24.png",
  },
  {
    id: 2,
    title: "Residential plot / land for sale",
    locality: "Jagatpura",
    city: "Jaipur",
    price: "₹ 2.2222222222e+48 Cr",
    area: "2250 sqft",
    roadWidth: "60 ft",
    approvedBy: "JDA",
    nearby: ["Hospital"],
    verified: true,
    agent: {
      name: "Himanshu Banshiwal",
      verified: true,
      highResponse: true,
    },
    image: "https://c.animaapp.com/mqj9un6oir889A/assets/image-38-1600x850-25.png",
  },
];

export { cityContent, localityContent, CityContent, LocalityContent };

export const LocalityPage = () => {
  const { city: urlCity, locality: urlLocality } = useParams();
  
  // Extract unique cities from localitiesData
  const cities = Array.from(new Set(localitiesData.map(l => l.city)));
  
  // State for filters
  const [selectedCity, setSelectedCity] = useState(urlCity || "Jaipur");
  const [selectedLocality, setSelectedLocality] = useState(urlLocality || "");
  const [selectedType, setSelectedType] = useState("Residential");
  const [selectedPrice, setSelectedPrice] = useState("");
  const [minArea, setMinArea] = useState("");
  const [maxArea, setMaxArea] = useState("");
  
  
  // Get localities for selected city
  const localitiesForCity = localitiesData
    .filter(l => l.city === selectedCity)
    .map(l => l.locality);
  
  // Update state when URL params change
  useEffect(() => {
    if (urlCity) setSelectedCity(urlCity);
    if (urlLocality) setSelectedLocality(urlLocality);
  }, [urlCity, urlLocality]);
  
  // Filter properties (mock)
  const filteredProperties = mockProperties.filter(p => 
    (selectedCity ? p.city === selectedCity : true) && 
    (selectedLocality ? p.locality === selectedLocality : true)
  );

  return (
    <div className="bg-gray-50 box-border caret-transparent flex flex-col min-h-[1000px] outline-[3px]">
      <Navbar />
      
      {/* Add padding for fixed navbar */}
      <div className="pt-20">
        <div className="bg-white shadow-sm border-b sticky top-[76px] z-40">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex flex-wrap gap-4 items-center">
              {/* City Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">City</label>
                <select 
                  value={selectedCity} 
                  onChange={(e) => {
                    setSelectedCity(e.target.value);
                    setSelectedLocality("");
                  }}
                  className="border border-gray-300 rounded px-3 py-2 text-sm min-w-[140px]"
                >
                  {cities.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Locality Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Locality</label>
                <select 
                  value={selectedLocality} 
                  onChange={(e) => setSelectedLocality(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm min-w-[200px]"
                >
                  <option value="">All</option>
                  {localitiesForCity.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Type</label>
                <select 
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm min-w-[140px]"
                >
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                  <option value="Industrial">Industrial</option>
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Price</label>
                <select 
                  value={selectedPrice}
                  onChange={(e) => setSelectedPrice(e.target.value)}
                  className="border border-gray-300 rounded px-3 py-2 text-sm min-w-[140px]"
                >
                  <option value="">Select Price</option>
                  <option value="0-20">0-20 Lac</option>
                  <option value="20-50">20-50 Lac</option>
                  <option value="50-100">50 Lac-1 Cr</option>
                  <option value="100+">1 Cr+</option>
                </select>
              </div>

              {/* Area Filters */}
              <div className="flex gap-2 items-end">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Area (sqft)</label>
                  <div className="flex gap-1">
                    <input 
                      type="text" 
                      placeholder="Min" 
                      value={minArea}
                      onChange={(e) => setMinArea(e.target.value)}
                      className="border border-gray-300 rounded px-2 py-2 text-sm w-20" 
                    />
                    <input 
                      type="text" 
                      placeholder="Max" 
                      value={maxArea}
                      onChange={(e) => setMaxArea(e.target.value)}
                      className="border border-gray-300 rounded px-2 py-2 text-sm w-20" 
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 items-end">
                <button className="bg-green-100 text-green-800 px-3 py-2 rounded text-sm font-medium">More Filters</button>
                <button 
                  className="bg-red-100 text-red-800 px-3 py-2 rounded text-sm font-medium"
                  onClick={() => {
                    setSelectedCity(urlCity || "Jaipur");
                    setSelectedLocality(urlLocality || "");
                    setSelectedType("Residential");
                    setSelectedPrice("");
                    setMinArea("");
                    setMaxArea("");
                  }}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Properties List */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-green-700 mb-6">
                {filteredProperties.length} {selectedType} Plots for Sale in {selectedLocality ? selectedLocality + ", " : ""}{selectedCity}
              </h2>

              <div className="space-y-4">
                {filteredProperties.map(property => (
                  <div key={property.id} className="bg-white rounded-lg shadow border overflow-hidden flex flex-col md:flex-row">
                    <div className="relative w-full md:w-72 h-48 md:h-auto">
                      <img src={property.image} alt={property.title} className="w-full h-full object-cover" />
                      {property.verified && (
                        <div className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded text-xs font-medium">
                          Plotpatta Verified
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-1">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-1">{property.title}</h3>
                          <p className="text-gray-500 text-sm mb-2">{property.locality}, {property.city}</p>
                          <p className="text-2xl font-bold text-gray-800 mb-4">{property.price}</p>
                          
                          <div className="flex flex-wrap gap-6 mb-4">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span>Plot Area</span>
                              <span className="font-medium">{property.area}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span>Road Width</span>
                              <span className="font-medium">{property.roadWidth}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <span>Approved by</span>
                              <span className="font-medium">{property.approvedBy}</span>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2 mb-4">
                            <span className="bg-gray-100 px-2 py-1 rounded text-xs">Nearby:</span>
                            {property.nearby.map((item, idx) => (
                              <span key={idx} className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">{item}</span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-3 bg-yellow-50 p-3 rounded">
                            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold shrink-0">
                              {property.agent.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-[150px]">
                              <p className="font-medium">{property.agent.name}</p>
                              <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                                {property.agent.verified && <span className="flex items-center gap-1">✅ Verified</span>}
                                {property.agent.highResponse && <span className="flex items-center gap-1">⭐ High Response Rate</span>}
                              </div>
                            </div>
                            <button className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded font-medium shrink-0">
                              📞 Contact
                            </button>
                          </div>
                        </div>
                        <button className="text-gray-400 hover:text-red-500 p-1">
                          ❤️
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow border p-4">
                <img src="https://c.animaapp.com/mqj9un6oir889A/assets/image-38-1600x850-26.png" alt="Project" className="w-full rounded mb-3" />
                <p className="text-sm font-medium">Premium Project</p>
                <p className="text-xs text-gray-500">DPM Royal</p>
                <p className="text-xs text-gray-500">Tonk Road, Jaipur</p>
                <p className="text-xs text-gray-500 mb-3">Price on Request</p>
                <button className="w-full bg-gray-800 text-white py-2 rounded text-sm">View Project</button>
              </div>

              <div className="bg-green-600 rounded-lg shadow p-6 text-white text-center">
                <h3 className="font-bold text-lg mb-2">List Your Property</h3>
                <p className="text-sm mb-4">Reach thousands of buyers on PlotPatta</p>
                <Link
                  to="/plans"
                  className="inline-block bg-white text-green-700 px-6 py-2 rounded font-medium"
                >
                  Post Property Free
                </Link>
              </div>
            </div>
          </div>
        </div>

        {selectedLocality ? (
          <LocalityContent locality={selectedLocality} type={selectedType || "Residential"} />
        ) : (
          <CityContent city={selectedCity} type={selectedType || "Residential"} />
        )}
        
        <Footer />
      </div>
    </div>
  );
};

export default LocalityPage;








