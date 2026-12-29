import {
  BookOpen,
  Calculator,
  CheckSquare,
  ClipboardList,
  FileCheck,
  FileText,
  Lightbulb,
  Plug,
  Table,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';

interface GalleryPreview {
  id: string;
  tag: string;
  title: string;
  lines: [string, string][];
  footer: string;
  accent?: 'blue' | 'navy' | 'emerald';
  icon: typeof Calculator;
}

const ROW_1: GalleryPreview[] = [
  {
    id: 'calc-inteligente',
    tag: 'Calculadora',
    title: 'Calculadora de Orçamento',
    lines: [
      ['Materiais', 'R$ 340,00'],
      ['Mão de obra', 'R$ 480,00'],
      ['Despesas', 'R$ 80,00'],
      ['Margem (25%)', '+R$ 225,00'],
    ],
    footer: 'Total: R$ 1.125,00',
    accent: 'blue',
    icon: Calculator,
  },
  {
    id: 'calc-mao-de-obra',
    tag: 'Cálculo',
    title: 'Cálculo de Mão de Obra',
    lines: [
      ['Horas estimadas', '6 h'],
      ['Valor da hora', 'R$ 80,00'],
      ['Complexidade', 'Residencial'],
      ['Subtotal', 'R$ 480,00'],
    ],
    footer: 'Editável por região',
    accent: 'navy',
    icon: Wrench,
  },
  {
    id: 'calc-materiais',
    tag: 'Cálculo',
    title: 'Cálculo de Materiais',
    lines: [
      ['Cabo 2,5mm (100m)', 'R$ 185,00'],
      ['Disjuntores DIN', 'R$ 92,00'],
      ['Tomadas / caixas', 'R$ 63,00'],
      ['Itens extras', 'R$ 40,00'],
    ],
    footer: 'Evita esquecimentos',
    accent: 'blue',
    icon: ClipboardList,
  },
  {
    id: 'calc-margem',
    tag: 'Financeiro',
    title: 'Margem de Lucro',
    lines: [
      ['Custo total', 'R$ 900,00'],
      ['Margem definida', '25%'],
      ['Valor da margem', 'R$ 225,00'],
      ['Limite desconto', 'Simulado'],
    ],
    footer: 'Clareza antes de negociar',
    accent: 'emerald',
    icon: TrendingUp,
  },
  {
    id: 'orcamento-residencial',
    tag: 'Exemplo ilustrativo',
    title: 'Orçamento Residencial',
    lines: [
      ['Cliente', '[Editável]'],
      ['Escopo', 'Instalação'],
      ['Materiais + MO', 'Detalhados'],
      ['Pagamento', 'Configurável'],
    ],
    footer: 'Modelo pronto em PDF',
    accent: 'navy',
    icon: FileText,
  },
];

const ROW_2: GalleryPreview[] = [
  {
    id: 'proposta-comercial',
    tag: 'Exemplo ilustrativo',
    title: 'Proposta Comercial',
    lines: [
      ['Cabeçalho', 'Seus dados'],
      ['Serviços inclusos', 'Lista clara'],
      ['Validade', '7 / 15 dias'],
      ['Apresentação', 'Profissional'],
    ],
    footer: 'Envio pelo WhatsApp',
    accent: 'blue',
    icon: FileCheck,
  },
  {
    id: 'orcamento-reforma',
    tag: 'Exemplo ilustrativo',
    title: 'Orçamento Reforma Elétrica',
    lines: [
      ['Quadro elétrico', 'Incluso'],
      ['Troca fiação', 'Por circuito'],
      ['Pontos novos', 'Discriminados'],
      ['Etapas', 'Organizadas'],
    ],
    footer: 'Total transparente',
    accent: 'navy',
    icon: Zap,
  },
  {
    id: 'orcamento-tomadas',
    tag: 'Exemplo ilustrativo',
    title: 'Orçamento de Tomadas',
    lines: [
      ['Tomada simples', 'Qtd. × Valor'],
      ['Tomada dupla', 'Qtd. × Valor'],
      ['Interruptores', 'Qtd. × Valor'],
      ['Acabamento', 'Incluso'],
    ],
    footer: 'Rápido de preencher',
    accent: 'blue',
    icon: Plug,
  },
  {
    id: 'orcamento-iluminacao',
    tag: 'Exemplo ilustrativo',
    title: 'Orçamento de Iluminação',
    lines: [
      ['Pontos de luz', 'Por ambiente'],
      ['Spots / plafons', 'Quantidade'],
      ['Sensores', 'Opcional'],
      ['Materiais', 'Relacionados'],
    ],
    footer: 'Sem fazer de cabeça',
    accent: 'emerald',
    icon: Lightbulb,
  },
  {
    id: 'lista-materiais',
    tag: 'Organização',
    title: 'Lista de Materiais Preenchida',
    lines: [
      ['Cabos e fios', '✓ Conferido'],
      ['Disjuntores', '✓ Conferido'],
      ['Conectores', '✓ Conferido'],
      ['Fitas / buchas', '✓ Conferido'],
    ],
    footer: 'Por tipo de serviço',
    accent: 'navy',
    icon: ClipboardList,
  },
];

const ROW_3: GalleryPreview[] = [
  {
    id: 'checklist-visita',
    tag: 'Visita técnica',
    title: 'Checklist de Visita',
    lines: [
      ['Dados cliente', '✓ Campo'],
      ['Qtd. pontos', '✓ Campo'],
      ['Condição local', '✓ Campo'],
      ['Observações', '✓ Campo'],
    ],
    footer: 'Nada fica de fora',
    accent: 'blue',
    icon: CheckSquare,
  },
  {
    id: 'tabela-servicos',
    tag: 'Editável',
    title: 'Tabela de Serviços',
    lines: [
      ['Instalações', 'Seu preço'],
      ['Chuveiros', 'Seu preço'],
      ['Quadros', 'Seu preço'],
      ['Reparos', 'Seu preço'],
    ],
    footer: 'Adapte à sua região',
    accent: 'navy',
    icon: Table,
  },
  {
    id: 'guia-precificacao',
    tag: 'Guia prático',
    title: 'Guia de Precificação',
    lines: [
      ['Custos fixos', 'Explicado'],
      ['Mão de obra', 'Passo a passo'],
      ['Despesas extras', 'Checklist'],
      ['Descontos', 'Critérios'],
    ],
    footer: 'Linguagem simples',
    accent: 'emerald',
    icon: BookOpen,
  },
  {
    id: 'materiais-complementares',
    tag: 'Bônus',
    title: 'Materiais Complementares',
    lines: [
      ['Projetos', 'Referência'],
      ['Iluminação', 'Guia apoio'],
      ['Diagramas', 'Consulta'],
      ['Segurança', 'Checklist'],
    ],
    footer: 'Inclusos no Profissional',
    accent: 'blue',
    icon: Zap,
  },
  {
    id: 'orcamento-chuveiro',
    tag: 'Exemplo ilustrativo',
    title: 'Instalação de Chuveiro',
    lines: [
      ['Materiais', 'R$ 185,00'],
      ['Mão de obra', 'R$ 220,00'],
      ['Deslocamento', 'R$ 35,00'],
      ['Margem', 'Configurada'],
    ],
    footer: 'Exemplo demonstrativo',
    accent: 'navy',
    icon: Calculator,
  },
];

function getHeaderColor(accent?: 'blue' | 'navy' | 'emerald') {
  if (accent === 'emerald') return 'bg-emerald-600';
  if (accent === 'navy') return 'bg-[#0a2e66]';
  return 'bg-[#2563eb]';
}

function PreviewCard({ item }: { item: GalleryPreview }) {
  const Icon = item.icon;
  const headerColor = getHeaderColor(item.accent);

  return (
    <div className="w-[210px] shrink-0 overflow-hidden rounded-2xl border border-[#cfe0f5] border-b-4 border-b-[#b4ccf0] bg-white shadow-[0_10px_22px_-12px_rgba(10,46,102,0.22)] transition-transform duration-300 ease-out sm:w-[235px] md:hover:-translate-y-1.5 md:hover:scale-[1.02] md:hover:border-[#93c5fd] md:hover:border-b-[#2563eb] md:hover:shadow-[0_18px_32px_-12px_rgba(10,46,102,0.28)]">
      <div className={`${headerColor} flex items-center justify-center gap-1.5 px-3 py-2 text-white`}>
        <Icon className="h-3.5 w-3.5 shrink-0 text-white/90" aria-hidden="true" />
        <span className="truncate text-[10px] font-bold tracking-wide uppercase">
          {item.tag}
        </span>
      </div>
      <div className="p-3 text-center sm:p-3.5">
        <p className="truncate text-[11.5px] font-extrabold text-[#0a2e66] sm:text-[12px]">
          {item.title}
        </p>
        <div className="mt-2 space-y-1 text-left text-[10.5px] sm:mt-2.5">
          {item.lines.map(([label, val]) => (
            <div
              key={label}
              className="flex items-center justify-between gap-2 rounded-md bg-slate-50 px-2 py-1"
            >
              <span className="truncate text-slate-500">{label}</span>
              <span className="shrink-0 whitespace-nowrap font-bold text-slate-800">{val}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 border-t border-slate-100 pt-2 text-center text-[10px] font-bold text-[#2563eb] sm:mt-2.5">
          {item.footer}
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: GalleryPreview[];
  direction: 'left' | 'right';
}) {
  const trackClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className="marquee-wrapper relative w-full overflow-hidden">
      <div className={`${trackClass} py-2 sm:py-2.5`}>
        <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4">
          {items.map((item) => (
            <PreviewCard key={`a-${item.id}`} item={item} />
          ))}
        </div>
        <div className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden="true">
          {items.map((item) => (
            <PreviewCard key={`b-${item.id}`} item={item} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GalleryMarquee() {
  return (
    <div className="space-y-1">
      <MarqueeRow items={ROW_1} direction="left" />
      <MarqueeRow items={ROW_2} direction="right" />
      <MarqueeRow items={ROW_3} direction="left" />
      <p className="px-4 pt-1 text-center text-[11.5px] text-slate-500">
        Exemplos ilustrativos do conteúdo interno.{' '}
        <span className="hidden md:inline">Passe o mouse para pausar.</span>
      </p>
    </div>
  );
}
