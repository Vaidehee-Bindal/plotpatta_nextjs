import supabaseClient from "@/lib/supabase";



export async function getListings(token) {
  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("properties")
    .select("*");

  if (error) {
    console.error("Error fetching Property:", error);
    return null;
  }

  return data;
}

export async function  Toggle(token, id, currentValue) {
  if (!id) {
    console.error("Missing job ID");
    return null;
  }

  const supabase = await supabaseClient(token);

  const { data, error } = await supabase
    .from("properties")
    .update({ is_verified: !currentValue })
    .eq("id", id);

  if (error) {
    console.error("Error toggling is_verified:", error);
    return null;
  }

  return data;
}


