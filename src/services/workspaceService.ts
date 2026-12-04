import { SYSTEM_DEFAULTS } from "@/lib/constants";
import { getSupabaseClient } from "@/lib/supabase";
import type { DemoWorkspace } from "@/types";

/**
 * Mengambil workspace milik user yang terautentikasi,
 * atau membuat workspace demo baru secara otomatis jika belum ada.
 */
export async function getOrCreateWorkspace(
  userId: string,
): Promise<DemoWorkspace> {
  const supabase = getSupabaseClient();

  const { data: existing, error: fetchError } = await supabase
    .from("demo_workspaces")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle<DemoWorkspace>();

  if (fetchError) {
    throw new Error(`Gagal memuat workspace: ${fetchError.message}`);
  }

  if (existing) {
    return existing;
  }

  const { data: created, error: createError } = await supabase
    .from("demo_workspaces")
    .insert({
      user_id: userId,
      name: "Bisnis Demo Finora",
      business_profile: "UMKM / Bisnis Kecil",
      currency: SYSTEM_DEFAULTS.CURRENCY,
      default_report_period: SYSTEM_DEFAULTS.DEFAULT_REPORT_PERIOD,
    })
    .select("*")
    .single<DemoWorkspace>();

  if (createError) {
    // Jika terjadi race condition (unique_violation 23505), ambil ulang workspace yang sudah dibuat
    if (createError.code === "23505") {
      const { data: retryWorkspace, error: retryError } = await supabase
        .from("demo_workspaces")
        .select("*")
        .eq("user_id", userId)
        .single<DemoWorkspace>();

      if (!retryError && retryWorkspace) {
        return retryWorkspace;
      }
    }

    throw new Error(`Gagal membuat workspace demo: ${createError.message}`);
  }

  return created;
}
