export const SITE_URL = "https://plotpatta.com";

export const SEO_IMAGE =
  "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto,w_1200/v1749716092/plotpatta-03_1_ltav8t.png";

export const LOGO_IMAGE =
  "https://res.cloudinary.com/dz6qkksvj/image/upload/w_160,h_48,c_fill,f_auto,q_auto/v1776766391/plotpatta-logo-removebg-preview_tvxfvw.png";

export const HOME_BANNER_PRELOADS = [
  "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074852/Plotpatta-banner-2_3_p5lvzp.webp",
  "https://res.cloudinary.com/dz6qkksvj/image/upload/f_auto,q_auto:best/v1781074851/Plotpatta-Banner_3_ln8kmk.webp",
];

export const citySEO = {
  jaipur: {
    title: "Buy Residential, Commercial Plots in Jaipur | Sell Plots Online",
    description:
      "#1 platform to buy and sell plots in Jaipur. Discover residential, commercial and industrial plots for sale or list your property online at the best prices.",
  },
  kota: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Kota",
    description:
      "#1 platform to buy and sell plots in Kota. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  jodhpur: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Jodhpur",
    description:
      "#1 platform to buy and sell plots in Jodhpur. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  ajmer: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Ajmer",
    description:
      "#1 platform to buy and sell plots in Ajmer. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
  kishangarh: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Kishangarh",
    description:
      "#1 platform to buy and sell plots in Kishangarh. Explore residential, commercial and industrial plots for sale.",
  },
  udaipur: {
    title: "Buy & Sell Residential, Commercial and Industrial Plots in Udaipur",
    description:
      "#1 platform to buy and sell plots in Udaipur. Explore residential, industrial and commercial plots for sale at the best prices.",
  },
};

