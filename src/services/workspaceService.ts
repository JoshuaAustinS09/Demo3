import { SYSTEM_DEFAULTS } from "@/lib/constants";
import { getSupabaseClient } from "@/lib/supabase";
import { seedDemoWorkspaceIfEmpty } from "@/services/demoSeedService";
import type { DemoWorkspace, ReportPeriod } from "@/types";

export interface UpdateWorkspacePayload {
  name: string;
  business_profile: string;
  currency: string;
  default_report_period: ReportPeriod;
}

/**
 * Mengambil workspace milik user yang terautentikasi,
 * atau membuat workspace demo baru dan mengisinya dengan data contoh 6 bulan.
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
    await seedDemoWorkspaceIfEmpty(existing.id);
    return existing;
  }

  const { data: created, error: createError } = await supabase
    .from("demo_workspaces")
    .insert({
      user_id: userId,
      name: "Kedai Kopi Nusantara (Demo)",
      business_profile: "UMKM Kafe & Kuliner",
      currency: SYSTEM_DEFAULTS.CURRENCY,
      default_report_period: SYSTEM_DEFAULTS.DEFAULT_REPORT_PERIOD,
    })
    .select("*")
    .single<DemoWorkspace>();

  if (createError) {
    if (createError.code === "23505") {
      const { data: retryWorkspace, error: retryError } = await supabase
        .from("demo_workspaces")
        .select("*")
        .eq("user_id", userId)
        .single<DemoWorkspace>();

      if (!retryError && retryWorkspace) {
        await seedDemoWorkspaceIfEmpty(retryWorkspace.id);
        return retryWorkspace;
      }
    }

    throw new Error(`Gagal membuat workspace demo: ${createError.message}`);
  }

  await seedDemoWorkspaceIfEmpty(created.id);
  return created;
}

export async function updateWorkspaceSettings(
  workspaceId: string,
  payload: UpdateWorkspacePayload,
): Promise<DemoWorkspace> {
  const supabase = getSupabaseClient();
  const cleanName = payload.name.trim();
  if (!cleanName) {
    throw new Error("Nama bisnis wajib diisi.");
  }

  const { data, error } = await supabase
    .from("demo_workspaces")
    .update({
      name: cleanName,
      business_profile: payload.business_profile.trim(),
      currency: payload.currency,
      default_report_period: payload.default_report_period,
    })
    .eq("id", workspaceId)
    .select("*")
    .single<DemoWorkspace>();

  if (error) {
    throw new Error(`Gagal menyimpan pengaturan: ${error.message}`);
  }

  return data;
}
