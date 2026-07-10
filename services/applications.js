import supabaseClient from "@/lib/supabase";

// - Apply to job ( candidate )
export async function applyToJob(token, _, jobData) {
  const supabase = await supabaseClient(token);

  // Insert application only
  const { data: application, error: appError } =
    await supabase
      .from("applications")
      .insert([{ ...jobData }])
      .select()
      .single();

  if (appError) {
    console.error(
      "Application Insert Error:",
      appError
    );

    throw new Error(
      appError.message ||
        "Error submitting application"
    );
  }

  return application;
}



// - Edit Application Status ( recruiter )
export async function updateApplicationStatus(token, { job_id }, status) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("applications")
    .update({ status })
    .eq("job_id", job_id)
    .select();

  if (error || data.length === 0) {
    console.error("Error Updating Application Status:", error);
    return null;
  }

  return data;
}
export async function fetchJobApplicationStatus(token, candidate_id, job_id) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("applications")
    .select("status")
    .eq("candidate_id", candidate_id)
    .eq("job_id", job_id)
    .single()
    .order("created_at", { ascending: false });// Use `.single()` to ensure only one record is fetched

  if (error) {
    console.error("Error Fetching Application Status:", error);
    return null;
  }

  return data?.status || null; // Return the status or null if not found
}

export async function getApplications(token, { user_id }) {
  const supabase = await supabaseClient(token);
  const { data, error } = await supabase
    .from("applications")
    .select("*, job:jobs(title, company:companies(name))")
    .eq("candidate_id", user_id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching Applications:", error);
    return null;
  }

  return data;
}


