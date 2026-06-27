import { useUserStore } from "@/store/userStore";
import { useUser } from "@clerk/expo";
import { useEffect } from "react";
import { useSupabase } from "./useSupabase";

export const useUserSync = () => {
  const { user } = useUser();
  const setIsAdmin = useUserStore((state) => state.setIsAdmin);
  const authSupabase = useSupabase();

  useEffect(() => {
    let isCancelled = false;

    if (!user) {
      setIsAdmin(false);
      return;
    }

    const syncUser = async () => {
      const { data, error } = await authSupabase
        .from("users")
        .select("clerk_id, is_admin")
        .eq("clerk_id", user.id)
        .single();

      if (isCancelled) return;

      if (error) {
        if (error.code === "PGRST116") {
          // PGRST116 = 0 rows returned, which means the user does not exist yet. Safe to insert.
          const { data: newUser, error: insertError } = await authSupabase
            .from("users")
            .insert({
              clerk_id: user.id,
              email: user.emailAddresses[0]?.emailAddress || "",
              first_name: user.firstName,
              last_name: user.lastName,
              avatar_url: user.imageUrl,
            })
            .select("is_admin")
            .single();

          if (isCancelled) return;

          if (insertError) {
            console.error("Error inserting user:", insertError.message);
            return;
          }

          setIsAdmin(newUser?.is_admin ?? false);
        } else {
          // Real database/network query failure. Log error and do not proceed to insert.
          console.error("Error looking up user:", error.message);
          return;
        }
      } else if (data) {
        // User exists - just sync isAdmin to Zustand
        setIsAdmin(data.is_admin ?? false);
      }
    };

    syncUser();

    return () => {
      isCancelled = true;
    };
  }, [user, authSupabase, setIsAdmin]);
};
