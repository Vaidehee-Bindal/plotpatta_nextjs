import supabaseClient, { supabaseUrl } from "@/lib/supabase";

// Add New SubPlot
export async function addNewSubPlot(token, _, subPlotData) {
  const supabase = await supabaseClient(token);

  // Generate random image name
  const random = Math.floor(Math.random() * 90000);
  const fileName = `subplot-${random}-${subPlotData.job_id}`;

  // Upload image to "subplots-images" bucket
  const { error: uploadError } = await supabase.storage
    .from("subplots-images")
    .upload(fileName, subPlotData.image);

  if (uploadError) {
    console.error(uploadError);
    throw new Error("Error uploading subplot image");
  }

  // Get public image URL
  const image_url = `${supabaseUrl}/storage/v1/object/public/subplots-images/${fileName}`;

  // Insert data into sub_plots table
  const { data, error } = await supabase
    .from("sub_plots")
    .insert([
      {
        job_id: subPlotData.job_id,       // UUID (make sure it's correct!)
        area_sqft: subPlotData.area_sqft,
        price: subPlotData.price,
        image_url: image_url,
      },
    ])
    .select();

  if (error) {
    console.error(error);
    throw new Error("Error inserting subplot");
  }

  return data;
}



