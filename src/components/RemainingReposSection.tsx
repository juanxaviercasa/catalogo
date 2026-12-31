import { useEffect, useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Search,
  Settings,
  Trash2,
  UserCheck,
  Wrench,
} from 'lucide-react';
import {
  REMAINING_REPOS,
  type RemainingCategory,
  type TriageDecision,
} from '../data/remaining-repos';

const STORAGE_KEY = 'cabellosalirrosas_remaining_decisions_v1';

const DECISION_STYLES: Record<TriageDecision, { label: string; active: string }> = {
  pendiente: { label: 'Sin decidir', active: 'bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300' },
  continuar: { label: 'Continuar', active: 'bg-emerald-600 text-white border-emerald-600' },
  interno: { label: 'Mantener interno', active: 'bg-amber-500 text-zinc-950 border-amber-500' },
  eliminar: { label: 'Para eliminar', active: 'bg-rose-600 text-white border-rose-600' },
};

export function RemainingReposSection() {
  const [catFilter, setCatFilter] = useState<'all' | RemainingCategory>('all');
  const [search, setSearch] = useState('');
  const [decisions, setDecisions] = useState<Record<string, TriageDecision>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Record<string, TriageDecision>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(decisions));
    } catch {
      // ignore storage quota errors
    }
  }, [decisions]);

  function setDecision(id: string, decision: TriageDecision) {
    setDecisions((prev) => ({
      ...prev,
      [id]: prev[id] === decision ? 'pendiente' : decision,
    }));
  }

  const counts = useMemo(
    () => ({
      all: REMAINING_REPOS.length,
      infra: REMAINING_REPOS.filter((r) => r.category === 'infra-ia').length,
      marca: REMAINING_REPOS.filter((r) => r.category === 'marca-personal').length,
      eliminar: REMAINING_REPOS.filter((r) => r.category === 'eliminar').length,
    }),
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return REMAINING_REPOS.filter((r) => {
      if (catFilter !== 'all' && r.category !== catFilter) return false;
      if (q) {
        const hay = `${r.name} ${r.summary} ${r.recommendation} ${r.language}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [catFilter, search]);

  const markedToDelete = Object.values(decisions).filter((d) => d === 'eliminar').length;
  const markedToContinue = Object.values(decisions).filter((d) => d === 'continuar').length;

  return (
    <section className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              <Wrench className="w-3.5 h-3.5" />
              <span>Revisión y Depuración · Los Otros 24 Repositorios</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-zinc-50">
              Proyectos Restantes: Decide si Continuar, Mantener Interno o Eliminar
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              Aquí están los <strong>24 repositorios</strong> que completan tus 88 proyectos (64 vendibles + 24 técnicos/personales/vacíos). Marca tu decisión en cada tarjeta (se guarda en tu navegador) o entra directo a GitHub para borrar los vacíos.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 px-3 py-2 text-center">
              <div className="text-base font-extrabold font-mono text-emerald-700 dark:text-emerald-400">
                {markedToContinue}
              </div>
              <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Continuar</div>
            </div>
            <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/30 px-3 py-2 text-center">
              <div className="text-base font-extrabold font-mono text-rose-700 dark:text-rose-400">
                {markedToDelete}
              </div>
              <div className="text-[11px] text-zinc-600 dark:text-zinc-400">Para borrar</div>
            </div>
          </div>
        </div>

        {/* Sub-filters + Search */}
        <div className="flex flex-col lg:flex-row gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCatFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                catFilter === 'all'
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100'
                  : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              Todos ({counts.all})
            </button>
            <button
              type="button"
              onClick={() => setCatFilter('infra-ia')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                catFilter === 'infra-ia'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Infraestructura IA & Dev ({counts.infra})</span>
            </button>
            <button
              type="button"
              onClick={() => setCatFilter('marca-personal')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                catFilter === 'marca-personal'
                  ? 'bg-amber-500 text-zinc-950 border-amber-500'
                  : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Marca Personal ({counts.marca})</span>
            </button>
            <button
              type="button"
              onClick={() => setCatFilter('eliminar')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                catFilter === 'eliminar'
                  ? 'bg-rose-600 text-white border-rose-600'
                  : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Candidatos a Eliminar ({counts.eliminar})</span>
            </button>
          </div>

          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar en los 24 proyectos restantes..."
              className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((repo) => {
          const decision = decisions[repo.id] ?? 'pendiente';
          const badgeClass =
            repo.category === 'eliminar'
              ? 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30'
              : repo.category === 'marca-personal'
                ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30'
                : 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30';

          return (
            <article
              key={repo.id}
              className={`rounded-2xl border bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between gap-3.5 shadow-xs ${
                decision === 'eliminar'
                  ? 'border-rose-500/60 bg-rose-50/30 dark:bg-rose-950/10'
                  : decision === 'continuar'
                    ? 'border-emerald-500/60'
                    : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${badgeClass}`}>
                    {repo.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
                    <span>{repo.sizeKb >= 1024 ? `${(repo.sizeKb / 1024).toFixed(1)} MB` : `${repo.sizeKb} KB`}</span>
                    <span>•</span>
                    <span>{repo.private ? 'Privado' : 'Público'}</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-zinc-50 truncate">
                      {repo.name}
                    </h4>
                    {repo.archived && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 shrink-0">
                        <Archive className="w-2.5 h-2.5" />
                        Archivado
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    {repo.summary}
                  </p>
                </div>

                <div
                  className={`rounded-xl border p-2.5 text-xs leading-snug ${
                    repo.suggestedAction === 'eliminar'
                      ? 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/50 text-rose-900 dark:text-rose-200'
                      : repo.suggestedAction === 'continuar'
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/50 text-emerald-900 dark:text-emerald-200'
                        : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <strong>Sugerencia: </strong>
                  {repo.recommendation}
                </div>
              </div>

              <div className="space-y-2.5 pt-2.5 border-t border-zinc-100 dark:border-zinc-800">
                {/* Interactive Decision Pills */}
                <div className="flex items-center gap-1.5">
                  {(['continuar', 'interno', 'eliminar'] as const).map((opt) => {
                    const active = decision === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDecision(repo.id, opt)}
                        className={`flex-1 inline-flex items-center justify-center gap-1 px-2 py-1.5 rounded-lg text-[11px] font-bold border transition-colors cursor-pointer ${
                          active
                            ? DECISION_STYLES[opt].active
                            : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                        }`}
                      >
                        {active && <CheckCircle2 className="w-3 h-3" />}
                        <span>{opt === 'continuar' ? 'Continuar' : opt === 'interno' ? 'Interno' : 'Eliminar'}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Direct Links */}
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <a
                      href={repo.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-zinc-800 dark:text-zinc-200 hover:text-amber-600"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Ver Repo</span>
                    </a>
                    {repo.demoUrl && (
                      <a
                        href={repo.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                      >
                        <span>Demo</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <a
                    href={repo.dangerZoneUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                    title="Abrir Danger Zone en GitHub para archivar o eliminar"
                  >
                    <Settings className="w-3 h-3" />
                    <span>Gestionar / Borrar</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
