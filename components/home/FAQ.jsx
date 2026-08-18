"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Gift,
  Headphones,
  Home,
  LineChart,
  MapPin,
  PhoneCall,
  Search,
  ShieldCheck,
  Tag,
  Users,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const FAQ_BANNER_URL =
  "https://res.cloudinary.com/dheehk8es/image/upload/v1786958951/faq_banner_rwopkm.png";

const faqCategories = [
  { id: "all", label: "Questions", icon: BarChart3 },
  { id: "buying", label: "Buying", icon: Home },
  { id: "selling", label: "Selling", icon: Tag },
  { id: "investment", label: "Investment", icon: LineChart },
  { id: "support", label: "Account & Support", icon: Users },
];

const faqs = [
  {
    category: "buying",
    icon: MapPin,
    question: "How can I find plots in my city on PlotPatta?",
    answer:
      "You can easily explore residential, commercial, and industrial plots by selecting your city like Jaipur, Kota, or Ajmer. Use filters to refine by location, budget, and type.",
  },
  {
    category: "buying",
    icon: ShieldCheck,
    question: "Are the plots listed on PlotPatta verified?",
    answer:
      "Yes, we ensure that listings go through a verification process. However, we still recommend users verify documents and legal status before finalizing any purchase.",
  },
  {
    category: "selling",
    icon: Users,
    question: "Can brokers and builders list properties on PlotPatta?",
    answer:
      "Absolutely. Brokers and builders can register on PlotPatta and list their properties to connect with genuine buyers and investors.",
  },
  {
    category: "buying",
    icon: Gift,
    question: "Is PlotPatta free for buyers?",
    answer:
      "Yes, buyers can explore listings and view details for free. Additional premium features may be introduced in future phases.",
  },
  {
    category: "support",
    icon: PhoneCall,
    question: "How do I contact the seller or agent?",
    answer:
      "Each listing includes contact details of the broker, builder, or owner. You can directly call or send an enquiry through the platform.",
  },
  {
    category: "investment",
    icon: LineChart,
    question: "Why should I invest in plots instead of flats?",
    answer:
      "Plots generally offer better long-term appreciation, flexibility in construction, and lower maintenance costs compared to flats.",
  },
];

