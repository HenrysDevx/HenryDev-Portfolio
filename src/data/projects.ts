import type { Language } from '../locales';

export type ProjectCategory = 'frontend' | 'backend' | 'database' | 'mobile' | 'automation';
export type ProjectStatus = 'production' | 'development' | 'concept' | 'internal';

export interface Project {
  /** Identificador estável, usado como chave de lista. */
  id: string;
  name: string;
  /**
   * Imagem opcional em `public/images/projects/`, escrita como caminho absoluto.
   * O componente resolve com `asset()`, que prefixa a base do Vite — sem isso o
   * arquivo é procurado na raiz do domínio e dá 404 quando o site é servido
   * em subpasta.
   */
  image?: string;
  /** Rótulo curto exibido sobre o cover gerado. */
  cover: string;
  summary: Record<Language, string>;
  description: Record<Language, string>;
  features: Record<Language, string[]>;
  stack: string[];
  categories: ProjectCategory[];
  status: ProjectStatus;
  featured: boolean;
  /** Links reais apenas. `null` mantém o botão visível porém desabilitado. */
  repoUrl: string | null;
  demoUrl: string | null;
  /**
   * Página de downloads do projeto, quando existe build publicado.
   * Aponta para a lista de releases, não para um arquivo: assim o link
   * continua certo quando uma versão nova é publicada.
   */
  downloadUrl?: string | null;
  year?: string;
}

/**
 * Catálogo de projetos.
 * Para adicionar um novo projeto, basta inserir um objeto neste array.
 * Nenhum link é inventado: use `null` enquanto o repositório/demo não for público.
 */
