import type { Session, User } from "@supabase/supabase-js";
import { getSupabaseClient } from "@/lib/supabase";

export interface AuthSessionResult {
  session: Session;
  user: User;
}

/**
 * Memastikan sesi Supabase Anonymous Auth aktif.
 * Jika sesi tidak ada atau sudah kedaluwarsa, otomatis membuat sesi anonim baru.
 */
export async function ensureAnonymousSession(): Promise<AuthSessionResult> {
  const supabase = getSupabaseClient();

  const { data: sessionData, error: sessionError } =
    await supabase.auth.getSession();

  if (!sessionError && sessionData.session) {
    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (!userError && userData.user) {
      return {
        session: sessionData.session,
        user: userData.user,
      };
    }
    // Sesi lokal tidak valid di server -> bersihkan sebelum login ulang
    await supabase.auth.signOut({ scope: "local" });
  }

  const { data: anonData, error: anonError } =
    await supabase.auth.signInAnonymously();

  if (anonError || !anonData.session || !anonData.user) {
    throw new Error(
      anonError?.message ??
        "Gagal memulai sesi demo anonim. Pastikan Anonymous Sign-Ins aktif di Supabase.",
    );
  }

  return {
    session: anonData.session,
    user: anonData.user,
  };
}

/**
 * Memulihkan sesi yang bermasalah dengan membersihkan sesi lokal dan membuat sesi anonim baru.
 */
export async function recoverAnonymousSession(): Promise<AuthSessionResult> {
  const supabase = getSupabaseClient();
  await supabase.auth.signOut({ scope: "local" });
  return ensureAnonymousSession();
}
