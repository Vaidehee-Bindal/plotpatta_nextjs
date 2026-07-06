import supabaseClient from "@/utils/supabase";
import { supabaseUrl } from "@/utils/supabase";

// Fetch Jobs
export async function getProperties(
  token,
  {
    city,
    company_id,
    searchQuery,
    type,
    posted_by,
    road_width, // ✅ new string filter
    price_min,
    price_max,
    authority_bodies,
    locality,
    area_min,
    area_max,
    is_gated,
    open_sides,
  } = {},
) {
  const supabase = await supabaseClient(token);

  let query = supabase
    .from("properties")
    .select(
      `
      id,
      title,
      rera_id,
      locality,
      plot_type,
      user_id,
      is_project,
      cover_image,
      price,
      area_sqft,
      road_width,
      isOpen,
      authority_body,
      nearby,
      is_citytopproject,
      is_featuredproject,
      city,
      user_name,
      posted_by,
      saved: saved_properties(id)
    `,
    )
    .eq("isOpen", true);

  // ✅ Basic Filters
  if (city) query = query.eq("city", city);
  if (company_id) query = query.eq("company_id", company_id);
  if (searchQuery) query = query.ilike("title", `%${searchQuery}%`);
  if (type) query = query.eq("plot_type", type);

  // ✅ Advanced Filters
  if (posted_by) query = query.eq("posted_by", posted_by);
  if (locality) query = query.eq("locality", locality);

  // ✅ Road width filter as string
  if (road_width) query = query.eq("road_width", road_width);

  if (price_min !== undefined) query = query.gte("price", price_min);
  if (price_max !== undefined) query = query.lte("price", price_max);

  if (authority_bodies && authority_bodies.length > 0) {
    query = query.in("authority_body", authority_bodies);
  }

  if (area_min !== undefined) query = query.gte("area_sqft", area_min);
  if (area_max !== undefined) query = query.lte("area_sqft", area_max);

  if (is_gated !== undefined) query = query.eq("is_gated", is_gated);

  if (open_sides) query = query.eq("open_sides", open_sides);

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Properties:", error);
    return null;
  }

  return data;
}

export async function getAgentProperties(
  token,
  _options,
  { user_id, limit = 6, page = 1 } = {},
) {
  const supabase = await supabaseClient(token);

  const from = (page - 1) * limit;
  const to = from + limit - 1;

  console.log("User ID being sent:", user_id);

  const { data, count, error } = await supabase
    .from("properties")
    .select(
      `
      id,
      rera_id,
      locality,
      title,
      user_id,
      price,
      cover_image,
      area_sqft,
      road_width,
      isOpen,
      authority_body,
      nearby,
      city,
      user_name,
      posted_by
    `,
      { count: "exact" },
    )
    .eq("isOpen", true)
    .eq("user_id", user_id)
    .order("created_at", { ascending: false })
    .range(from, to);

  console.log("Supabase response data:", data);
  console.log("Total count:", count);

  if (error) {
    console.error("Error fetching agent properties:", error);

    return {
      data: [],
      count: 0,
    };
  }

  return {
    data,
    count,
  };
}

export async function getAgentPropertyCount(token, _options, { user_id }) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("users")
    .select("listings_used")
    .eq("clerk_id", user_id)
    .single();

  console.log("USER DATA:", data);
  console.log("Searching Clerk ID:", user_id);

  if (error) {
    console.error(error);
    return 0;
  }

  return data?.listings_used || 0;
}