const FAQ = () => {
  const pathname = usePathname();
  const isStandalonePage = pathname === "/faq";
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFaqs = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === "all" || faq.category === selectedCategory;
      const matchesSearch =
        !normalizedSearch ||
        `${faq.question} ${faq.answer}`.toLowerCase().includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [searchTerm, selectedCategory]);

  if (!isStandalonePage) {
    return (
      <section className="mt-6 mb-14 bg-transparent px-2 py-0">
        <div className="container mx-auto px-3 lg:px-20">
          <div className="px-2 text-left">
            <h2 className="inline-block text-xl font-extrabold text-gray-900 sm:text-2xl">
              Frequently Asked Questions
              <span className="mt-2 block h-1 w-12 rounded-full bg-black" />
            </h2>

            <p className="mt-3 max-w-lg text-base text-gray-600">
              Everything you need to know about buying, selling, and investing
              in plots on PlotPatta.
            </p>
          </div>

          <Accordion type="single" collapsible className="mt-10 space-y-4 px-2">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
                className="rounded-xl border border-gray-200 bg-gray-50 px-5 transition hover:bg-white"
              >
                <AccordionTrigger className="py-5 text-left text-base font-semibold text-gray-900 hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-gray-600">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white pb-14 text-gray-950 sm:pb-20">
      <section className="mb-12 w-full sm:mb-14">
        <div
          className="min-h-[clamp(659px,calc(927px-35.6vw),788px)] w-full overflow-hidden rounded-none bg-[#00744f] md:min-h-[659px] md:rounded-none min-[900px]:min-h-[595px] xl:min-h-[442px]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(0, 92, 69, 0.96) 0%, rgba(0, 112, 75, 0.8) 43%, rgba(0, 121, 70, 0.18) 100%), url(${FAQ_BANNER_URL})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        >
          <div className="mx-auto flex min-h-[inherit] max-w-7xl items-center px-4 py-12 md:py-16 lg:px-12">
            <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2">
              <div className="text-white">
                <div className="mb-3 flex items-center gap-2 font-semibold text-emerald-200">
                  <Headphones className="h-5 w-5" />
                  <span>FAQ</span>
                </div>

                <h1 className="max-w-2xl text-3xl font-bold leading-[1.25] tracking-tight sm:text-4xl md:text-5xl md:leading-[1.3]">
                  Frequently Asked Questions
                </h1>

                <p className="mt-6 max-w-lg text-base leading-relaxed text-emerald-100 md:text-lg">
                  Everything you need to know about buying, selling, and
                  investing in plots on PlotPatta.
                </p>

                <label className="mt-6 flex h-12 max-w-md items-center gap-3 rounded-xl bg-white px-4 shadow-md sm:px-5">
                  <Search className="h-5 w-5 shrink-0 text-gray-500" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search your question..."
                    className="h-full min-w-0 flex-1 bg-transparent text-sm font-medium text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </label>
              </div>

              <div className="hidden md:block" aria-hidden="true" />
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-[31px] lg:px-[82px]">
        <div className="flex justify-center pb-8 pt-1 sm:pb-10 sm:pt-2 lg:pb-12">
          <div className="scrollbar-hide flex max-w-full gap-3 overflow-x-auto px-1 py-2 sm:gap-4">
            {faqCategories.map((category) => {
              const Icon = category.icon;
              const isSelected = selectedCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "flex h-11 shrink-0 items-center gap-2.5 rounded-full border px-5 text-sm font-bold shadow-sm transition-all duration-200 sm:h-12 sm:gap-3 sm:px-6",
                    isSelected
                      ? "border-transparent bg-gradient-to-r from-green-700 to-emerald-500 text-white shadow-emerald-900/15 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-900/15"
                      : "border-gray-200 bg-white text-gray-800 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50/80 hover:text-emerald-800 hover:shadow-md"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredFaqs.length > 0 ? (
          <Accordion
            type="single"
            collapsible
            defaultValue="faq-0"
            className="space-y-5"
          >
            {filteredFaqs.map((faq, index) => {
              const Icon = faq.icon;

              return (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="rounded-xl border border-gray-200 bg-white px-5 shadow-sm transition hover:border-emerald-100 hover:shadow-md"
                >
                  <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold text-gray-900 hover:no-underline [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-gray-900">
                    <span className="flex min-w-0 flex-1 items-center gap-4 sm:gap-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 sm:h-12 sm:w-12">
                        <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </span>
                      <span className="text-base font-semibold leading-6 text-gray-900">
                        {faq.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pl-0 text-base leading-relaxed text-gray-600 sm:pl-[4rem]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        ) : (
          <div className="rounded-xl border border-dashed border-emerald-200 bg-emerald-50/60 px-6 py-10 text-center">
            <p className="text-lg font-bold text-gray-950">No FAQs found</p>
            <p className="mt-2 text-sm text-gray-600">
              Try a different search term or category.
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-6 rounded-xl bg-gradient-to-r from-green-50 to-emerald-100 px-6 py-8 shadow-inner ring-1 ring-emerald-100 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div className="flex items-center gap-5">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/70 text-green-700">
              <Headphones className="h-8 w-8" />
            </span>
            <div>
              <h2 className="text-xl font-extrabold text-green-800">
                Still have questions?
              </h2>
              <p className="mt-1 text-sm text-green-700">
                Our support team is here to help you.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex h-12 items-center justify-center rounded bg-gradient-to-r from-green-700 to-emerald-500 px-7 text-sm font-semibold uppercase tracking-wider text-white shadow transition-transform hover:scale-105 hover:from-green-800 hover:to-emerald-600"
          >
            Contact Here
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