export const listingSEO = {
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

export function titleCaseSlug(value = "") {
  return value
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function typeFromRoute(type = "residential-plots") {
  return type.replace("-plots", "");
}

export function getHomeSeo(city = "jaipur") {
  return citySEO[city?.toLowerCase()] || citySEO.jaipur;
}

export function getListingSeo({ city, type, locality }) {
  const formattedCity = titleCaseSlug(city);
  const formattedLocality = locality ? titleCaseSlug(locality) : undefined;
  const typeSlug = typeFromRoute(type);
  const config = listingSEO[typeSlug] || listingSEO.residential;

  return {
    title: config.title(formattedCity, formattedLocality),
    description: config.description(formattedCity, formattedLocality),
    typeSlug,
  };
}

export function getLandingSchema(canonicalUrl = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": `${SITE_URL}/#organization`,
        "@type": "Organization",
        name: "Plot Patta",
        alternateName: "PlotPatta",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: LOGO_IMAGE,
          width: 600,
          height: 60,
        },
        image: LOGO_IMAGE,
        description:
          "PlotPatta is a real estate platform offering verified residential and industrial plot listings across Rajasthan, with price comparisons and locality insights.",
        sameAs: [
          "https://www.instagram.com/plotpatta/",
          "https://www.facebook.com/p/Plotpattacom-61575751906222/",
          "https://www.youtube.com/@PlotPatta",
          "https://x.com/Plotpattaindia",
          "https://in.linkedin.com/company/plotpatta",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Parshavnath Pleasant, F-902, Kunadi, Electricity Board Area, Girdharpura",
          addressLocality: "Kota",
          addressRegion: "Rajasthan",
          postalCode: "324008",
          addressCountry: "IN",
        },
        telephone: "+91-8955665566",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-8955665566",
            contactType: "Customer Service",
            areaServed: "IN",
            availableLanguage: ["Hindi", "English"],
          },
        ],
      },
      {
        "@id": `${canonicalUrl}#realestateagent`,
        "@type": "RealEstateAgent",
        name: "Plot Patta",
        url: canonicalUrl,
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
        logo: {
          "@type": "ImageObject",
          url: LOGO_IMAGE,
          width: 600,
          height: 60,
        },
        image: LOGO_IMAGE,
        sameAs: [
          "https://www.instagram.com/plotpatta/",
          "https://www.facebook.com/p/Plotpattacom-61575751906222/",
          "https://www.youtube.com/@PlotPatta",
          "https://x.com/Plotpattaindia",
          "https://in.linkedin.com/company/plotpatta",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Parshavnath Pleasant, F-902, Kunadi, Electricity Board Area, Girdharpura",
          addressLocality: "Kota",
          addressRegion: "Rajasthan",
          postalCode: "324008",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: "25.205699920654297",
          longitude: "75.83876037597656",
        },
        telephone: "+91-8955665566",
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+91-8955665566",
            contactType: "Customer Service",
            areaServed: "IN",
            availableLanguage: ["Hindi", "English"],
          },
        ],
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        priceRange: "₹₹",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "PlotPatta",
        url: SITE_URL,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function getBasicLandingSchema(canonicalUrl = SITE_URL) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@id": `${SITE_URL}/#organization`,
        "@type": "Organization",
        name: "Plot Patta",
        alternateName: "PlotPatta",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: LOGO_IMAGE,
          width: 600,
          height: 60,
        },
        image: LOGO_IMAGE,
        description:
          "PlotPatta is a real estate platform offering verified residential and industrial plot listings across Rajasthan, with price comparisons and locality insights.",
        sameAs: [
          "https://www.instagram.com/plotpatta/",
          "https://www.facebook.com/p/Plotpattacom-61575751906222/",
          "https://www.youtube.com/@PlotPatta",
          "https://x.com/Plotpattaindia",
          "https://in.linkedin.com/company/plotpatta",
        ],
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Parshavnath Pleasant, F-902, Kunadi, Electricity Board Area, Girdharpura",
          addressLocality: "Kota",
          addressRegion: "Rajasthan",
          postalCode: "324008",
          addressCountry: "IN",
        },
        telephone: "+91-8955665566",
      },
      {
        "@id": `${canonicalUrl}#realestateagent`,
        "@type": "RealEstateAgent",
        name: "Plot Patta",
        url: canonicalUrl,
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
        logo: {
          "@type": "ImageObject",
          url: LOGO_IMAGE,
          width: 600,
          height: 60,
        },
        image: LOGO_IMAGE,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Parshavnath Pleasant, F-902, Kunadi, Electricity Board Area, Girdharpura",
          addressLocality: "Kota",
          addressRegion: "Rajasthan",
          postalCode: "324008",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.205699920654297,
          longitude: 75.83876037597656,
        },
        telephone: "+91-8955665566",
        priceRange: "₹₹",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "PlotPatta",
        url: SITE_URL,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function getListingSchema({
  city,
  type,
  locality,
  title,
  description,
  jobs = [],
  totalResults = 0,
}) {
  const typeSlug = typeFromRoute(type);
  if (!["residential", "industrial"].includes(typeSlug)) return null;

  const baseUrl = locality
    ? `${SITE_URL}/${city}/${type}/${locality}`
    : `${SITE_URL}/${city}/${type}`;
  const formattedLocality = locality ? titleCaseSlug(locality) : undefined;
  const formattedCity = titleCaseSlug(city);
  const formattedType = titleCaseSlug(typeSlug);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "PlotPatta",
        url: `${SITE_URL}/`,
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
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "PlotPatta",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
      {
        "@type": "CollectionPage",
        "@id": `${baseUrl}/#webpage`,
        url: baseUrl,
        name: title,
        description,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-IN",
        mainEntity: {
          "@id": `${baseUrl}/#itemlist`,
        },
        breadcrumb: {
          "@id": `${baseUrl}/#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: `${formattedType} Plots in ${formattedCity}`,
            item: baseUrl,
          },
          ...(formattedLocality
            ? [
                {
                  "@type": "ListItem",
                  position: 3,
                  name: formattedLocality,
                  item: baseUrl,
                },
              ]
            : []),
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/#itemlist`,
        name: title,
        itemListOrder: "https://schema.org/ItemListOrderDescending",
        numberOfItems: Math.min(totalResults, 10),
        itemListElement: jobs.slice(0, 10).map((job, index) => {
          const slug = job.slug || `${slugify(job.title)}-${job.id}`;
          const url = `${SITE_URL}/properties/${slug}`;

          return {
            "@type": "ListItem",
            position: index + 1,
            url,
            item: {
              "@type": "Product",
              name: job.title,
              url,
              image:
                job.cover_image ||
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
        }),
      },
    ],
  };
}

function slugify(value = "") {
  return value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
