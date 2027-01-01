import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Brain,
  Briefcase,
  Check,
  Code2,
  Cpu,
  DollarSign,
  ExternalLink,
  Flame,
  GraduationCap,
  Layers,
  MonitorPlay,
  Moon,
  Plus,
  Presentation,
  Search,
  Sparkles,
  Sun,
  Terminal,
  Tv,
  AlertTriangle,
  Wrench,
  Rocket,
  LogOut,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  HORMOZI_MODEL_META,
  PACKS,
  PLAYBOOKS,
  type HormoziModel,
  type PackId,
  type PackInfo,
  type SalesPlaybook,
} from './data/catalog';
import { PlaybookModal } from './components/PlaybookModal';
import { LiveQueueDrawer } from './components/LiveQueueDrawer';
import { RemainingReposSection } from './components/RemainingReposSection';
import { MasterPromptModal } from './components/MasterPromptModal';
import { LaunchPlanSection } from './components/LaunchPlanSection';
import { REMAINING_REPOS } from './data/remaining-repos';

const PACK_ICONS: Record<PackId, typeof GraduationCap> = {
  preuni: GraduationCap,
  docentes: Presentation,
  stem: Atom,
  pymes: Briefcase,
  bienestar: Brain,
  infra: Cpu,
};

const ACCENT_STYLES: Record<
  PackInfo['accent'],
  { pill: string; border: string; activeTab: string }
> = {
  amber: {
    pill: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
    border: 'border-amber-500/40',
    activeTab: 'bg-amber-500 text-zinc-950 border-amber-500',
  },
  violet: {
    pill: 'bg-violet-500/15 text-violet-800 dark:text-violet-300 border-violet-500/30',
    border: 'border-violet-500/40',
    activeTab: 'bg-violet-600 text-white border-violet-600',
  },
  cyan: {
    pill: 'bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-500/30',
    border: 'border-cyan-500/40',
    activeTab: 'bg-cyan-600 text-white border-cyan-600',
  },
  emerald: {
    pill: 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/40',
    activeTab: 'bg-emerald-600 text-white border-emerald-600',
  },
  rose: {
    pill: 'bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-500/30',
    border: 'border-rose-500/40',
    activeTab: 'bg-rose-600 text-white border-rose-600',
  },
  blue: {
    pill: 'bg-blue-500/15 text-blue-800 dark:text-blue-300 border-blue-500/30',
    border: 'border-blue-500/40',
    activeTab: 'bg-blue-600 text-white border-blue-600',
  },
};

const WARNING_BADGE_STYLES = {
  listo: 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200',
  'falta-pulir': 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200',
  incompleto: 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200',
  'solo-interno': 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200',
};

