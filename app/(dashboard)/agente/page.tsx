export default function AgentePage() {
  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-extrabold">Agente IA</h1>
        <p className="text-sm text-muted">Estado y configuración del agente de voz (Retell)</p>
      </header>
      <div className="bg-surface border border-border rounded-2xl p-8 text-center text-muted text-sm">
        Próximamente: estado del agente, enlace a Retell y métricas de uso de la API.
      </div>
    </div>
  );
}