export async function getRangeProperties(
  token,
  {
    city,
    company_id,
    searchQuery,
    type,
    posted_by,
    road_width,
    price_min,
    price_max,
    authority_bodies,
    locality,
    area_min,
    area_max,
    is_gated,
    open_sides,

    limit = 10,
    offset = 0,
  } = {},
) {
  const supabase = await supabaseClient(token);

  let query = supabase
    .from("properties")
    .select(
      `
      id,
      title,
      rera_id,
      locality,
      cover_image,
      plot_desc,
      plot_type,
      user_id,
      user_image,
      contact_number,
      is_project,
      price,
      area_sqft,
      road_width,
      open_sides,
      highlights,
      isOpen,
      authority_body,
      nearby,
      verification_docs,
      is_citytopproject,
      is_featuredproject,
      city,
      user_name,
      posted_by,
      saved: saved_properties(id),
      applications: applications(id)
    `,
      { count: "exact" }, // ⭐ THIS LINE ADDED
    )
    .eq("isOpen", true);

  // Filters
  if (city) query = query.eq("city", city);
  if (company_id) query = query.eq("company_id", company_id);
  if (searchQuery) query = query.ilike("title", `%${searchQuery}%`);
  if (type) query = query.eq("plot_type", type);
  if (posted_by) query = query.eq("posted_by", posted_by);
  if (locality) query = query.eq("locality", locality);
  if (road_width) query = query.eq("road_width", road_width);

  if (price_min !== undefined) query = query.gte("price", price_min);
  if (price_max !== undefined) query = query.lte("price", price_max);

  if (authority_bodies?.length)
    query = query.in("authority_body", authority_bodies);

  if (area_min !== undefined) query = query.gte("area_sqft", area_min);
  if (area_max !== undefined) query = query.lte("area_sqft", area_max);

  if (is_gated !== undefined) query = query.eq("is_gated", is_gated);
  if (open_sides) query = query.eq("open_sides", open_sides);

  // Priority ordering
  query = query
    .order("is_citytopproject", { ascending: false })
    .order("is_featuredproject", { ascending: false })
    .order("id", { ascending: false });

  // Pagination
  query = query.range(offset, offset + limit - 1);

  const { data, error, count } = await query;

  if (error) {
    console.error("Error fetching Properties:", error);
    return null;
  }

  return { data, count }; // ⭐ RETURN BOTH
}

export async function getCityTopProjects(token, { city, limit = 8 } = {}) {
  const supabase = await supabaseClient(token);

  let query = supabase
    .from("properties")
    .select(
      `
      id,
      title,
      locality,
      cover_image,
      amenities,
      price,
      area_sqft,
      plot_type,
      is_project,
      road_width,
      authority_body,
      nearby,
      is_citytopproject,
      city,
      user_image,
      user_name,
      posted_by,
      saved: saved_properties(id)
    `,
    )
    .eq("is_citytopproject", true)
    .eq("isOpen", true)
    .order("homepage_priority", { ascending: true })
    .limit(limit);

  if (city) {
    query = query.ilike("city", `%${city}%`); // <-- wildcard added
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching City Top Projects:", error);
    return null;
  }

  return data;
}

// Read Saved Jobs
export async function getSavedProperties(token) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("saved_properties")
    .select("*, property: properties(*)");

  if (error) {
    console.error("Error fetching Saved Properties:", error);
    return null;
  }

  return data;
}

export async function searchProperties(token, options, query, city) {
  const supabase = await supabaseClient(token);

  const text = query?.trim();

  if (!text || text.length < 2) {
    return [];
  }

  console.log("Searching:", text, city);

  let request = supabase
    .from("properties")
    .select("id, title, locality, city,plot_type")
    .eq("is_project", true)
    .ilike("title", `%${text}%`)
    .limit(6);
  console.log("Searching:", text, city);

  const { data, error } = await request;

  if (error) {
    console.error("Error searching properties:", error);
    return [];
  }
  console.log("Result:", data, "Error:", error);
  return data ?? [];
}

export async function getCityFeaturedProjects(
  token,
  { city, limit = 12 } = {},
) {
  const supabase = await supabaseClient(token);

  let query = supabase
    .from("properties")
    .select(
      `
      id,
      title,
      locality,
      authority_body,
      price,
      area_sqft,
      user_image,
      road_width,
      plot_type,
      cover_image,
      is_project,
      is_featuredproject,
      city,
      user_name,
      posted_by,
      saved: saved_properties(id)
    `,
    )
    .eq("is_featuredproject", true)
    .eq("isOpen", true)
    .order("homepage_priority", { ascending: true })
    .limit(limit);

  if (city) {
    query = query.ilike("city", `%${city}%`); // <-- wildcard added
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Featured Projects:", error);
    return null;
  }

  return data;
}

