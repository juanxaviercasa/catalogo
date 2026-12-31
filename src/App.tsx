import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Atom,
  Brain,
  Briefcase,
  Check,
  ExternalLink,
  Flame,
  GraduationCap,
  Layers,
  Moon,
  Plus,
  Presentation,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Tag,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  PACKS,
  PRODUCTS,
  formatPen,
  type PackId,
  type PackInfo,
  type ProductItem,
  type Readiness,
} from './data/catalog';
import { ReserveModal } from './components/ReserveModal';
import { SelectionDrawer } from './components/SelectionDrawer';

const PACK_ICONS: Record<PackId, typeof GraduationCap> = {
  preuni: GraduationCap,
  docentes: Presentation,
  stem: Atom,
  pymes: Briefcase,
  bienestar: Brain,
};

const ACCENT_STYLES: Record<
  PackInfo['accent'],
  {
    pill: string;
    border: string;
    glow: string;
    iconBg: string;
    activeTab: string;
  }
> = {
  amber: {
    pill: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    border: 'border-amber-500/40',
    glow: 'from-amber-500/15 via-transparent to-transparent',
    iconBg: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    activeTab: 'bg-amber-500 text-zinc-950 border-amber-500',
  },
  violet: {
    pill: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
    border: 'border-violet-500/40',
    glow: 'from-violet-500/15 via-transparent to-transparent',
    iconBg: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    activeTab: 'bg-violet-600 text-white border-violet-600',
  },
  cyan: {
    pill: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    border: 'border-cyan-500/40',
    glow: 'from-cyan-500/15 via-transparent to-transparent',
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    activeTab: 'bg-cyan-600 text-white border-cyan-600',
  },
  emerald: {
    pill: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    border: 'border-emerald-500/40',
    glow: 'from-emerald-500/15 via-transparent to-transparent',
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    activeTab: 'bg-emerald-600 text-white border-emerald-600',
  },
  rose: {
    pill: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
    border: 'border-rose-500/40',
    glow: 'from-rose-500/15 via-transparent to-transparent',
    iconBg: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    activeTab: 'bg-rose-600 text-white border-rose-600',
  },
};

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'alpha';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activePack, setActivePack] = useState<PackId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [readiness, setReadiness] = useState<'all' | Readiness>('all');
  const [onlyWithDemo, setOnlyWithDemo] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>('featured');

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState<ProductItem | null>(null);
  const [modalPack, setModalPack] = useState<PackInfo | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const liveDemoCount = useMemo(() => PRODUCTS.filter((p) => Boolean(p.demoUrl)).length, []);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      if (activePack !== 'all' && item.pack !== activePack) return false;
      if (readiness !== 'all' && item.readiness !== readiness) return false;
      if (onlyWithDemo && !item.demoUrl) return false;
      if (q) {
        const packObj = PACKS.find((p) => p.id === item.pack);
        const hay = `${item.name} ${item.tagline} ${item.pain} ${item.tags.join(' ')} ${
          packObj?.title ?? ''
        } ${packObj?.buyerFilter ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.pricePen - b.pricePen;
      if (sortBy === 'price-desc') return b.pricePen - a.pricePen;
      if (sortBy === 'alpha') return a.name.localeCompare(b.name, 'es');
      const featDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featDiff !== 0) return featDiff;
      return Number(Boolean(b.demoUrl)) - Number(Boolean(a.demoUrl));
    });
  }, [activePack, search, readiness, onlyWithDemo, sortBy]);

  const activePackInfo = useMemo(
    () => (activePack === 'all' ? null : PACKS.find((p) => p.id === activePack) ?? null),
    [activePack],
  );

  const selectedItems = useMemo(
    () => PRODUCTS.filter((p) => selectedIds.includes(p.id)),
    [selectedIds],
  );

  function toggleSelection(id: string) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  function jumpToPack(id: PackId) {
    setActivePack(id);
    const el = document.getElementById('catalogo');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetFilters() {
    setActivePack('all');
    setSearch('');
    setReadiness('all');
    setOnlyWithDemo(false);
    setSortBy('featured');
  }

  const hasActiveFilters =
    activePack !== 'all' || search.trim() !== '' || readiness !== 'all' || onlyWithDemo;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/85 dark:bg-zinc-950/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-zinc-950 shadow-sm shrink-0">
              <Flame className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold tracking-tight truncate">
                {BRAND_CONFIG.brandName}
              </div>
              <div className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                {BRAND_CONFIG.subBrand}
              </div>
            </div>
          </a>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={BRAND_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
            >
              <span>Portafolio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={() => setDarkMode((v) => !v)}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label="Cambiar tema claro/oscuro"
              title={darkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cotización</span>
              {selectedIds.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-amber-500 dark:bg-zinc-950 text-zinc-950 dark:text-amber-400 font-mono text-[11px]">
                  {selectedIds.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.14),_transparent_55%)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.18),_transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-10">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Catálogo Oficial · 64 Aplicaciones Clasificadas por Problema Real</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
              Soluciones digitales listas para{' '}
              <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400 bg-clip-text text-transparent">
                ingresar, enseñar y escalar
              </span>
            </h1>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
              Explora nuestras <strong>5 líneas comerciales</strong> con demos en vivo y precios referenciales en soles (S/). Selecciona cualquier solución individual o arma tu propio paquete a medida.
            </p>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-4">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono">{PRODUCTS.length}</div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Apps y sistemas vendibles</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-4">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                {liveDemoCount}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Con demo interactiva en vivo</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-4">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-amber-600 dark:text-amber-400">
                {PACKS.length}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Líneas agrupadas por dolor</div>
            </div>
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 p-4">
              <div className="text-2xl sm:text-3xl font-extrabold font-mono text-violet-600 dark:text-violet-400">
                15%
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Ahorro al combinar 3+ apps</div>
            </div>
          </div>

          {/* 2 Flagship Pillars Highlight */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={() => jumpToPack('preuni')}
              className="group text-left rounded-2xl border border-amber-500/35 bg-gradient-to-br from-amber-500/10 via-white to-white dark:from-amber-500/12 dark:via-zinc-900 dark:to-zinc-900 p-6 hover:border-amber-500 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>Pilar 1 · Filtro ≥ 18 años</span>
                </span>
                <ArrowRight className="w-4 h-4 text-amber-500 group-hover:translate-x-1 transition-transform" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold mt-3">
                Academia Online Preuniversitaria y Escuelas Matrices
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                Dirigida exclusivamente a <strong>postulantes ≥ 18 años que ya postularon alguna vez</strong> (UNMSM, UNI y Escuelas Matrices FFAA/PNP). Simulacros reales, cursos modulares y laboratorios 3D.
              </p>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-amber-700 dark:text-amber-300">
                <span>16 plataformas y cursos disponibles</span>
                <span className="font-mono">Desde S/ 29 · Pack S/ 189</span>
              </div>
            </button>

            <button
              onClick={() => jumpToPack('docentes')}
              className="group text-left rounded-2xl border border-violet-500/35 bg-gradient-to-br from-violet-500/10 via-white to-white dark:from-violet-500/12 dark:via-zinc-900 dark:to-zinc-900 p-6 hover:border-violet-500 transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-700 dark:text-violet-300">
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Pilar 2 · Negocios Educativos</span>
                </span>
                <ArrowRight className="w-4 h-4 text-violet-500 group-hover:translate-x-1 transition-transform" />
              </div>
              <h2 className="text-lg sm:text-xl font-bold mt-3">
                Herramientas Digitales para Docentes Emprendedores
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">
                Webs, blogs LMS, pizarra para TikTok/Kick Live, generador de videos Manim, auditor local anti-IA, grabador ilimitado estilo Loom y embudos para vender tus talleres sin comisiones.
              </p>
              <div className="mt-4 flex items-center justify-between text-xs font-semibold text-violet-700 dark:text-violet-300">
                <span>17 herramientas y sistemas listos</span>
                <span className="font-mono">Desde S/ 39 · Kit S/ 490</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Main Catalog Workspace */}
      <main id="catalogo" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        {/* Category Tabs */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
              <Layers className="w-5 h-5 text-amber-500" />
              <span>Explorar por Línea de Problema</span>
            </h2>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Precios referenciales en Soles (PEN)
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto md:flex-wrap pb-2 no-scrollbar">
            <button
              onClick={() => setActivePack('all')}
              className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                activePack === 'all'
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 border-zinc-900 dark:border-zinc-100'
                  : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'
              }`}
            >
              Todas las Líneas ({PRODUCTS.length})
            </button>

            {PACKS.map((p) => {
              const Icon = PACK_ICONS[p.id];
              const count = PRODUCTS.filter((x) => x.pack === p.id).length;
              const isActive = activePack === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePack(p.id)}
                  className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    isActive
                      ? ACCENT_STYLES[p.accent].activeTab
                      : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{p.shortName}</span>
                  <span className="opacity-75 font-mono">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Pack Strategy & Bundle Offer Card */}
        {activePackInfo && (
          <section
            className={`rounded-2xl border ${ACCENT_STYLES[activePackInfo.accent].border} bg-gradient-to-br ${
              ACCENT_STYLES[activePackInfo.accent].glow
            } bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-5`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full border ${
                    ACCENT_STYLES[activePackInfo.accent].pill
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>{activePackInfo.badge}</span>
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold">{activePackInfo.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300">{activePackInfo.subtitle}</p>
              </div>

              <div className="shrink-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 sm:min-w-[270px] space-y-2">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  {activePackInfo.bundleName}
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                    {formatPen(activePackInfo.bundlePricePen)}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {activePackInfo.bundleUnit}
                  </span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {activePackInfo.bundleSavingsNote}
                </p>
                <button
                  onClick={() => {
                    setModalProduct(null);
                    setModalPack(activePackInfo);
                  }}
                  className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Reservar Pack Completo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 p-3.5">
                <div className="font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                  Perfil y Filtro del Cliente
                </div>
                <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {activePackInfo.buyerFilter}
                </p>
              </div>
              <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 p-3.5">
                <div className="font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
                  Dolor Principal que Resuelve
                </div>
                <p className="text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {activePackInfo.pain}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Search & Filter Bar */}
        <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3">
          <div className="flex flex-col lg:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar por nombre, dolor o público (ej. pizarra, san marcos, loom, pyme, funciones, kdp)..."
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setOnlyWithDemo((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  onlyWithDemo
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/40'
                    : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Solo con Demo en Vivo</span>
              </button>

              <select
                value={readiness}
                onChange={(e) => setReadiness(e.target.value as 'all' | Readiness)}
                className="px-3 py-2.5 rounded-xl text-xs font-semibold border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-200"
              >
                <option value="all">Entrega: Todas</option>
                <option value="inmediata">Entrega inmediata</option>
                <option value="implementacion">Implementación / Bundle</option>
              </select>

              <div className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
                <SlidersHorizontal className="w-3.5 h-3.5 text-zinc-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortKey)}
                  className="text-xs font-semibold bg-transparent text-zinc-700 dark:text-zinc-200 focus:outline-none"
                >
                  <option value="featured" className="dark:bg-zinc-900">Orden: Destacados</option>
                  <option value="price-asc" className="dark:bg-zinc-900">Precio: Menor a Mayor</option>
                  <option value="price-desc" className="dark:bg-zinc-900">Precio: Mayor a Menor</option>
                  <option value="alpha" className="dark:bg-zinc-900">Alfabético (A–Z)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>
              Mostrando <strong className="text-zinc-900 dark:text-zinc-100">{filteredProducts.length}</strong> de{' '}
              {PRODUCTS.length} soluciones comerciales
            </span>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-amber-600 dark:text-amber-400 font-semibold hover:underline cursor-pointer"
              >
                Limpiar filtros
              </button>
            )}
          </div>
        </section>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-12 text-center space-y-3">
            <p className="text-base font-semibold">No encontramos soluciones con esos filtros.</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Prueba buscando otra palabra clave o limpia los filtros para ver todo el catálogo.
            </p>
            <button
              onClick={resetFilters}
              className="px-4 py-2 rounded-xl bg-amber-500 text-zinc-950 text-xs font-bold cursor-pointer"
            >
              Ver las {PRODUCTS.length} soluciones
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
            {filteredProducts.map((item) => {
              const packObj = PACKS.find((p) => p.id === item.pack)!;
              const style = ACCENT_STYLES[packObj.accent];
              const PackIcon = PACK_ICONS[item.pack];
              const isSelected = selectedIds.includes(item.id);

              return (
                <article
                  key={item.id}
                  className={`group rounded-2xl border transition-all flex flex-col justify-between bg-white dark:bg-zinc-900/90 p-5 ${
                    isSelected
                      ? 'border-amber-500 ring-1 ring-amber-500/40'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <div className="space-y-3.5">
                    {/* Top badges */}
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full border ${style.pill}`}
                      >
                        <PackIcon className="w-3 h-3" />
                        <span>{packObj.shortName}</span>
                      </span>

                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          item.readiness === 'inmediata'
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300'
                        }`}
                      >
                        {item.readiness === 'inmediata' ? 'Listo' : 'A medida'}
                      </span>
                    </div>

                    {/* Title & Tagline */}
                    <div>
                      <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">
                        {item.tagline}
                      </p>
                    </div>

                    {/* Pain box */}
                    <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/80 border border-zinc-200/80 dark:border-zinc-800/80 p-3 text-xs leading-relaxed">
                      <span className="font-bold text-zinc-800 dark:text-zinc-200">Dolor que resuelve: </span>
                      <span className="text-zinc-600 dark:text-zinc-300">{item.pain}</span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/90 text-zinc-600 dark:text-zinc-300 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing & CTAs */}
                  <div className="mt-5 pt-4 border-t border-zinc-200/80 dark:border-zinc-800 space-y-3">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{item.delivery}</div>
                        <div className="text-lg font-extrabold font-mono text-zinc-900 dark:text-zinc-50">
                          {item.priceLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSelection(item.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300'
                            : 'border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                        }`}
                      >
                        {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        <span>{isSelected ? 'En cotización' : 'Cotizar'}</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {item.demoUrl && (
                        <a
                          href={item.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/70 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-800 dark:text-zinc-100 transition-colors"
                        >
                          <span>Demo en Vivo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setModalPack(null);
                          setModalProduct(item);
                        }}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>Comprar / Reservar</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 font-bold text-sm">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>
                {BRAND_CONFIG.author} · {BRAND_CONFIG.brandName}
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-lg">
              Precios mostrados en soles peruanos (PEN) como referencia comercial. Todas las plataformas pueden licenciarse o personalizarse con tu propio dominio y marca.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-zinc-600 dark:text-zinc-400">
            <a
              href={`https://wa.me/${BRAND_CONFIG.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 dark:text-emerald-400 hover:underline transition-colors"
            >
              WhatsApp {BRAND_CONFIG.whatsappDisplay}
            </a>
            <a href={`mailto:${BRAND_CONFIG.email}`} className="hover:text-amber-500 transition-colors">
              {BRAND_CONFIG.email}
            </a>
            <a
              href={BRAND_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-500 transition-colors"
            >
              Portafolio
            </a>
            <a
              href={BRAND_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-500 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={BRAND_CONFIG.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-500 transition-colors"
            >
              TikTok @sistemazenit
            </a>
          </div>
        </div>
      </footer>

      {/* Modals & Drawer */}
      <ReserveModal
        product={modalProduct}
        pack={modalPack}
        onClose={() => {
          setModalProduct(null);
          setModalPack(null);
        }}
      />

      <SelectionDrawer
        open={drawerOpen}
        items={selectedItems}
        onClose={() => setDrawerOpen(false)}
        onRemove={(id) => setSelectedIds((prev) => prev.filter((x) => x !== id))}
        onClear={() => setSelectedIds([])}
      />
    </div>
  );
}
