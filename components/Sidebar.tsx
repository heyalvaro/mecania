import Link from "next/link";

const ITEMS = [
  { href: "/", label: "Inicio", icon: "🏠" },
  { href: "/llamadas", label: "Llamadas", icon: "📞" },
  { href: "/citas", label: "Citas", icon: "📅" },
  { href: "/agente", label: "Agente IA", icon: "🤖" },
  { href: "/configuracion", label: "Configuración", icon: "⚙️" },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-60 md:flex-col border-r border-border bg-surface px-4 py-6 shrink-0">
      <div className="px-2 mb-8">
        <span className="text-lg font-extrabold tracking-tight text-white">MecanIA</span>
      </div>
      <nav className="flex flex-col gap-1">
        {ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted hover:text-white hover:bg-surface2 transition-colors"
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto px-2 pt-6 text-xs text-muted">
        PoC · datos sincronizados desde Retell vía n8n
      </div>
    </aside>
  );
}