export const projects: Project[] = [
  {
    id: 'controle-de-materiais',
    name: 'Controle de Materiais',
    cover: 'STOCK',
    summary: {
      pt: 'Sistema corporativo de gerenciamento de estoque e movimentações.',
      en: 'Corporate system for inventory management and stock movements.',
    },
    description: {
      pt: 'Sistema corporativo para gestão completa de materiais: do pedido inicial à confirmação de recebimento, passando por aprovação, reserva, separação e entrega. Cada etapa registra responsável e data, garantindo rastreabilidade das movimentações e consistência do saldo em estoque.',
      en: 'Corporate system for end-to-end material management: from the initial request to delivery confirmation, going through approval, reservation, picking and delivery. Every step records who did it and when, ensuring traceability of movements and consistency of stock balances.',
    },
    features: {
      pt: [
        'Controle de estoque com saldo por material',
        'Requisições internas de materiais',
        'Fluxo de aprovações',
        'Reservas vinculadas a requisições',
        'Separação de itens para entrega',
        'Registro de entregas',
        'Confirmação de recebimento',
        'Devoluções ao estoque',
        'Regras de negócio aplicadas a cada transição',
        'Rastreabilidade completa das movimentações',
      ],
      en: [
        'Inventory control with balance per material',
        'Internal material requests',
        'Approval workflow',
        'Reservations linked to requests',
        'Item picking for delivery',
        'Delivery records',
        'Receipt confirmation',
        'Returns to stock',
        'Business rules applied to each transition',
        'Full traceability of movements',
      ],
    },
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Prisma'],
    categories: ['frontend', 'backend', 'database'],
    status: 'internal',
    featured: true,
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'ecoaventura',
    name: 'EcoAventura',
    cover: 'ECO',
    summary: {
      pt: 'Plataforma de educação ambiental com gamificação e integração de IA.',
      en: 'Environmental education platform with gamification and AI integration.',
    },
    description: {
      pt: 'Plataforma de educação ambiental construída para engajar usuários por meio de questionários, conquistas e progresso acompanhado ao longo do tempo. A organização regional permite agrupar participantes por localidade, e a integração com a Gemini API apoia a geração e o enriquecimento de conteúdo educativo.',
      en: 'Environmental education platform built to engage users through quizzes, achievements and progress tracked over time. Regional organization groups participants by location, and the Gemini API integration supports generating and enriching educational content.',
    },
    features: {
      pt: [
        'Autenticação de usuários',
        'Perfis individuais',
        'Questionários temáticos',
        'Gamificação por pontuação',
        'Histórico de participação',
        'Conquistas desbloqueáveis',
        'Organização por região',
        'Integração com IA (Gemini API)',
      ],
      en: [
        'User authentication',
        'Individual profiles',
        'Themed quizzes',
        'Score-based gamification',
        'Participation history',
        'Unlockable achievements',
        'Regional organization',
        'AI integration (Gemini API)',
      ],
    },
    stack: ['FlutterFlow', 'Supabase', 'Firebase', 'Gemini API'],
    categories: ['mobile', 'backend', 'database'],
    status: 'development',
    featured: true,
    repoUrl: 'https://github.com/HenrysDevx/EcoAventura',
    demoUrl: null,
  },
  {
    id: 'conserva-predial',
    name: 'Conserva Predial',
    cover: 'MANUT',
    summary: {
      pt: 'Sistema de abertura e acompanhamento de chamados de manutenção predial.',
      en: 'System for opening and tracking building maintenance work orders.',
    },
    description: {
      pt: 'Sistema de manutenção predial com perfis de acesso, fluxo de atendimento auditado e relatórios de desempenho. Cada chamado percorre um ciclo rastreável — abertura, triagem, execução e avaliação — com registro de quem agiu e quando. Trabalho de conclusão de curso, construído a partir de um Termo de Abertura de Projeto; está no ar com dados de demonstração fictícios, não em uso por nenhuma instituição.',
      en: 'Building maintenance system with access profiles, an audited service workflow and performance reports. Every work order follows a traceable cycle — opening, triage, execution and evaluation — recording who acted and when. A final course project built from a formal project charter; it is online with fictitious demonstration data, not in use by any institution.',
    },
    features: {
      pt: [
        'Abertura e acompanhamento de chamados',
        'Perfis de acesso por papel',
        'Fluxo de atendimento auditado',
        'Agendamento de manutenções preventivas',
        'Relatórios de desempenho',
        'Autenticação com JWT',
        'Geração de documentos em PDF',
        'Avaliação do atendimento',
      ],
      en: [
        'Work order creation and tracking',
        'Role-based access profiles',
        'Audited service workflow',
        'Preventive maintenance scheduling',
        'Performance reports',
        'JWT authentication',
        'PDF document generation',
        'Service evaluation',
      ],
    },
    stack: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'JWT', 'Supabase'],
    categories: ['frontend', 'backend', 'database'],
    status: 'production',
    featured: true,
    repoUrl: 'https://github.com/HenrysDevx/Conserva-Predial',
    demoUrl: 'https://conserva-predial.vercel.app',
  },
  {
    id: 'vale-das-tumbas-2d',
    name: 'Vale das Tumbas 2D',
    image: '/images/projects/vale-das-tumbas.jpg',
    cover: 'GAME',
    summary: {
      pt: 'Jogo em pixel art para aprender lógica de programação.',
      en: 'Pixel-art game for learning programming logic.',
    },
    description: {
      pt: 'Aventura em pixel art vista de cima, no estilo dos RPGs de 16 bits, feita para quem está começando em lógica de programação. O jogador cruza o vale e entra em quatro tumbas, e cada relíquia só desperta quando ele monta, executa e corrige programas que fazem o mecanismo da sala funcionar. Roda em arquivo único, sem bibliotecas externas e sem internet: todo o jogo — sprites, sons e lógica — é gerado em JavaScript puro sobre Canvas.',
      en: 'A top-down pixel-art adventure in the style of 16-bit RPGs, built for people starting out in programming logic. The player crosses the valley and enters four tombs, and each relic only awakens once they assemble, run and debug the programs that drive the room\u2019s mechanism. It runs as a single file, with no external libraries and no internet: the whole game — sprites, sound and logic — is generated in plain JavaScript on Canvas.',
    },
    features: {
      pt: [
        'Quatro tumbas com conceitos de programação',
        'Editor de comandos dentro do jogo',
        'Execução passo a passo com correção de erros',
        'Guia de programação integrado',
        'Controles por teclado, toque e controle',
        'Build em arquivo único, sem dependências',
        'Salvamento automático no navegador',
        'Testes automatizados com Playwright',
      ],
      en: [
        'Four tombs covering programming concepts',
        'In-game command editor',
        'Step-by-step execution with error correction',
        'Built-in programming guide',
        'Keyboard, touch and gamepad controls',
        'Single-file build with no dependencies',
        'Automatic saving in the browser',
        'Automated tests with Playwright',
      ],
    },
    stack: ['JavaScript', 'Canvas API', 'HTML5', 'Playwright'],
    categories: ['frontend', 'automation'],
    status: 'production',
    featured: true,
    repoUrl: 'https://github.com/HenrysDevx/Vale-das-Tumbas',
    demoUrl: 'https://vale-das-tumbas-2d.vercel.app/',
  },
  {
    id: 'portal-dpl',
    name: 'Portal Institucional DPL',
    image: '/images/projects/dpl-portal.jpg',
    cover: 'DPL',
    summary: {
      pt: 'Reconstrução do portal institucional da DPL Construções.',
      en: 'Rebuild of the DPL Construções corporate website.',
    },
    description: {
      pt: 'Portal institucional da DPL Construções, construído em Next.js com a unidade de Teresina no centro da narrativa. São 14 rotas pré-renderizadas — serviços com páginas próprias por especialidade, estrutura operacional, segurança, sustentabilidade, carreiras, ouvidoria e política de privacidade — além de formulário de contato com Server Actions. O projeto é documentado: cada informação publicada tem fonte registrada, cada imagem tem origem e licença inventariadas, e o relatório de testes cobre tipagem, lint, build, acessibilidade e desempenho.',
      en: 'Corporate website for DPL Construções, built in Next.js with the Teresina base at the centre of the narrative. Fourteen pre-rendered routes — services with a page per speciality, operational structure, safety, sustainability, careers, ombudsman and privacy policy — plus a contact form using Server Actions. The project is documented throughout: every published fact records its source, every image its origin and licence, and the test report covers typing, linting, build, accessibility and performance.',
    },
    features: {
      pt: [
        '14 rotas pré-renderizadas estaticamente',
        'Páginas por especialidade com rota dinâmica',
        'Formulário de contato com Server Actions',
        'Acessibilidade corrigida para o nível AA',
        'Rastreio de fonte para cada dado publicado',
        'Inventário de licença das imagens',
        'Relatório de testes de build, acessibilidade e desempenho',
        'Sitemap e robots.txt gerados pela aplicação',
      ],
      en: [
        'Fourteen statically pre-rendered routes',
        'Per-speciality pages on a dynamic route',
        'Contact form using Server Actions',
        'Accessibility corrected to AA level',
        'Source tracking for every published fact',
        'Image licence inventory',
        'Build, accessibility and performance test report',
        'Sitemap and robots.txt generated by the application',
      ],
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    categories: ['frontend', 'backend'],
    status: 'development',
    featured: true,
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'cronicas-do-piaui',
    name: 'Piauí: Crônicas do Tempo',
    image: '/images/projects/cronicas-do-piaui.jpg',
    cover: 'PIAUI',
    summary: {
      pt: 'Jogo educativo de plataforma sobre a história e a geografia do Piauí.',
      en: 'Educational platform game about the history and geography of Piauí.',
    },
    description: {
      pt: 'Jogo de plataforma em pixel art que leva o jogador por cinco cidades do Piauí — Teresina, Oeiras, Parnaíba, Campo Maior e São Raimundo Nonato — cada uma com sua fase, seu cenário e seu conteúdo histórico. Entre as fases há minigames de escavação, navegação e point-and-click, além de um quiz que sorteia perguntas e valida respostas. O repositório tem um validador de integridade próprio que roda na CI: ele confere que todo recurso declarado existe em disco, que nenhuma referência aponta para o vazio e que nenhum caminho de máquina pessoal vazou para o projeto.',
      en: 'A pixel-art platform game that takes the player through five cities of Piauí — Teresina, Oeiras, Parnaíba, Campo Maior and São Raimundo Nonato — each with its own level, scenery and historical content. Between levels there are excavation, navigation and point-and-click minigames, plus a quiz that draws questions and validates answers. The repository carries its own integrity validator that runs in CI: it checks that every declared resource exists on disk, that no reference points at nothing, and that no personal machine path leaked into the project.',
    },
    features: {
      pt: [
        'Cinco fases de plataforma, uma por cidade',
        'Mapa de seleção com progressão',
        'Minigame de escavação arqueológica',
        'Minigame de navegação',
        'Minigame point-and-click',
        'Quiz com sorteio e validação de respostas',
        'Validador de integridade do projeto na CI',
        'Ferramentas de normalização de assets',
      ],
      en: [
        'Five platform levels, one per city',
        'Selection map with progression',
        'Archaeological excavation minigame',
        'Navigation minigame',
        'Point-and-click minigame',
        'Quiz with question drawing and answer validation',
        'Project integrity validator in CI',
        'Asset normalization tooling',
      ],
    },
    stack: ['GDevelop 5', 'JavaScript', 'Python', 'GitHub Actions'],
    categories: ['frontend', 'automation'],
    status: 'development',
    featured: true,
    repoUrl: 'https://github.com/HenrysDevx/Projeto-GameDev',
    demoUrl: 'https://henrysdevx.github.io/Projeto-GameDev/',
    downloadUrl: 'https://github.com/HenrysDevx/Projeto-GameDev/releases',
  },
  {
    id: 'sistemas-corporativos-dpl',
    name: 'Sistemas Corporativos',
    cover: 'DPL',
    summary: {
      pt: 'Desenvolvimento de sistemas no contexto profissional da DPL Construções.',
      en: 'Systems development within the professional context of DPL Construções.',
    },
    description: {
      pt: 'Conjunto de soluções internas desenvolvidas na DPL Construções, voltadas à organização de informações operacionais e ao apoio à tomada de decisão. O trabalho envolve levantamento de necessidades junto às áreas, modelagem de dados, implementação de regras de negócio e construção de interfaces para uso interno.',
      en: 'A set of internal solutions developed at DPL Construções, focused on organizing operational information and supporting decision-making. The work involves gathering requirements with the business areas, data modeling, implementing business rules and building interfaces for internal use.',
    },
    features: {
      pt: [
        'Levantamento de requisitos com as áreas',
        'Modelagem de dados relacional',
        'Implementação de regras de negócio',
        'Interfaces internas para operação',
        'Integração com banco de dados',
        'Organização e padronização de informações',
      ],
      en: [
        'Requirements gathering with business areas',
        'Relational data modeling',
        'Business rule implementation',
        'Internal operational interfaces',
        'Database integration',
        'Information organization and standardization',
      ],
    },
    stack: ['React', 'TypeScript', 'SQL', 'PostgreSQL'],
    categories: ['frontend', 'database', 'automation'],
    status: 'internal',
    featured: true,
    repoUrl: null,
    demoUrl: null,
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
