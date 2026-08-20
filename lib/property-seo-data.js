import { createClient } from "@supabase/supabase-js";
import { titleCaseSlug, typeFromRoute } from "@/lib/seo";

const PAGE_SIZE = 10;

function createPublicSupabaseClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) return null;

  return createClient(supabaseUrl, supabaseAnonKey);
}

export async function getListingSeoData({ city, type, locality, page = 1 }) {
  const supabase = createPublicSupabaseClient();
  if (!supabase) return { jobs: [], totalResults: 0 };

  const formattedCity = titleCaseSlug(city);
  const formattedLocality = locality ? titleCaseSlug(locality) : undefined;
  const formattedType = titleCaseSlug(typeFromRoute(type));
  const offset = Math.max(0, page - 1) * PAGE_SIZE;

  let query = supabase
    .from("properties")
    .select(
      `
      id,
      title,
      rera_id,
      locality,
      cover_image,
      images,
      price,
      city
    `,
      { count: "exact" },
    )
    .eq("isOpen", true)
    .eq("city", formattedCity)
    .eq("plot_type", formattedType)
    .order("is_citytopproject", { ascending: false })
    .order("is_featuredproject", { ascending: false })
    .order("id", { ascending: false })
    .range(offset, offset + PAGE_SIZE - 1);

  if (formattedLocality) {
    query = query.eq("locality", formattedLocality);
  }

  let result;

  try {
    result = await query;
  } catch {
    return { jobs: [], totalResults: 0 };
  }

  const { data, count, error } = result;

  if (error) {
    return { jobs: [], totalResults: 0 };
  }

  return {
    jobs: data || [],
    totalResults: count || 0,
  };
}

export async function getPropertySeoData(id) {
  const supabase = createPublicSupabaseClient();
  if (!supabase || !id) return null;

  let result;

  try {
    result = await supabase
      .from("properties")
      .select(
        `
        id,
        title,
        plot_desc,
        locality,
        city,
        plot_type,
        cover_image,
        images
      `,
      )
      .eq("id", id)
      .single();
  } catch {
    return null;
  }

  const { data, error } = result;

  if (error) return null;

  return data;
}
