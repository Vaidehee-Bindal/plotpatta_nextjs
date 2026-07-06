import { useUser } from "@clerk/clerk-react";
import { supabase } from "@/utils/supabase";

export const useSyncUser = () => {
  const { user, isLoaded } = useUser();

  const syncUser = async () => {
    if (!isLoaded || !user) return;

    try {
      // check if exists
      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("clerk_id", user.id)
        .maybeSingle(); // ✅ FIXED

      if (error) {
        console.error("Fetch error:", error);
        return;
      }

      // insert if not exists
      if (!data) {
        const { error: insertError } = await supabase.from("users").insert({
          clerk_id: user.id,
          email: user.primaryEmailAddress?.emailAddress,
          name: user.fullName,
          image_url: user.imageUrl,
          plan: "free",
        });

        if (insertError) {
          console.error("Insert error:", insertError);
        } else {
          console.log("✅ User stored in DB");
        }
      }
    } catch (err) {
      console.error("Sync error:", err);
    }
  };

  // ✅ IMPORTANT: return all
  return { syncUser, user, isLoaded };
};