"use client";

import React from 'react';
import { useNavigate } from '@/components/shared/navigation';

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/blogs/${blog.slug}`)}
      className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
    >

      {/* IMAGE */}
      <div className="relative h-48 overflow-hidden">
 <img
  src={blog.image}
  alt={blog.title}
  loading="lazy"
  decoding="async"
  className={`
    w-full
    h-full
    object-cover
    ${blog.imagePosition === "left" ? "object-left" : "object-center"}
    group-hover:scale-105
    transition-transform
    duration-500
  `}
/>

        {/* GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>

        {/* TAGS ON IMAGE */}
        <div className="absolute bottom-3 left-3 flex gap-2 flex-wrap">
          {blog.tags?.slice(0, 2).map((tag, i) => (
            <span
              key={i}
              className="text-xs bg-white/90 px-2 py-1 rounded text-gray-800 font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">

        {/* META */}
        <p className="text-xs text-green-600 font-semibold">
          {blog.category} • {blog.readTime} min read
        </p>

        {/* TITLE */}
        <h2 className="font-semibold text-lg mt-2 line-clamp-2 group-hover:text-green-700 transition">
          {blog.title}
        </h2>

        {/* DESCRIPTION */}
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {blog.metaDescription || blog.description}
        </p>

      </div>
    </div>
  );
};

export default BlogCard;




