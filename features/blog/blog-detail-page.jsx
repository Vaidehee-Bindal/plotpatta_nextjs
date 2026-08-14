"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import React, { useState, useMemo, useEffect } from "react";
import blogs from "@/features/blog/data/blog.json";
import {
  FaWhatsapp,
  FaTwitter,
  FaLinkedin,
  FaLink,
  FaThumbsUp
} from "react-icons/fa";

const BlogDetail = ({ slug }) => {
  const blog = useMemo(() => {
    return blogs.find((b) => b.slug === slug);
  }, [slug]);

  const [showTOC, setShowTOC] = useState(true);
  const [views, setViews] = useState(0);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://plotpatta.com/blogs/${slug}`;
  const isTopLocationsBlog =
    blog?.slug === "best-locations-to-buy-plot-in-jaipur";
  const isFAQHeading = (item) =>
    item?.type === "heading" &&
    ["faqs", "frequently asked questions"].includes(
      item.text?.trim().toLowerCase()
    );
// TOC includes top-level content sections only.
const headings = useMemo(() => {
  if (!blog?.content) return [];

  return blog.content
    .map((b, i) => {
      if (b.type === "heading") {
        return {
          id: b.anchorId || `heading-${i}`,
          text: b.text,
        };
      }

      return null;
    })
    .filter(Boolean);
}, [blog]);

  // 👁️ VIEWS
  useEffect(() => {
    if (typeof window === "undefined" || !slug) return;

    const viewKey = `view-${slug}`;
    const lastViewed = localStorage.getItem(viewKey);
    const now = Date.now();

    const storedViews =
      Number(localStorage.getItem(`views-count-${slug}`)) || 27;

    if (!lastViewed || now - Number(lastViewed) > 24 * 60 * 60 * 1000) {
      const newViews = storedViews + 1;

      localStorage.setItem(`views-count-${slug}`, String(newViews));
      localStorage.setItem(viewKey, String(now));

      setViews(newViews);
    } else {
      setViews(storedViews);
    }
  }, [slug]);

  // 👍 LIKES
  useEffect(() => {
    if (typeof window === "undefined" || !slug) return;

    const storedLikes =
      Number(localStorage.getItem(`likes-${slug}`)) || 15;

    const userLiked =
      localStorage.getItem(`liked-${slug}`) === "true";

    setLikes(storedLikes);
    setLiked(userLiked);
  }, [slug]);

  const handleLike = () => {
    let updatedLikes = likes;

    if (liked) {
      updatedLikes -= 1;
      localStorage.setItem(`liked-${slug}`, "false");
    } else {
      updatedLikes += 1;
      localStorage.setItem(`liked-${slug}`, "true");
    }

    localStorage.setItem(`likes-${slug}`, String(updatedLikes));
    setLikes(updatedLikes);
    setLiked(!liked);
  };

  // ❌ Not found
  if (!blog) {
    return (
      <div className="mt-24 text-center text-gray-600">
        <h2 className="text-2xl font-semibold">Blog not found</h2>
      </div>
    );
  }

const handleCopy = () => {
  navigator.clipboard.writeText(shareUrl);
  setCopied(true);

  setTimeout(() => {
    setCopied(false);
  }, 2000);
};

const getSectionHeadingIndex = (index) => {
  for (let contentIndex = index - 1; contentIndex >= 0; contentIndex -= 1) {
    if (blog.content[contentIndex]?.type === "heading") {
      return contentIndex;
    }
  }

  return -1;
};

const isFAQSubsection = (index) => {
  const sectionHeadingIndex = getSectionHeadingIndex(index);
  return (
    blog.content[index]?.type === "subsection" &&
    sectionHeadingIndex !== -1 &&
    isFAQHeading(blog.content[sectionHeadingIndex])
  );
};

const faqSubsections = blog.content
  .map((item, index) => ({ ...item, index }))
  .filter((item) => isFAQSubsection(item.index));

const firstFAQSubsectionIndex = faqSubsections[0]?.index;

const isTopLocationsBulletSubsection = (index) => {
  if (!isTopLocationsBlog || blog.content[index]?.type !== "subsection") {
    return false;
  }

  const currentTitle = blog.content[index]?.title?.trim();
  const nextBlock = blog.content[index + 1];
  const isAreaIntro = currentTitle && nextBlock?.type === "subsection" && !nextBlock.title?.trim();

  return !isAreaIntro;
};

  return (
    <>
      {/* HEADER */}
      <div className="bg-gray-50 border-b">
        <div className="max-w-6xl mx-auto px-4 py-10">

          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900">
            {blog.title}
          </h1>

          <div className="flex flex-wrap gap-2 mt-4">
            {blog.tags?.map((tag, i) => (
              <span key={i} className="text-sm bg-gray-200 px-3 py-1 rounded-md">
                #{tag}
              </span>
            ))}
          </div>

        <div className="flex justify-between items-center mt-4 flex-wrap gap-4 relative">
  
  <p className="text-sm text-gray-500">
    {blog.readTime} min read • {blog.date}
  </p>

  <div className="flex items-center gap-3">

    {/* Share Label */}
    <span className="text-sm font-medium text-gray-600">Share:</span>

    {/* WhatsApp */}
    <a
      href={`https://wa.me/?text=${shareUrl}`}
      target="_blank"
      rel="noreferrer"
      className="bg-green-100 hover:bg-green-200 text-green-600 p-2 rounded-full transition"
    >
      <FaWhatsapp />
    </a>

    {/* Twitter */}
    <a
      href={`https://twitter.com/intent/tweet?url=${shareUrl}`}
      target="_blank"
      rel="noreferrer"
      className="bg-blue-100 hover:bg-blue-200 text-blue-500 p-2 rounded-full transition"
    >
      <FaTwitter />
    </a>

    {/* LinkedIn */}
    <a
      href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`}
      target="_blank"
      rel="noreferrer"
      className="bg-blue-100 hover:bg-blue-200 text-blue-700 p-2 rounded-full transition"
    >
      <FaLinkedin />
    </a>

    {/* Copy Link */}
    <button
      onClick={handleCopy}
      className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-full transition"
    >
      <FaLink />
    </button>
  </div>

  {/* ✅ Toast Popup */}
  {copied && (
    <div className="absolute right-0 -bottom-8 bg-black text-white text-xs px-3 py-1 rounded-md shadow">
      Link copied!
    </div>
  )}
</div>
        </div>
      </div>

      {/* MAIN */}
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-[250px_minmax(0,1fr)] gap-10">

        {/* LEFT */}
        <div className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <div className="bg-white p-4 border rounded-lg text-sm space-y-3">
              <div>👁️ {views} Views</div>
              <div onClick={handleLike} className="flex items-center gap-2 cursor-pointer">
                <FaThumbsUp className={liked ? "text-blue-600" : ""} />
                {likes} {liked ? "Liked" : "Like"}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER */}
        <div className="min-w-0">

          {blog.image && (
            <img
              src={blog.image}
              onError={(e) => (e.target.style.display = "none")}
              className="w-full rounded-xl mb-6"
              alt={blog.title}
            />
          )}

          {/* TOC */}
          <div className="bg-gray-100 rounded-lg p-4 mb-6 min-w-0">
            <div
              className="flex justify-between cursor-pointer"
              onClick={() => setShowTOC(!showTOC)}
            >
              <h2 className="font-semibold">Contents</h2>
              <span>{showTOC ? "▲" : "▼"}</span>
            </div>

            {showTOC && (
              <ul className="mt-3 space-y-2 text-blue-600 text-sm">
                {headings.map((h, i) => (
                  <li key={i}>
  <button
    onClick={() => {
      document.getElementById(h.id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }}
    className="text-blue-600 hover:text-blue-800 text-left break-words"
  >
    {i + 1}. {h.text}
  </button>
</li>
                ))}
              </ul>
            )}
          </div>

          {/* CONTENT */}
         <div className="space-y-6 leading-7 text-gray-800 min-w-0 overflow-hidden break-words [&_a]:break-words">
  {blog?.content?.map((block, i) => {
    
    // PARAGRAPH
    if (block.type === "paragraph") {
      if (block.text === '<a href="https://plotpatta.com/plans" target="_blank" rel="noopener noreferrer">CTA Button: List Your Plot Now</a>') {
        return (
          <div key={i}>
            <Button asChild className="bg-[#1F4B43] hover:bg-[#173830] text-white rounded-lg px-5 py-2">
              <a href="https://plotpatta.com/plans" target="_blank" rel="noopener noreferrer">
                List Your Plot Now
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        );
      }

      return (
        <p
          key={i}
          dangerouslySetInnerHTML={{ __html: block.text }}
          className="
            [&_a]:text-blue-600
            [&_a]:underline
            [&_a]:font-medium
            hover:[&_a]:text-blue-800
            break-words
          "
        />
      );
    }

    // CTA
    if (block.type === "cta") {
      return (
        <div key={i} className="flex flex-wrap gap-3">
          {block.buttons?.map((button, idx) => (
            <Button
              key={idx}
              asChild
              className="bg-[#1F4B43] hover:bg-[#173830] text-white rounded-lg px-5 py-2"
            >
              <a href={button.href} target="_blank" rel="noopener noreferrer">
                {button.label}
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          ))}
        </div>
      );
    }

    // HEADING
    if (block.type === "heading") {
      return (
        <h2
          key={i}
          id={block.anchorId || `heading-${i}`}
          className="text-2xl font-semibold mt-8 text-gray-900"
        >
          {block.text}
        </h2>
      );
    }

    // SUBSECTION
if (block.type === "subsection") {

  if (isFAQSubsection(i)) {
    if (i !== firstFAQSubsectionIndex) {
      return null;
    }

    return (
      <Accordion
        key={i}
        type="single"
        collapsible
        className="space-y-6"
      >
        {faqSubsections.map((faq) => (
          <AccordionItem
            key={faq.index}
            value={`faq-${faq.index}`}
            className="border rounded-lg"
          >
            <AccordionTrigger className="text-left font-semibold">
              {faq.title}
            </AccordionTrigger>

            <AccordionContent>
              <p className="text-gray-700 leading-7">
                {faq.text}
              </p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }

  if (isTopLocationsBulletSubsection(i)) {
    return (
      <div key={i} className="border-l-4 border-blue-600 pl-4">
        {block.title?.trim() && (
          <p className="font-semibold text-gray-900">
            {block.title}
          </p>
        )}

        {block.text && (
          <p
            className="
              text-gray-700
              mt-1
              [&_a]:text-blue-600
              [&_a]:underline
              [&_a]:font-medium
              hover:[&_a]:text-blue-800
              break-words
            "
            dangerouslySetInnerHTML={{ __html: block.text }}
          />
        )}
      </div>
    );
  }

  return (
    <div key={i} className="mt-6 min-w-0">
      {block.level === "h2" ? (
      <h2
        id={block.anchorId || `heading-${i}`}
        className="text-2xl font-semibold mt-8 text-gray-900"
      >
        {block.title}
      </h2>
      ) : (
      <h3
        id={block.anchorId || `heading-${i}`}
        className="text-xl font-semibold text-gray-900"
      >
        {block.title}
      </h3>
      )}

      {block.text && (
        <p
          className="
            mt-2
            text-gray-700
            [&_a]:text-blue-600
            [&_a]:underline
            [&_a]:font-medium
            hover:[&_a]:text-blue-800
            break-words
          "
          dangerouslySetInnerHTML={{ __html: block.text }}
        />
      )}
    </div>
  );
}

    // IMAGE
    if (block.type === "image") {
  const isSignInImage = block.alt === "Sign in to PlotPatta";

  return (
    <figure key={i} className="my-8">
      <img
        src={block.src}
        alt={block.alt || ""}
        loading="lazy"
        className={`
          rounded-xl
          border
          border-gray-200
          shadow-sm
          mx-auto
          ${isSignInImage ? "w-auto max-w-md" : "w-full"}
        `}
      />

      {block.caption && (
        <figcaption className="text-center text-sm text-gray-500 mt-3">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}

    // TABLE
    if (block.type === "table") {
      return (
        <div key={i} className="overflow-x-auto my-8 max-w-full">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead>
              <tr className="bg-blue-900 text-white">
                {block.headers?.map((header, idx) => (
                  <th
                    key={idx}
                    className="px-4 py-3 text-left font-medium whitespace-nowrap"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {block.rows?.map((row, rowIdx) => (
                <tr
                  key={rowIdx}
                  className="border-b hover:bg-gray-50"
                >
                  {row.map((cell, cellIdx) => (
                    <td
                      key={cellIdx}
                      className="px-4 py-3 whitespace-nowrap"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }

    // LIST
    if (block.type === "list") {
      return (
        <div key={i} className="space-y-5">
          {block.items?.map((item, idx) => (
            <div
              key={idx}
              className="border-l-4 border-blue-600 pl-4"
            >
              <p className="font-semibold text-gray-900">
                {item.title}
              </p>

              <p className="text-gray-700 mt-1">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      );
    }

    return null;
  })}
</div>
        </div>

        {/* RIGHT */}
        <div className="hidden lg:block"></div>
      </div>
    </>
  );
};

export default BlogDetail;
