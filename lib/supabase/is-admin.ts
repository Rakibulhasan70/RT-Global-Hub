import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const supabase = await createClient();
  const { data: userData } = await supabase.auth.getUser();

  if (!userData.user) {
    return null;
  }

  const { data: adminCheck } = await supabase
    .from("admins")
    .select("id")
    .eq("id", userData.user.id)
    .single();

  if (!adminCheck) {
    return null;
  }

  return userData.user;
}