export async function getHotDeals(token, { city, limit = 10 } = {}) {
  const supabase = await supabaseClient(token);

  let query = supabase
    .from("properties")
    .select(
      `
     id,
    title,
    transaction_type,
        isOpen,
      locality,
      plot_ownership ,
      authority_body,
      plot_type,
      contact_number,
      price,
      area_sqft,
      cover_image,
      city,
      user_name,
      posted_by
    `,
    )
    .eq("is_hotdeal", true)
    .eq("isOpen", true)
    .order("created_at", { ascending: false })
    .limit(limit);

  if (city) {
    query = query.ilike("city", `%${city}%`); // <-- wildcard added
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Hot Deals:", error);
    return null;
  }

  return data;
}

export async function getBigchunks(token, { city, limit = 10 } = {}) {
  const supabase = await supabaseClient(token);

  let query = supabase
    .from("properties")
    .select(
      `
     id,
      title,
      isOpen,
      transaction_type, 
      locality,
      plot_ownership ,
      plot_type,
      price,
      area_sqft,
      cover_image,
      city,
      user_name,
      posted_by
    `,
    )
    .eq("is_bigchunk", true)
    .eq("isOpen", true)
    .order("homepage_priority", { ascending: true })
    .limit(limit);

  if (city) {
    query = query.ilike("city", `%${city}%`); // <-- wildcard added
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Big Chunk Properties:", error);
    return null;
  }

  return data;
}

// Read single job
export async function getSingleProperty(token, { job_id }) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("properties")
    .select("*, applications:applications(*)") // removed companies
    .eq("id", job_id)
    .single();

  if (error) {
    console.error("Error fetching Job:", error);
    return null;
  }

  return data;
}

export async function toggle_isVerified(token, { job_id }) {
  const supabase = await supabaseClient(token);
  let query = supabase
    .from("properties")
    .select(
      "*, company: companies(name,logo_url), applications: applications(*)",
    )
    .eq("id", job_id);

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching Property:", error);
    return null;
  }

  return data;
}

export async function updateHiringStatus(token, { job_id }, isOpen) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("properties")
    .update({ isOpen })
    .eq("id", job_id)
    .select();

  if (error) {
    console.error("Error Updating Hiring Status:", error);
    return null;
  }

  return data;
}

export async function updateVerificationStatus(
  token,
  { job_id, verification_status },
) {
  const allowedStatuses = ["verified", "unverified", "rejected"];
  if (!allowedStatuses.includes(verification_status)) {
    throw new Error(
      `Invalid status. Allowed values: ${allowedStatuses.join(", ")}`,
    );
  }

  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("properties")
    .update({ verification_status: verification_status })
    .eq("job_id", job_id)
    .select("job_id, verification_status");

  if (error) {
    console.error("Error updating verification status:", error);
    throw error;
  }

  return data;
}

// - Add / Remove Saved Job
export async function saveProperty(token, { alreadySaved }, saveData) {
  const supabase = await supabaseClient(token);

  if (alreadySaved) {
    // If the job is already saved, remove it
    const { data, error: deleteError } = await supabase
      .from("saved_properties")
      .delete()
      .eq("id", saveData.job_id);

    if (deleteError) {
      console.error("Error removing saved job:", deleteError);
      return data;
    }

    return data;
  } else {
    // If the job is not saved, add it to saved jobs
    const { data, error: insertError } = await supabase
      .from("saved_properties")
      .insert([saveData])
      .select();

    if (insertError) {
      console.error("Error saving job:", insertError);
      return data;
    }

    return data;
  }
}

// - job isOpen toggle - (user_id = auth.uid())

