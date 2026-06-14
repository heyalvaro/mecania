import { login } from "@/lib/auth-actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-6">
      <div className="w-full max-w-sm bg-surface border border-border rounded-2xl p-6 flex flex-col gap-5">
        <div>
          <h1 className="text-xl font-extrabold text-white">MecanIA</h1>
          <p className="text-sm text-muted">Inicia sesión para ver el panel de control</p>
        </div>

        {error && (
          <div className="bg-danger/10 border border-danger/30 text-danger text-sm rounded-xl px-4 py-3">
            {error}
          </div>
        )}

        <form action={login} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-xs uppercase tracking-wide text-muted">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className="bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="tu@correo.com"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-xs uppercase tracking-wide text-muted">
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              required
              className="bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="mt-1 bg-primary text-white text-sm font-semibold rounded-lg px-4 py-2.5 hover:opacity-90 transition-opacity"
          >
            Entrar
          </button>
        </form>

        <p className="text-xs text-muted text-center">
          MecanIA · panel de control del agente de voz
        </p>
      </div>
    </div>
  );
}
