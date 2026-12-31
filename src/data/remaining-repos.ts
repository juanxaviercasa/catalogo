export type RemainingCategory = 'marca-personal' | 'eliminar';

export type TriageDecision = 'pendiente' | 'continuar' | 'interno' | 'eliminar';

export interface RemainingRepo {
  id: string;
  name: string;
  category: RemainingCategory;
  categoryLabel: string;
  private: boolean;
  archived: boolean;
  language: string;
  sizeKb: number;
  summary: string;
  recommendation: string;
  suggestedAction: 'continuar' | 'interno' | 'eliminar';
  demoUrl?: string;
  repoUrl: string;
  dangerZoneUrl: string;
}

export const REMAINING_REPOS: RemainingRepo[] = [
  // ======================== MARCA PERSONAL ACTIVA (2) ========================
  {
    id: 'portafolio_juancabello',
    name: 'portafolio_juancabello',
    category: 'marca-personal',
    categoryLabel: 'Marca Personal Activa',
    private: true,
    archived: false,
    language: 'TypeScript',
    sizeKb: 8255,
    summary: 'Tu portafolio profesional Two-Speed UX (WebGL + Three.js + modo rendimiento) publicado en juan.cabellosalirrosas.com.',
    recommendation: 'CONSERVAR: Es tu carta de autoridad principal para mostrar a clientes corporativos y reclutadores.',
    suggestedAction: 'interno',
    demoUrl: 'https://juan.cabellosalirrosas.com/',
    repoUrl: 'https://github.com/juanxaviercasa/portafolio_juancabello',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/portafolio_juancabello/settings#danger-zone',
  },
  {
    id: 'juanxaviercasa',
    name: 'juanxaviercasa (Perfil GitHub)',
    category: 'marca-personal',
    categoryLabel: 'Marca Personal Activa',
    private: true,
    archived: false,
    language: 'Markdown',
    sizeKb: 7182,
    summary: 'README especial de presentación de tu cuenta de GitHub con banner Fénix y estadísticas automáticas.',
    recommendation: 'CONSERVAR Y PONER PÚBLICO: Actualmente está privado; en GitHub solo se muestra en tu perfil si es público.',
    suggestedAction: 'continuar',
    repoUrl: 'https://github.com/juanxaviercasa/juanxaviercasa',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/juanxaviercasa/settings#danger-zone',
  },

  // ======================== CANDIDATOS A ELIMINAR / DEPURAR (7) ========================
  {
    id: 'portafolio_xaviercabello',
    name: 'portafolio_xaviercabello',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: false,
    archived: false,
    language: 'TypeScript',
    sizeKb: 69461,
    summary: 'Versión anterior del portafolio en Next.js 14 (reemplazada por portafolio_juancabello). Sigue público y sin flag Archived.',
    recommendation: 'ELIMINAR O ARCHIVAR: Genera ruido en tu perfil público al duplicar tu portafolio principal.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/portafolio_xaviercabello',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/portafolio_xaviercabello/settings#danger-zone',
  },
  {
    id: 'xavier-cabello-portfolio',
    name: 'xavier-cabello-portfolio',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: true,
    archived: true,
    language: 'TypeScript',
    sizeKb: 871,
    summary: 'Primera versión del portafolio en Next.js (agosto 2026). Ya está archivado.',
    recommendation: 'ELIMINAR: Reemplazado totalmente por portafolio_juancabello.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/xavier-cabello-portfolio',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/xavier-cabello-portfolio/settings#danger-zone',
  },
  {
    id: 'tesis-os',
    name: 'tesis-os',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: true,
    archived: true,
    language: 'Vacío',
    sizeKb: 0,
    summary: 'Repositorio completamente vacío (0 KB, 0 archivos, 0 commits).',
    recommendation: 'ELIMINAR INMEDIATAMENTE: No contiene ningún archivo.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/tesis-os',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/tesis-os/settings#danger-zone',
  },
  {
    id: 'yoga-flow-manager',
    name: 'yoga-flow-manager',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: true,
    archived: true,
    language: 'Solo README',
    sizeKb: 1,
    summary: 'Solo tiene un README teórico de 1 KB sin código fuente. Ya está archivado y respaldado.',
    recommendation: 'ELIMINAR: No tiene implementación y está fuera de tus nichos clave.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/yoga-flow-manager',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/yoga-flow-manager/settings#danger-zone',
  },
  {
    id: 'sistema-web',
    name: 'sistema-web',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: true,
    archived: true,
    language: 'Solo README',
    sizeKb: 1,
    summary: 'Solo contiene un README genérico de plantilla sin código fuente. Ya está archivado.',
    recommendation: 'ELIMINAR: Stub vacío sin código.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/sistema-web',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/sistema-web/settings#danger-zone',
  },
  {
    id: 'pdf-mmd',
    name: 'pdf-mmd',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: true,
    archived: true,
    language: 'Solo README',
    sizeKb: 1,
    summary: 'Especificación teórica de conversor PDF a Mermaid sin código (reemplazada por LibroMD Workbench).',
    recommendation: 'ELIMINAR: Ya tienes LibroMD Workbench funcionando en producción.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/pdf-mmd',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/pdf-mmd/settings#danger-zone',
  },
  {
    id: 'cursos-valiosos',
    name: 'cursos-valiosos',
    category: 'eliminar',
    categoryLabel: 'Candidato a Eliminar',
    private: true,
    archived: true,
    language: 'Solo README',
    sizeKb: 1,
    summary: 'Solo un README con curaduría inicial de cursos sin código fuente. Ya está archivado.',
    recommendation: 'ELIMINAR: No aporta valor como repositorio independiente.',
    suggestedAction: 'eliminar',
    repoUrl: 'https://github.com/juanxaviercasa/cursos-valiosos',
    dangerZoneUrl: 'https://github.com/juanxaviercasa/cursos-valiosos/settings#danger-zone',
  },
];