export async function updateProperty(token, job_id, updatedData) {
  const supabase = await supabaseClient(token);
  const supabaseUrl = supabase.supabaseUrl;

  const uploadedImageUrls = [];
  const uploadedDocUrls = [];
  let uploadedSitePlanUrl = ""; // use let, not const

  // === Upload new plot images ===
  if (updatedData.new_images && updatedData.new_images.length > 0) {
    for (let i = 0; i < updatedData.new_images.length; i++) {
      const image = updatedData.new_images[i];
      if (!(image instanceof File)) continue;

      const random = Math.floor(Math.random() * 100000);
      const timestamp = Date.now();
      const fileName = `plot-${timestamp}-${random}-${image.name}`;

      const { error } = await supabase.storage
        .from("plot-images")
        .upload(fileName, image, { contentType: image.type });

      if (error) {
        console.error("Image upload failed:", error.message);
        throw new Error("Error uploading plot image");
      }

      const imageUrl = `${supabaseUrl}/storage/v1/object/public/plot-images/${fileName}`;
      uploadedImageUrls.push(imageUrl);
    }
  }

  // === Upload new verification docs ===
  if (
    updatedData.new_verification_docs &&
    updatedData.new_verification_docs.length > 0
  ) {
    for (let i = 0; i < updatedData.new_verification_docs.length; i++) {
      const doc = updatedData.new_verification_docs[i];
      const random = Math.floor(Math.random() * 100000);
      const timestamp = Date.now();
      const fileName = `doc-${timestamp}-${random}-${doc.name}`;

      const { error } = await supabase.storage
        .from("plot-docs")
        .upload(fileName, doc, { contentType: doc.type });

      if (error) {
        console.error("Doc upload failed:", error.message);
        throw new Error("Error uploading verification document");
      }

      const docUrl = `${supabaseUrl}/storage/v1/object/public/plot-docs/${fileName}`;
      uploadedDocUrls.push(docUrl);
    }
  }

  // === Upload new site plan image (single file) ===
  if (
    updatedData.new_site_plan_image &&
    updatedData.new_site_plan_image instanceof File
  ) {
    const siteImage = updatedData.new_site_plan_image;
    const random = Math.floor(Math.random() * 100000);
    const timestamp = Date.now();
    const fileName = `siteplan-${timestamp}-${random}-${siteImage.name}`;

    const { error } = await supabase.storage
      .from("subplots-images") // bucket name
      .upload(fileName, siteImage, { contentType: siteImage.type });

    if (error) {
      console.error("Site plan upload failed:", error.message);
      throw new Error("Error uploading site plan image");
    }

    uploadedSitePlanUrl = `${supabaseUrl}/storage/v1/object/public/subplots-images/${fileName}`;
  }

  // === Merge final data ===
  const payload = {
    ...updatedData,
    images: [...(updatedData.images || []), ...uploadedImageUrls],
    verification_docs: [
      ...(updatedData.verification_docs || []),
      ...uploadedDocUrls,
    ],
    site_plan_image: uploadedSitePlanUrl || updatedData.site_plan_image || null,
  };

  // Remove temporary keys
  delete payload.new_images;
  delete payload.new_verification_docs;
  delete payload.new_site_plan_image; // remove temp field instead of real DB column

  // === Update row in Supabase ===
  const { data, error } = await supabase
    .from("properties")
    .update(payload)
    .eq("id", job_id)
    .select()
    .single();

  if (error) {
    console.error("Property update error:", error.message);
    throw new Error("Error updating Property");
  }

  return data;
}

export async function updatePlotInfo(token, job_id, updatedData) {
  const supabase = await supabaseClient(token);
  const supabaseUrl = supabase.supabaseUrl;

  const uploadedImageUrls = [];
  const uploadedDocUrls = [];

  // === Upload new plot images ===
  if (updatedData.new_images && updatedData.new_images.length > 0) {
    for (let i = 0; i < updatedData.new_images.length; i++) {
      const image = updatedData.new_images[i];
      if (!(image instanceof File)) continue;

      const random = Math.floor(Math.random() * 100000);
      const timestamp = Date.now();
      const fileName = `plot-${timestamp}-${random}-${image.name}`;

      const { error } = await supabase.storage
        .from("plot-images")
        .upload(fileName, image, { contentType: image.type });

      if (error) {
        console.error("Image upload failed:", error.message);
        throw new Error("Error uploading plot image");
      }

      const imageUrl = `${supabaseUrl}/storage/v1/object/public/plot-images/${fileName}`;
      uploadedImageUrls.push(imageUrl);
    }
  }

  // === Upload new verification docs ===
  if (
    updatedData.new_verification_docs &&
    updatedData.new_verification_docs.length > 0
  ) {
    for (let i = 0; i < updatedData.new_verification_docs.length; i++) {
      const doc = updatedData.new_verification_docs[i];
      const random = Math.floor(Math.random() * 100000);
      const timestamp = Date.now();
      const fileName = `doc-${timestamp}-${random}-${doc.name}`;

      const { error } = await supabase.storage
        .from("plot-docs")
        .upload(fileName, doc, { contentType: doc.type });

      if (error) {
        console.error("Doc upload failed:", error.message);
        throw new Error("Error uploading verification document");
      }

      const docUrl = `${supabaseUrl}/storage/v1/object/public/plot-docs/${fileName}`;
      uploadedDocUrls.push(docUrl);
    }
  }

  // === Merge final data (no site plan at all) ===
  const payload = {
    ...updatedData,
    images: [...(updatedData.images || []), ...uploadedImageUrls],
    verification_docs: [
      ...(updatedData.verification_docs || []),
      ...uploadedDocUrls,
    ],
    site_plan_image: null, // ✅ Always null
  };

  // Remove temporary keys
  delete payload.new_images;
  delete payload.new_verification_docs;
  delete payload.new_site_plan_image; // in case frontend still sends it

  // === Update row in Supabase ===
  const { data, error } = await supabase
    .from("properties")
    .update(payload)
    .eq("id", job_id)
    .select()
    .single();

  if (error) {
    console.error("Plot update error:", error.message);
    throw new Error("Error updating plot");
  }

  return data;
}

