import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnnonKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl) {
  throw new Error("Missing environment variable: EXPO_PUBLIC_SUPABASE_URL");
}
if (!supabaseAnnonKey) {
  throw new Error("Missing environment variable: EXPO_PUBLIC_SUPABASE_KEY");
}

export const supabase = createClient(supabaseUrl!, supabaseAnnonKey!);

export function createClerkSupabaseClient(
  getToken: () => Promise<string | null>,
) {
  return createClient(supabaseUrl!, supabaseAnnonKey!, {
    async accessToken() {
      return getToken();
    },
  });
}
