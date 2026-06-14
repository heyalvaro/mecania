import Sidebar from "@/components/Sidebar";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { logout } from "@/lib/auth-actions";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  let userEmail: string | null = null;

  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const { data } = await supabase.auth.getUser();
    userEmail = data.user?.email ?? null;
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 min-w-0 flex flex-col">
        <div className="flex items-center justify-end gap-3 px-6 py-3 border-b border-border text-xs text-muted">
          {userEmail ? (
            <>
              <span>{userEmail}</span>
              <form action={logout}>
                <button
                  type="submit"
                  className="text-muted hover:text-white transition-colors underline-offset-2 hover:underline"
                >
                  Cerrar sesión
                </button>
              </form>
            </>
          ) : (
            <span>Modo local sin autenticación</span>
          )}
        </div>
        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}