export async function toggleJobVerifiedStatus(token, { job_id }, is_verified) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("properties")
    .update({ is_verified })
    .eq("id", job_id)
    .select();

  if (error) {
    console.error("Error updating verification status:", error);
    return null;
  }

  return data;
}

// get my created jobs
export async function getMyJobs(token, { user_id }) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("properties")
    .select("*,  applications(*)")
    .eq("user_id", user_id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching properties:", error);
    return null;
  }
  return data;
}

// Delete job
export async function deleteJob(token, { job_id }) {
  const supabase = await supabaseClient(token);

  // Get property first
  const { data: property, error: propertyError } = await supabase
    .from("properties")
    .select("user_id")
    .eq("id", job_id)
    .maybeSingle();

  if (propertyError) {
    console.error("Error fetching property:", propertyError);

    return null;
  }

  // Delete property
  const { data, error: deleteError } = await supabase
    .from("properties")
    .delete()
    .eq("id", job_id)
    .select();

  if (deleteError) {
    console.error("Error deleting property:", deleteError);

    return data;
  }

  // ✅ Decrement listings_used
  if (property?.user_id) {
    const { data: currentUser, error: userError } = await supabase
      .from("users")
      .select("listings_used")
      .eq("clerk_id", property.user_id)
      .maybeSingle();

    if (userError) {
      console.error("Error fetching user:", userError.message);
    } else if (currentUser) {
      const currentListings = currentUser?.listings_used || 0;

      const { error: updateError } = await supabase
        .from("users")
        .update({
          listings_used: Math.max(0, currentListings - 1),
        })
        .eq("clerk_id", property.user_id);

      if (updateError) {
        console.error("Error updating listings_used:", updateError.message);
      }
    }
  }

  return data;
}

