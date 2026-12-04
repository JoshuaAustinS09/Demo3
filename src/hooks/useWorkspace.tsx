import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import {
  ensureAnonymousSession,
  recoverAnonymousSession,
} from "@/services/authService";
import { getOrCreateWorkspace } from "@/services/workspaceService";
import type { DemoWorkspace } from "@/types";

type WorkspaceStatus = "loading" | "ready" | "error";

interface WorkspaceContextValue {
  workspace: DemoWorkspace | null;
  userId: string | null;
  status: WorkspaceStatus;
  error: string | null;
  retryInitialization: () => Promise<void>;
  recoverSession: () => Promise<void>;
  refreshWorkspace: () => Promise<void>;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(
  undefined,
);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<DemoWorkspace | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [status, setStatus] = useState<WorkspaceStatus>("loading");
  const [error, setError] = useState<string | null>(null);

  const initialize = useCallback(async (forceRecovery = false) => {
    if (!isSupabaseConfigured) {
      setStatus("error");
      setError(
        "Konfigurasi Supabase belum tersedia. Periksa VITE_SUPABASE_URL dan VITE_SUPABASE_ANON_KEY.",
      );
      return;
    }

    setStatus("loading");
    setError(null);

    try {
      const { user } = forceRecovery
        ? await recoverAnonymousSession()
        : await ensureAnonymousSession();

      const ws = await getOrCreateWorkspace(user.id);
      setUserId(user.id);
      setWorkspace(ws);
      setStatus("ready");
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat menyiapkan workspace demo.";
      setError(message);
      setStatus("error");
    }
  }, []);

  const refreshWorkspace = useCallback(async () => {
    if (!userId) return;
    try {
      const ws = await getOrCreateWorkspace(userId);
      setWorkspace(ws);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Gagal memperbarui workspace.";
      setError(message);
    }
  }, [userId]);

  useEffect(() => {
    void initialize(false);
  }, [initialize]);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const supabase = getSupabaseClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        setWorkspace(null);
        setUserId(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        workspace,
        userId,
        status,
        error,
        retryInitialization: () => initialize(false),
        recoverSession: () => initialize(true),
        refreshWorkspace,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error("useWorkspace harus digunakan di dalam WorkspaceProvider.");
  }
  return ctx;
}