export default function App() {
  // Modo claro por defecto
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState<'catalogo' | 'lanzamiento'>('lanzamiento');
  const [activePack, setActivePack] = useState<PackId | 'all' | 'restantes'>('all');
  const [modelFilter, setModelFilter] = useState<'all' | HormoziModel>('all');
  const [onlyWithDemo, setOnlyWithDemo] = useState(false);
  const [search, setSearch] = useState('');

  const [activePlaybook, setActivePlaybook] = useState<SalesPlaybook | null>(null);
  const [liveQueueIds, setLiveQueueIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [promptModalOpen, setPromptModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  const liveDemoCount = useMemo(() => PLAYBOOKS.filter((p) => Boolean(p.demoUrl)).length, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PLAYBOOKS.filter((item) => {
      if (activePack !== 'all' && item.pack !== activePack) return false;
      if (modelFilter !== 'all' && item.hormoziModel !== modelFilter) return false;
      if (onlyWithDemo && !item.demoUrl) return false;
      if (q) {
        const hay = `${item.name} ${item.whatItIs} ${item.liveHook} ${item.problems.join(' ')} ${
          item.beforeFeeling
        } ${item.afterFeeling} ${item.giveForFree} ${item.chargeFor} ${item.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [activePack, modelFilter, onlyWithDemo, search]);

  const activePackInfo = useMemo(
    () =>
      activePack === 'all' || activePack === 'restantes'
        ? null
        : PACKS.find((p) => p.id === activePack) ?? null,
    [activePack],
  );

  const liveQueueItems = useMemo(
    () => liveQueueIds.map((id) => PLAYBOOKS.find((p) => p.id === id)).filter(Boolean) as SalesPlaybook[],
    [liveQueueIds],
  );

  function toggleQueue(id: string) {
    setLiveQueueIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function jumpToPack(id: PackId) {
    setActivePack(id);
    document.getElementById('playbooks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetFilters() {
    setActivePack('all');
    setModelFilter('all');
    setOnlyWithDemo(false);
    setSearch('');
  }

  const hasFilters = activePack !== 'all' || modelFilter !== 'all' || onlyWithDemo || search.trim() !== '';

  const activeIndex = useMemo(
    () => (activePlaybook ? filtered.findIndex((p) => p.id === activePlaybook.id) : -1),
    [activePlaybook, filtered],
  );

  const handlePrevPlaybook =
    activeIndex > 0 ? () => setActivePlaybook(filtered[activeIndex - 1]) : undefined;
  const handleNextPlaybook =
    activeIndex >= 0 && activeIndex < filtered.length - 1
      ? () => setActivePlaybook(filtered[activeIndex + 1])
      : undefined;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-sm shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-extrabold tracking-tight truncate">
                  {BRAND_CONFIG.title}
                </span>
                <span className="hidden sm:inline-flex text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950">
                  Uso Interno
                </span>
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                {BRAND_CONFIG.subtitle}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Primary Section Switcher */}
            <div className="hidden md:flex items-center p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setActiveView('lanzamiento')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  activeView === 'lanzamiento'
                    ? 'bg-amber-500 text-zinc-950 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Rocket className="w-3.5 h-3.5" />
                <span>Plan Enero 2027</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveView('catalogo')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                  activeView === 'catalogo'
                    ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Catálogo ({PLAYBOOKS.length})</span>
              </button>
            </div>

            <button
              onClick={() => setPromptModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-violet-300 dark:border-violet-700 bg-violet-50 dark:bg-violet-500/15 hover:bg-violet-100 dark:hover:bg-violet-500/25 text-violet-800 dark:text-violet-300 text-xs font-bold transition-colors cursor-pointer"
              title="Copiar Prompt Maestro para auditar y subir tus carpetas locales a GitHub"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Prompt Carpetas Locales</span>
            </button>

            <button
              onClick={() => setDarkMode((v) => !v)}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Cambiar modo claro/oscuro"
              title={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-colors cursor-pointer shadow-sm"
            >
              <MonitorPlay className="w-4 h-4" />
              <span>Mi Live de Hoy</span>
              {liveQueueIds.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-white text-rose-700 font-mono text-[11px] font-extrabold">
                  {liveQueueIds.length}
                </span>
              )}
            </button>

            <a
              href="/_auth/logout"
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 hover:bg-rose-50 dark:hover:bg-rose-950/30 hover:border-rose-300 text-zinc-600 dark:text-zinc-300 hover:text-rose-700 transition-colors"
              aria-label="Cerrar sesión"
              title="Cerrar sesión"
            >
              <LogOut className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Mobile Primary View Switcher */}
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 flex items-center gap-2 bg-zinc-50/90 dark:bg-zinc-950">
          <button
            type="button"
            onClick={() => setActiveView('lanzamiento')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
              activeView === 'lanzamiento'
                ? 'bg-amber-500 text-zinc-950 border-amber-500'
                : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
            }`}
          >
            <Rocket className="w-3.5 h-3.5" />
            <span>Plan Enero 2027</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveView('catalogo')}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
              activeView === 'catalogo'
                ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100'
                : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Catálogo ({PLAYBOOKS.length})</span>
          </button>
        </div>
      </header>

      {activeView === 'lanzamiento' ? (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <LaunchPlanSection />
        </main>
      ) : (
        <>
      {/* Strategic Command Hero */}
      <section className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold border border-amber-500/30 bg-amber-50 dark:bg-amber-500/10 text-amber-800 dark:text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Estrategia de 3 Vías · Vibe Coding · Taller/Skool · Venta Directa</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
                Muestra tus apps en vivo, protege tu código y monetiza por 3 vías
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                Cada uno de tus <strong>{PLAYBOOKS.length} proyectos</strong> te sirve como: <strong>1) Escaparate en Live para monetizar Ads</strong> (enseñas la app terminada y la lógica general, sin regalar código), <strong>2) Puerta a tu Taller pago o Skool</strong> (con paso a paso y clonado privado) y <strong>3) Venta directa del software implementado</strong>.
              </p>
            </div>

            {/* Compact KPI Box */}
            <div className="grid grid-cols-3 gap-2.5 shrink-0">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-center">
                <div className="text-xl font-extrabold font-mono">{PLAYBOOKS.length}</div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Playbooks</div>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-center">
                <div className="text-xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                  {liveDemoCount}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Demos Live</div>
              </div>
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3.5 py-2.5 text-center">
                <div className="text-xl font-extrabold font-mono text-amber-600 dark:text-amber-400">
                  {PLAYBOOKS.length * 3}
                </div>
                <div className="text-[11px] text-zinc-500 dark:text-zinc-400">Ángulos</div>
              </div>
            </div>
          </div>

          {/* 3-Tier Strategy Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-sky-200 dark:border-sky-900/60 bg-sky-50/60 dark:bg-sky-950/20 p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-sky-800 dark:text-sky-300">
                <Tv className="w-4 h-4" />
                <span>Vía 1 · Escaparate Live & Ads (Sin regalar código)</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug">
                Muestras la app ya terminada y la idea del prompt con <strong>Vibe Coding</strong> como gancho de alto valor — sin entregar el repo ni el paso a paso completo.
              </p>
            </div>
            <div className="rounded-2xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/20 p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-violet-800 dark:text-violet-300">
                <GraduationCap className="w-4 h-4" />
                <span>Vía 2 · Taller Fijo / Comunidad Skool</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug">
                Pago fijo (3 días / semanas) o suscripción en <strong>Skool</strong> para ahorrar tiempo autodidacta: ahí SÍ enseñas el paso a paso y das acceso privado para clonar.
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800 dark:text-emerald-300">
                <DollarSign className="w-4 h-4" />
                <span>Vía 3 · Venta Directa del Software</span>
              </div>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug">
                Para quien no quiere aprender ni programar: compra directamente el software ya terminado e implementado con su marca.
              </p>
            </div>
          </div>

          {/* 2 Core Pillar Quick-Launchers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => jumpToPack('preuni')}
              className="group text-left rounded-2xl border border-amber-300 dark:border-amber-500/35 bg-amber-50/60 dark:bg-amber-500/10 p-4 sm:p-5 hover:border-amber-500 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                  <GraduationCap className="w-4 h-4" />
                  <span>Público 1 · Academia PreUNI (Filtro ≥ 18 años con experiencia postulando)</span>
                </span>
                <ArrowRight className="w-4 h-4 text-amber-600 group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-1.5 leading-relaxed">
                <strong>Jugada Hormozi:</strong> Resuelves preguntas reales en vivo + regalas simulacro/diagnóstico gratis → cobras membresía intensiva y plan de ingreso definitivo (UNMSM, UNI, FFAA/PNP).
              </p>
            </button>

            <button
              onClick={() => jumpToPack('docentes')}
              className="group text-left rounded-2xl border border-violet-300 dark:border-violet-500/35 bg-violet-50/60 dark:bg-violet-500/10 p-4 sm:p-5 hover:border-violet-500 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-800 dark:text-violet-300">
                  <Presentation className="w-4 h-4" />
                  <span>Público 2 · Docentes Emprendedores (Webs, Blogs, Pizarra, Embudos)</span>
                </span>
                <ArrowRight className="w-4 h-4 text-violet-600 group-hover:translate-x-1 transition-transform shrink-0" />
              </div>
              <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 mt-1.5 leading-relaxed">
                <strong>Jugada Hormozi:</strong> Enseñas el método o regalas la demo/herramienta base en el Live → cobras la implementación llave en mano con su marca, dominio y configuración lista.
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* Main Playbook Explorer */}
      <main id="playbooks" className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Category Tabs */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-600" />
              <span>Filtrar por Línea de Negocio</span>
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Haz clic en cualquier proyecto para abrir el Guión + Teleprompter
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-1 no-scrollbar">
            <button
              onClick={() => setActivePack('all')}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                activePack === 'all'
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100'
                  : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
              }`}
            >
              Todos ({PLAYBOOKS.length})
            </button>

            {PACKS.map((p) => {
              const Icon = PACK_ICONS[p.id];
              const count = PLAYBOOKS.filter((x) => x.pack === p.id).length;
              const isActive = activePack === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePack(p.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    isActive
                      ? ACCENT_STYLES[p.accent].activeTab
                      : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{p.shortName}</span>
                  <span className="opacity-75 font-mono">({count})</span>
                </button>
              );
            })}

            <button
              onClick={() => setActivePack('restantes')}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                activePack === 'restantes'
                  ? 'bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-950 border-zinc-800 dark:border-zinc-200'
                  : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-300 dark:border-zinc-700 hover:border-zinc-500'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Depurar / Personal</span>
              <span className="opacity-75 font-mono">({REMAINING_REPOS.length})</span>
            </button>
          </div>
        </div>

        {activePack === 'restantes' ? (
          <RemainingReposSection />
        ) : (
          <>

        {/* Selected Pack Master Strategy */}
        {activePackInfo && (
          <section
            className={`rounded-2xl border ${ACCENT_STYLES[activePackInfo.accent].border} bg-white dark:bg-zinc-900 p-5 space-y-4 shadow-sm`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span
                  className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border mb-1.5 ${
                    ACCENT_STYLES[activePackInfo.accent].pill
                  }`}
                >
                  {activePackInfo.badge}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold">{activePackInfo.title}</h3>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-3.5">
                <div className="font-bold uppercase text-zinc-500 dark:text-zinc-400 mb-1">
                  A quién le hablas en el Live
                </div>
                <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {activePackInfo.buyerFilter}
                </p>
              </div>
              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 p-3.5">
                <div className="font-bold uppercase text-rose-700 dark:text-rose-400 mb-1">
                  Dolor emocional central
                </div>
                <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {activePackInfo.corePain}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 p-3.5">
                <div className="font-bold uppercase text-emerald-700 dark:text-emerald-400 mb-1">
                  Jugada Maestra Hormozi
                </div>
                <p className="text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  {activePackInfo.hormoziMasterPlay}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Search & Hormozi Model Filters */}
        <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3 shadow-xs">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar proyecto, dolor, gancho o tema para tu Live (ej. pizarra, san marcos, loom, tesis, kdp, pyme)..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={modelFilter}
                onChange={(e) => setModelFilter(e.target.value as 'all' | HormoziModel)}
                className="px-3 py-2.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200"
              >
                <option value="all">Modelo Hormozi: Todos</option>
                {(Object.keys(HORMOZI_MODEL_META) as HormoziModel[]).map((k) => (
                  <option key={k} value={k}>
                    {HORMOZI_MODEL_META[k].short}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setOnlyWithDemo((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  onlyWithDemo
                    ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-500/40'
                    : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Solo con Demo en Pantalla</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              Mostrando <strong className="text-zinc-900 dark:text-zinc-100">{filtered.length}</strong> de{' '}
              {PLAYBOOKS.length} playbooks de venta
            </span>
            {hasFilters && (
              <button
                onClick={resetFilters}
                className="text-amber-700 dark:text-amber-400 font-semibold hover:underline cursor-pointer"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </section>

        {/* Playbook Cards Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-3">
            <p className="text-base font-semibold">No hay playbooks con esos filtros.</p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold cursor-pointer"
            >
              Ver los {PLAYBOOKS.length} proyectos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {filtered.map((item) => {
              const packObj = PACKS.find((p) => p.id === item.pack)!;
              const style = ACCENT_STYLES[packObj.accent];
              const PackIcon = PACK_ICONS[item.pack];
              const inQueue = liveQueueIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className={`rounded-2xl border bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between transition-all shadow-xs hover:shadow-md ${
                    inQueue
                      ? 'border-rose-500 ring-1 ring-rose-500/30'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Top Row */}
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${style.pill}`}
                      >
                        <PackIcon className="w-3 h-3" />
                        <span>{packObj.shortName}</span>
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400 shrink-0">
                        {item.priceLabel}
                      </span>
                    </div>

                    {/* Title + What it is */}
                    <div>
                      <h3 className="text-base font-extrabold text-zinc-900 dark:text-zinc-50 leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                        {item.whatItIs}
                      </p>
                    </div>

                    {/* Technical Readiness Warning (for Infra & Dev items) */}
                    {item.readinessWarning && (
                      <div
                        className={`rounded-xl border p-2.5 text-xs space-y-1 ${
                          WARNING_BADGE_STYLES[item.readinessWarning.status]
                        }`}
                      >
                        <div className="font-extrabold flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>{item.readinessWarning.label}</span>
                        </div>
                        <p className="opacity-90 leading-snug line-clamp-2">
                          <strong>Qué falta:</strong> {item.readinessWarning.missing}
                        </p>
                        <p className="opacity-90 leading-snug line-clamp-2">
                          <strong>Cómo continuar:</strong> {item.readinessWarning.howToContinue}
                        </p>
                      </div>
                    )}

                    {/* Live Hook Snippet */}
                    <div className="rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200/80 dark:border-amber-500/25 p-3 text-xs">
                      <div className="font-bold text-amber-800 dark:text-amber-300 mb-0.5 flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" />
                        <span>Gancho de apertura:</span>
                      </div>
                      <p className="text-zinc-800 dark:text-zinc-200 italic leading-relaxed line-clamp-3">
                        {item.liveHook}
                      </p>
                    </div>

                    {/* 3-Tier Mini Split */}
                    <div className="grid grid-cols-1 gap-1.5 text-xs">
                      <div className="rounded-lg bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900/50 px-2.5 py-2">
                        <span className="font-bold text-sky-800 dark:text-sky-400 inline-flex items-center gap-1">
                          <Tv className="w-3.5 h-3.5" /> Vía 1/2 (Escaparate → Skool):
                        </span>{' '}
                        <span className="text-zinc-700 dark:text-zinc-300 line-clamp-2">
                          {item.giveForFree}
                        </span>
                      </div>
                      <div className="rounded-lg bg-emerald-50/60 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-900/50 px-2.5 py-2">
                        <span className="font-bold text-emerald-800 dark:text-emerald-400 inline-flex items-center gap-1">
                          <DollarSign className="w-3.5 h-3.5" /> Vía 3 (Venta Directa):
                        </span>{' '}
                        <span className="text-zinc-700 dark:text-zinc-300 line-clamp-2">
                          {item.chargeFor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3.5 border-t border-zinc-200/80 dark:border-zinc-800 space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-zinc-500 dark:text-zinc-400 truncate">
                        {HORMOZI_MODEL_META[item.hormoziModel].short}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {item.demoUrl && (
                          <a
                            href={item.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
                          >
                            <span>Demo</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                        >
                          <Code2 className="w-3 h-3" />
                          <span>Repo</span>
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActivePlaybook(item)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Abrir Guión y Ángulos</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleQueue(item.id)}
                        className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          inQueue
                            ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300'
                            : 'border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-700'
                        }`}
                        title="Agregar a la escaleta de tu Live de hoy"
                      >
                        {inQueue ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>Live</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
          </>
        )}
      </main>
        </>
      )}

      {/* Footer */}
      <footer className="mt-12 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
          <div>
            <strong>{BRAND_CONFIG.title}</strong> · Uso interno de {BRAND_CONFIG.author} ({BRAND_CONFIG.whatsappDisplay})
          </div>
          <div>
            {PLAYBOOKS.length} playbooks + Plan Enero 2027 · Actualiza en <code className="text-zinc-800 dark:text-zinc-200">src/data/</code>
          </div>
        </div>
      </footer>

      {/* Playbook & Teleprompter Full-Screen View */}
      <PlaybookModal
        item={activePlaybook}
        pack={activePlaybook ? PACKS.find((p) => p.id === activePlaybook.pack) ?? null : null}
        inLiveQueue={activePlaybook ? liveQueueIds.includes(activePlaybook.id) : false}
        onToggleQueue={toggleQueue}
        onPrev={handlePrevPlaybook}
        onNext={handleNextPlaybook}
        onClose={() => setActivePlaybook(null)}
      />

      {/* Live Queue Drawer */}
      <LiveQueueDrawer
        open={drawerOpen}
        items={liveQueueItems}
        onClose={() => setDrawerOpen(false)}
        onOpenPlaybook={(item) => setActivePlaybook(item)}
        onRemove={(id) => setLiveQueueIds((prev) => prev.filter((x) => x !== id))}
        onClear={() => setLiveQueueIds([])}
      />

      {/* Master Local Folder Prompt Modal */}
      <MasterPromptModal open={promptModalOpen} onClose={() => setPromptModalOpen(false)} />
    </div>
  );
}