// - post job
export async function addNewJob(token, _, jobData) {
  const supabase = await supabaseClient(token);

  // ✅ Check subscription limits

  const { data: activeSubscription } = await supabase
    .from("subscriptions")
    .select(
      `
    *,
    plans (*)
  `,
    )
    .eq("user_id", jobData.user_id)
    .eq("status", "active")
    .maybeSingle();

  const { data: subscriptionUser } = await supabase
    .from("users")
    .select("listings_used")
    .eq("clerk_id", jobData.user_id)
    .maybeSingle();

  const usedListings = subscriptionUser?.listings_used || 0;

  // Default free limit
  let listingLimit = 5;

  // If user has active subscription, use plan limit
  if (activeSubscription) {
    listingLimit = activeSubscription?.plans?.max_listings || 5;
  }

  if (usedListings >= listingLimit) {
    throw new Error(
      activeSubscription
        ? "Listing limit exceeded"
        : "Free listing limit exceeded. Please subscribe to post more properties.",
    );
  }

  const uploadedImageUrls = [];
  const uploadedDocUrls = [];
  let sitePlanImageUrl = null;

  // Upload plot images to "plot-images"
  for (let i = 0; i < jobData.images.length; i++) {
    const image = jobData.images[i];
    const random = Math.floor(Math.random() * 100000);
    const timestamp = Date.now();
    const fileName = `plot-${timestamp}-${random}-${image.name}`;

    const { error: uploadError } = await supabase.storage
      .from("plot-images")
      .upload(fileName, image, {
        contentType: image.type,
      });

    if (uploadError) {
      console.error("Image upload failed:", uploadError.message);
      throw new Error("Error uploading one of the plot images");
    }

    const imageUrl = `${supabaseUrl}/storage/v1/object/public/plot-images/${fileName}`;
    uploadedImageUrls.push(imageUrl);
  }

  // Upload verification documents to "plot-docs"
  if (jobData.verification_docs && jobData.verification_docs.length > 0) {
    for (let i = 0; i < jobData.verification_docs.length; i++) {
      const doc = jobData.verification_docs[i];
      const random = Math.floor(Math.random() * 100000);
      const timestamp = Date.now();
      const fileName = `doc-${timestamp}-${random}-${doc.name}`;

      const { error: docUploadError } = await supabase.storage
        .from("plot-docs")
        .upload(fileName, doc, {
          contentType: doc.type,
        });

      if (docUploadError) {
        console.error("Document upload failed:", docUploadError.message);
        throw new Error("Error uploading one of the verification documents");
      }

      const docUrl = `${supabaseUrl}/storage/v1/object/public/plot-docs/${fileName}`;
      uploadedDocUrls.push(docUrl);
    }
  }

  // ✅ Upload site plan image to "subplots-images"
  if (jobData.site_plan_image) {
    const sitePlan = jobData.site_plan_image;
    const random = Math.floor(Math.random() * 100000);
    const timestamp = Date.now();
    const fileName = `siteplan-${timestamp}-${random}-${sitePlan.name}`;

    const { error: sitePlanUploadError } = await supabase.storage
      .from("subplots-images")
      .upload(fileName, sitePlan, {
        contentType: sitePlan.type,
      });

    if (sitePlanUploadError) {
      console.error("Site plan upload failed:", sitePlanUploadError.message);
      throw new Error("Error uploading site plan image");
    }

    sitePlanImageUrl = `${supabaseUrl}/storage/v1/object/public/subplots-images/${fileName}`;
  }

  // Insert job data with image, document & site plan URLs
  const { data, error } = await supabase
    .from("properties")
    .insert([
      {
        ...jobData,
        images: uploadedImageUrls,
        cover_image: uploadedImageUrls[0] || null,
        verification_docs: uploadedDocUrls,
        site_plan_image: sitePlanImageUrl, // ✅ new field
      },
    ])
    .select();

  if (error) {
    console.error("Job insertion error:", error.message);

    throw new Error("Error creating job: " + error.message);
  }

  // ✅ Increment listings_used
  // ✅ Increment listings_used

  console.log("JOB USER ID:", jobData.user_id);

  const { data: currentUser, error: userError } = await supabase
    .from("users")
    .select("listings_used, clerk_id")
    .eq("clerk_id", jobData.user_id)
    .maybeSingle();

  console.log("CURRENT USER:", currentUser);

  if (userError) {
    console.error("Error fetching user:", userError.message);
  } else {
    if (!currentUser) {
      console.error("User not found");

      return data?.[0] || null;
    }

    const currentListings = currentUser?.listings_used || 0;

    const { error: updateError } = await supabase
      .from("users")
      .update({
        listings_used: currentListings + 1,
      })
      .eq("clerk_id", jobData.user_id);

    if (updateError) {
      console.error("Error updating listings_used:", updateError.message);
    }
  }

  return data?.[0] || null;
}

export async function getPropertyCountByLocality(token, { city, locality }) {
  const supabase = await supabaseClient(token);
  
  let query = supabase
    .from("properties")
    .select("*", { count: "exact", head: true })
    .eq("isOpen", true);
  
  if (city) query = query.ilike("city", `%${city}%`);
  if (locality) query = query.ilike("locality", `%${locality}%`);
  
  const { count, error } = await query;
  
  if (error) {
    console.error("Error fetching property count:", error);
    return 0;
  }
  
  console.log("getPropertyCountByLocality", { city, locality, count });
  return count || 0;
}

export async function getSingle(token, { job_id }) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", job_id)
    .single();

  if (error) {
    console.error("Supabase getSingle error:", error);
    throw error;
  }

  return data;
}
