import {
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  CheckSquare,
  ClipboardList,
  FileCheck,
  FileText,
  FolderKanban,
  Hammer,
  Lightbulb,
  MessageCircle,
  Plug,
  ShieldCheck,
  Smartphone,
  Table,
  XCircle,
  Zap,
} from 'lucide-react';
import {CUSTOM_IMAGES} from '../config/offer';
import {InteractiveCalculatorPreview} from './InteractiveCalculatorPreview';

/**
 * MOCKUP PRINCIPAL DO HERO
 * Mantém a proporção e o enquadramento quadrado/compacto da página original,
 * dando destaque máximo ao celular com a calculadora, planilha, propostas e listas.
 */
export function HeroKitMockup() {
  if (CUSTOM_IMAGES.heroMockup) {
    return (
      <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-2xl bg-white">
        <img
          src={CUSTOM_IMAGES.heroMockup}
          alt="Kit Orçamento Profissional do Eletricista Residencial com calculadora no celular, orçamentos, propostas, lista de materiais e os 6 bônus digitais"
          className="mx-auto h-auto w-full object-contain"
          loading="eager"
          fetchPriority="high"
        />
      </div>
    );
  }

  return (
    <div
      className="mx-auto w-full max-w-[540px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_18px_45px_-15px_rgba(10,46,102,0.22)]"
      aria-label="Demonstração visual do Kit Orçamento Profissional do Eletricista Residencial"
    >
      {/* Top Banner inside mockup */}
      <div className="relative bg-gradient-to-b from-[#eff6ff] via-white to-[#f8fbff] px-3 pt-4 pb-4 sm:px-6 sm:pt-6">
        <div className="mx-auto mb-3 max-w-[440px] rounded-xl bg-[#0a2e66] px-3 py-2 text-center shadow-md sm:px-4">
          <p className="text-[10px] font-bold tracking-[0.14em] text-blue-200 uppercase sm:text-[11px]">
            Ferramentas Digitais Prontas
          </p>
          <p className="mt-0.5 text-[13px] font-black leading-tight text-white sm:text-base">
            KIT ORÇAMENTO PROFISSIONAL DO ELETRICISTA
          </p>
        </div>

        {/* Visual Showcase Grid: Phone Calculator + Spreadsheet + Proposals + Guides */}
        <div className="relative mx-auto grid max-w-[490px] grid-cols-12 items-end gap-2 sm:gap-3">
          {/* Left sheet: Filled Residential Quote */}
          <div className="col-span-4 hidden -rotate-2 flex-col justify-between rounded-xl border border-slate-200 bg-white p-2.5 text-left shadow-md sm:flex sm:h-[225px]">
            <div>
              <div className="mb-1.5 flex items-center justify-between border-b border-slate-100 pb-1">
                <span className="text-[9px] font-extrabold text-[#0a2e66] uppercase">
                  Proposta #104
                </span>
                <FileCheck className="h-3 w-3 text-[#2563eb]" />
              </div>
              <p className="text-[8px] font-semibold text-slate-500 uppercase">
                Instalação Residencial
              </p>
              <div className="mt-1.5 space-y-1 text-[8px] text-slate-600">
                <div className="flex justify-between gap-1 rounded bg-slate-50 px-1.5 py-1">
                  <span>Materiais</span>
                  <span className="whitespace-nowrap font-bold text-slate-800">R$ 340</span>
                </div>
                <div className="flex justify-between gap-1 rounded bg-slate-50 px-1.5 py-1">
                  <span>Mão de obra</span>
                  <span className="whitespace-nowrap font-bold text-slate-800">R$ 480</span>
                </div>
                <div className="flex justify-between gap-1 rounded bg-slate-50 px-1.5 py-1">
                  <span>Deslocamento</span>
                  <span className="whitespace-nowrap font-bold text-slate-800">R$ 45</span>
                </div>
                <div className="flex justify-between gap-1 rounded bg-blue-50 px-1.5 py-1">
                  <span className="text-[#0a2e66]">Despesas</span>
                  <span className="whitespace-nowrap font-bold text-[#2563eb]">R$ 35</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg bg-[#0a2e66] px-2 py-1.5 text-center text-white">
              <p className="text-[7px] text-blue-200 uppercase">Total da proposta</p>
              <p className="whitespace-nowrap text-[11px] font-black">R$ 1.125,00</p>
            </div>
          </div>

          {/* Center hero piece: Smartphone with Smart Calculator */}
          <div className="z-10 col-span-7 mx-auto w-full max-w-[195px] rounded-[22px] border-[4px] border-[#0f172a] bg-white p-2 shadow-2xl sm:col-span-4 sm:rounded-[24px] sm:border-[5px] sm:p-2.5">
            <div className="mx-auto mb-1.5 h-1.5 w-11 rounded-full bg-slate-200 sm:mb-2 sm:w-12" />
            <div className="rounded-lg bg-[#2563eb] px-1.5 py-1.5 text-center text-white sm:px-2">
              <div className="flex items-center justify-center gap-1">
                <Calculator className="h-3 w-3 shrink-0" />
                <span className="text-[9px] font-extrabold uppercase">Calculadora</span>
              </div>
              <p className="text-[7.5px] text-blue-100 sm:text-[8px]">Orçamento no Celular</p>
            </div>

            <div className="mt-1.5 space-y-1 text-[8px] sm:mt-2 sm:text-[8.5px]">
              <div className="flex items-center justify-between gap-1 rounded bg-slate-50 px-1.5 py-1 sm:px-2">
                <span className="truncate text-slate-600">Materiais</span>
                <span className="whitespace-nowrap font-bold text-slate-900">R$ 185</span>
              </div>
              <div className="flex items-center justify-between gap-1 rounded bg-slate-50 px-1.5 py-1 sm:px-2">
                <span className="truncate text-slate-600">Mão de obra</span>
                <span className="whitespace-nowrap font-bold text-slate-900">R$ 220</span>
              </div>
              <div className="flex items-center justify-between gap-1 rounded bg-slate-50 px-1.5 py-1 sm:px-2">
                <span className="truncate text-slate-600">Despesas</span>
                <span className="whitespace-nowrap font-bold text-slate-900">R$ 55</span>
              </div>
              <div className="flex items-center justify-between gap-1 rounded bg-blue-50 px-1.5 py-1 sm:px-2">
                <span className="truncate font-semibold text-[#0a2e66]">Margem 20%</span>
                <span className="whitespace-nowrap font-bold text-[#2563eb]">+R$ 92</span>
              </div>
            </div>

            <div className="mt-1.5 rounded-lg bg-[#0a2e66] px-2 py-1.5 text-center text-white sm:mt-2">
              <p className="text-[7px] text-blue-200 uppercase">Valor Final</p>
              <p className="whitespace-nowrap text-[13px] font-black leading-tight sm:text-sm">
                R$ 552,00
              </p>
            </div>
            <div className="mt-1.5 flex items-center justify-center gap-1 rounded bg-emerald-50 py-1 text-[7.5px] font-bold text-emerald-700">
              <Check className="h-2.5 w-2.5 shrink-0" />
              <span className="truncate">Pronto pra enviar</span>
            </div>
          </div>

          {/* Right column: Spreadsheet + Checklist + Materials */}
          <div className="col-span-5 flex min-w-0 flex-col gap-2 sm:col-span-4 sm:h-[225px] sm:rotate-2 sm:justify-between">
            {/* Material list card */}
            <div className="rounded-xl border border-slate-200 bg-white p-1.5 text-left shadow-md sm:p-2">
              <div className="mb-1 flex items-center justify-between gap-1 border-b border-slate-100 pb-1">
                <span className="truncate text-[8px] font-extrabold text-[#0a2e66] uppercase sm:text-[8.5px]">
                  Materiais
                </span>
                <ClipboardList className="h-2.5 w-2.5 shrink-0 text-[#2563eb] sm:h-3 sm:w-3" />
              </div>
              <ul className="space-y-0.5 text-[7.5px] text-slate-600">
                <li className="flex items-center gap-1">
                  <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#2563eb]" />
                  <span className="truncate">Cabo 2,5mm</span>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#2563eb]" />
                  <span className="truncate">Disjuntor DIN</span>
                </li>
                <li className="flex items-center gap-1">
                  <CheckCircle2 className="h-2.5 w-2.5 shrink-0 text-[#2563eb]" />
                  <span className="truncate">Conectores</span>
                </li>
              </ul>
            </div>

            {/* Editable service table card */}
            <div className="rounded-xl border border-slate-200 bg-white p-1.5 text-left shadow-md sm:p-2">
              <div className="mb-1 flex items-center justify-between gap-1 border-b border-slate-100 pb-1">
                <span className="truncate text-[8px] font-extrabold text-[#0a2e66] uppercase sm:text-[8.5px]">
                  Propostas
                </span>
                <Table className="h-2.5 w-2.5 shrink-0 text-[#2563eb] sm:h-3 sm:w-3" />
              </div>
              <div className="space-y-1 text-[7.5px]">
                <div className="flex items-center justify-between gap-1 rounded bg-slate-50 px-1 py-0.5 sm:px-1.5">
                  <span className="truncate text-slate-600">Visita</span>
                  <span className="shrink-0 font-bold text-[#0a2e66]">Checklist</span>
                </div>
                <div className="flex items-center justify-between gap-1 rounded bg-slate-50 px-1 py-0.5 sm:px-1.5">
                  <span className="truncate text-slate-600">Tabela</span>
                  <span className="shrink-0 font-bold text-[#0a2e66]">Editável</span>
                </div>
                <div className="flex items-center justify-between gap-1 rounded bg-blue-50 px-1 py-0.5 sm:px-1.5">
                  <span className="truncate text-[#0a2e66]">WhatsApp</span>
                  <span className="shrink-0 font-bold text-[#2563eb]">Pronto</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom pill strip inside mockup matching reference visual structure */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            {title: 'CALCULADORA', sub: 'Orçamento rápido'},
            {title: 'PROPOSTAS', sub: 'Modelos prontos'},
            {title: 'PRECIFICAÇÃO', sub: 'Custos e margem'},
            {title: '+ 6 BÔNUS', sub: 'Guias de apoio'},
          ].map((badge) => (
            <div
              key={badge.title}
              className="rounded-lg bg-[#0a2e66] px-2 py-2 text-center text-white shadow-sm"
            >
              <p className="text-[10px] font-extrabold leading-tight tracking-wide text-amber-300">
                {badge.title}
              </p>
              <p className="mt-0.5 text-[9px] font-medium text-blue-100">{badge.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer trust bar inside hero mockup */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 bg-[#07214a] px-4 py-2 text-[10px] font-semibold text-blue-100 uppercase tracking-wide">
        <span>Celular e computador</span>
        <span className="text-blue-400">•</span>
        <span>Arquivos editáveis</span>
        <span className="text-blue-400">•</span>
        <span>Exemplos ilustrativos</span>
      </div>
    </div>
  );
}

/**
 * MOCKUP SECUNDÁRIO — SEÇÃO "O QUE É?"
 */
export function SolutionKitMockup() {
  if (CUSTOM_IMAGES.solutionMockup) {
    return (
      <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
        <img
          src={CUSTOM_IMAGES.solutionMockup}
          alt="Ferramentas do Kit Orçamento Profissional em funcionamento no celular e computador"
          className="h-auto w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[540px] overflow-hidden rounded-2xl border border-[#dce6f5] bg-gradient-to-b from-[#f0f5ff] to-white shadow-[0_14px_38px_-14px_rgba(10,46,102,0.18)]">
      <div className="px-4 pt-5 pb-4 sm:px-6">
        <div className="mb-3 flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#dbeafe] px-3 py-1 text-[10px] font-extrabold text-[#0a2e66] uppercase tracking-wider">
            <Zap className="h-3 w-3 text-[#2563eb]" />
            Ferramentas em funcionamento
          </span>
          <h3 className="mt-2 text-lg font-black leading-tight text-[#0a2e66] sm:text-xl">
            Do levantamento da visita ao orçamento pronto
          </h3>
        </div>

        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
          {/* Desktop / Notebook sheet */}
          <div className="rounded-xl border-2 border-[#0f172a] bg-white p-3 shadow-md sm:col-span-8">
            <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-red-400" />
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="ml-1 text-[9px] font-bold text-slate-600">
                  Proposta Comercial — Exemplo Ilustrativo
                </span>
              </div>
              <FileCheck className="h-3.5 w-3.5 text-[#2563eb]" />
            </div>

            <div className="grid grid-cols-2 gap-2 text-left text-[9.5px]">
              <div className="rounded-lg bg-slate-50 p-2">
                <p className="font-bold text-[#0a2e66]">Serviços inclusos</p>
                <p className="mt-0.5 text-slate-600">• Revisão de circuito</p>
                <p className="text-slate-600">• Troca de tomadas</p>
                <p className="text-slate-600">• Pontos de iluminação</p>
              </div>
              <div className="rounded-lg bg-slate-50 p-2">
                <p className="font-bold text-[#0a2e66]">Resumo financeiro</p>
                <div className="mt-0.5 flex justify-between text-slate-600">
                  <span>Materiais</span>
                  <span className="font-semibold text-slate-800">R$ 390</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Mão de obra</span>
                  <span className="font-semibold text-slate-800">R$ 540</span>
                </div>
                <div className="flex justify-between text-[#2563eb]">
                  <span>Margem</span>
                  <span className="font-bold">+R$ 232</span>
                </div>
              </div>
            </div>

            <div className="mt-2 flex items-center justify-between rounded-lg bg-[#0a2e66] px-3 py-1.5 text-white">
              <span className="text-[9px] font-semibold text-blue-200 uppercase">
                Valor apresentado ao cliente
              </span>
              <span className="text-xs font-black">R$ 1.162,00</span>
            </div>
          </div>

          {/* Right Smartphone Preview */}
          <div className="mx-auto w-[155px] rounded-[20px] border-[4px] border-[#0f172a] bg-white p-2 shadow-lg sm:col-span-4 sm:w-full">
            <div className="mx-auto mb-1.5 h-1 w-9 rounded-full bg-slate-200" />
            <div className="rounded bg-[#2563eb] px-1.5 py-1 text-center text-[8px] font-bold text-white uppercase">
              No celular
            </div>
            <div className="mt-1.5 space-y-1 text-[8px]">
              <div className="rounded bg-slate-50 px-1.5 py-1 font-medium text-slate-700">
                1. Visita técnica
              </div>
              <div className="rounded bg-slate-50 px-1.5 py-1 font-medium text-slate-700">
                2. Lista de materiais
              </div>
              <div className="rounded bg-blue-50 px-1.5 py-1 font-bold text-[#0a2e66]">
                3. Calculadora
              </div>
              <div className="rounded bg-emerald-50 px-1.5 py-1 font-bold text-emerald-700">
                4. Envio WhatsApp
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom blue icon bar matching the reference secondary mockup */}
      <div className="grid grid-cols-4 divide-x divide-blue-700 bg-[#0a2e66] px-1 py-2.5 text-center text-white sm:grid-cols-5 sm:px-2">
        {[
          {icon: Calculator, label: 'Calculadora'},
          {icon: FileText, label: 'Orçamentos'},
          {icon: ClipboardList, label: 'Materiais'},
          {icon: Smartphone, label: 'No Celular'},
          {icon: BookOpen, label: 'Guias'},
        ].map((item, idx) => (
          <div
            key={item.label}
            className={`flex flex-col items-center gap-1 px-1 ${idx >= 4 ? 'hidden sm:flex' : 'flex'}`}
          >
            <item.icon className="h-3.5 w-3.5 text-blue-200" />
            <span className="text-[8.5px] font-bold tracking-wide uppercase sm:text-[9px]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * MOCKUPS DOS 8 PRINCIPAIS ENTREGÁVEIS — SEÇÃO 07
 * Calculadora e Modelos NÃO são representados como livros!
 */
export function DeliverableMockup({id}: {id: string}) {
  const customUrl = CUSTOM_IMAGES.deliverables[id];
  if (customUrl) {
    const isCutoutPhone =
      id === 'calculadora' ||
      id === 'modelos-propostas' ||
      id === 'guia-precificacao' ||
      id === 'tabela-servicos' ||
      id === 'listas-materiais' ||
      id === 'checklist-visita';
    return (
      <div
        className={
          isCutoutPhone
            ? 'mx-auto max-w-[300px] sm:max-w-[320px]'
            : 'mx-auto max-w-[380px] overflow-hidden rounded-2xl border border-[#cfe0f5] bg-white shadow-[0_14px_32px_-12px_rgba(10,46,102,0.28)]'
        }
      >
        <img
          src={customUrl}
          alt={
            id === 'calculadora'
              ? 'Calculadora Inteligente de Orçamento Elétrico aberta no celular'
              : id === 'modelos-propostas'
                ? 'Modelo de Orçamento de Serviço Elétrico Residencial aberto no celular'
                : id === 'guia-precificacao'
                  ? 'Guia de Precificação de Serviços Elétricos no celular'
                  : id === 'tabela-servicos'
                    ? 'Tabela Editável de Serviços Elétricos no celular'
                    : id === 'listas-materiais'
                      ? 'Listas de Materiais por Tipo de Serviço no celular'
                      : id === 'checklist-visita'
                        ? 'Checklist de Visita Técnica no celular'
                        : `Prévia do recurso ${id}`
          }
          className="mx-auto h-auto w-full object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  switch (id) {
    case 'calculadora':
      return <InteractiveCalculatorPreview />;

    case 'modelos-propostas':
      return (
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-4 sm:grid-cols-12 sm:items-end sm:p-5">
          {/* Document 1 */}
          <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm sm:col-span-4">
            <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
              <span className="text-[10px] font-extrabold text-[#0a2e66] uppercase">
                Orçamento Residencial
              </span>
              <FileText className="h-3.5 w-3.5 text-[#2563eb]" />
            </div>
            <div className="space-y-1.5 text-[10px] text-slate-600">
              <div className="rounded bg-slate-50 px-2 py-1">
                Cliente: <span className="font-semibold text-slate-800">[Nome do cliente]</span>
              </div>
              <div className="rounded bg-slate-50 px-2 py-1">
                Serviço: <span className="font-semibold text-slate-800">Iluminação + Tomadas</span>
              </div>
              <div className="flex justify-between rounded bg-slate-50 px-2 py-1">
                <span>Materiais</span>
                <span className="font-bold text-slate-800">R$ 420,00</span>
              </div>
              <div className="flex justify-between rounded bg-slate-50 px-2 py-1">
                <span>Mão de obra</span>
                <span className="font-bold text-slate-800">R$ 560,00</span>
              </div>
              <div className="flex justify-between rounded bg-blue-50 px-2 py-1 font-bold text-[#0a2e66]">
                <span>Total</span>
                <span>R$ 980,00</span>
              </div>
            </div>
          </div>

          {/* Document 2 */}
          <div className="rounded-xl border border-blue-200 bg-white p-3 shadow-md sm:col-span-5">
            <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
              <span className="text-[10px] font-extrabold text-[#2563eb] uppercase">
                Proposta Profissional
              </span>
              <FileCheck className="h-3.5 w-3.5 text-[#2563eb]" />
            </div>
            <p className="text-[10px] font-bold text-[#0a2e66]">Seu Nome • Eletricista Residencial</p>
            <p className="mt-0.5 text-[9px] text-slate-500">
              Exemplo ilustrativo — campos editáveis com seus dados
            </p>
            <div className="mt-2 space-y-1 text-[10px] text-slate-600">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 text-[#2563eb]" />
                <span>Descrição detalhada do serviço</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 text-[#2563eb]" />
                <span>Relação clara de materiais e valores</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 text-[#2563eb]" />
                <span>Prazo e condições de pagamento</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-3 w-3 text-[#2563eb]" />
                <span>Validade da proposta e observações</span>
              </div>
            </div>
            <div className="mt-2.5 rounded-lg bg-[#0a2e66] px-2.5 py-1.5 text-center text-[10px] font-bold text-white">
              Pronta para salvar e enviar em PDF
            </div>
          </div>

          {/* Mobile view */}
          <div className="mx-auto w-[160px] rounded-[20px] border-[4px] border-[#0f172a] bg-white p-2.5 shadow-md sm:col-span-3 sm:w-full">
            <div className="mx-auto mb-1.5 h-1 w-10 rounded-full bg-slate-200" />
            <div className="rounded bg-[#2563eb] px-1.5 py-1 text-center text-[8px] font-bold text-white uppercase">
              No WhatsApp
            </div>
            <div className="mt-2 rounded-lg border border-slate-100 bg-slate-50 p-2 text-[8.5px]">
              <p className="font-bold text-[#0a2e66]">Proposta #104.pdf</p>
              <p className="mt-0.5 text-slate-500">Orçamento organizado com seus dados e valores</p>
            </div>
            <p className="mt-1.5 text-center text-[8px] font-semibold text-emerald-700">
              Visual claro no celular
            </p>
          </div>
        </div>
      );

    case 'guia-precificacao':
      return (
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-4 sm:grid-cols-2 sm:p-5">
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-2 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-[#2563eb] uppercase">Passo a passo</p>
                <p className="text-xs font-extrabold text-[#0a2e66]">Estrutura de Formação de Preço</p>
              </div>
            </div>
            <div className="space-y-1.5 text-[11px] text-slate-700">
              {['1. Levantamento de materiais', '2. Valor da sua mão de obra', '3. Despesas e deslocamento', '4. Margem desejada'].map((step) => (
                <div key={step} className="rounded-md bg-slate-50 px-2.5 py-1.5 font-medium">
                  {step}
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="mb-2 text-[10px] font-bold text-[#0a2e66] uppercase">
              Critério prático para descontos
            </p>
            <div className="space-y-2 text-[11px]">
              <div className="rounded-lg border border-blue-100 bg-blue-50/60 p-2.5">
                <p className="font-bold text-[#0a2e66]">Sem achismo</p>
                <p className="mt-0.5 text-slate-600">
                  Antes de conceder qualquer desconto, você enxerga quanto resta depois dos custos.
                </p>
              </div>
              <div className="rounded-lg border border-slate-100 bg-slate-50 p-2.5">
                <p className="font-bold text-[#0a2e66]">Organização simples</p>
                <p className="mt-0.5 text-slate-600">
                  Linguagem direta, sem termos difíceis, pensada para o dia a dia do eletricista.
                </p>
              </div>
            </div>
          </div>
        </div>
      );

    case 'tabela-servicos':
      return (
        <div className="mx-auto w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between bg-[#0a2e66] px-4 py-2.5 text-white">
            <div className="flex items-center gap-2">
              <Table className="h-4 w-4 text-blue-200" />
              <span className="text-xs font-bold">Tabela Editável de Serviços Elétricos</span>
            </div>
            <span className="rounded bg-blue-500/30 px-2 py-0.5 text-[9.5px] font-semibold uppercase">
              Exemplo ilustrativo
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[11.5px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-[9.5px] font-bold text-slate-500 uppercase sm:text-[10px]">
                  <th className="px-2.5 py-2 sm:px-3.5">Serviço</th>
                  <th className="px-2 py-2 sm:px-3.5">Unidade</th>
                  <th className="px-2.5 py-2 text-right sm:px-3.5">Seu Valor</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['Instalação de tomada simples', 'Por ponto', 'Editável (R$)'],
                  ['Troca de disjuntor', 'Por unidade', 'Editável (R$)'],
                  ['Instalação de chuveiro elétrico', 'Por serviço', 'Editável (R$)'],
                  ['Ponto de iluminação interna', 'Por ponto', 'Editável (R$)'],
                  ['Montagem de quadro de distribuição', 'Sob avaliação', 'Editável (R$)'],
                ].map(([service, unit, price]) => (
                  <tr key={service}>
                    <td className="px-2.5 py-2 text-[11px] font-medium text-slate-800 sm:px-3.5 sm:text-[11.5px]">
                      {service}
                    </td>
                    <td className="px-2 py-2 text-[10.5px] text-slate-500 sm:px-3.5 sm:text-[11.5px]">
                      {unit}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-2 text-right text-[10.5px] font-bold text-[#2563eb] sm:px-3.5 sm:text-[11.5px]">
                      {price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'listas-materiais':
      return (
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-4 sm:grid-cols-2">
          {[
            {
              title: 'Chuveiro Elétrico',
              items: ['Cabo compatível com o circuito', 'Disjuntor adequado', 'Conector de emenda', 'Fita isolante'],
            },
            {
              title: 'Iluminação e Tomadas',
              items: ['Cabos fase, neutro e terra', 'Conjuntos de tomadas', 'Interruptores e caixas 4x2', 'Conectores e abraçadeiras'],
            },
          ].map((list) => (
            <div key={list.title} className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
              <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-1.5">
                <span className="text-xs font-extrabold text-[#0a2e66]">{list.title}</span>
                <ClipboardList className="h-4 w-4 text-[#2563eb]" />
              </div>
              <ul className="space-y-1.5 text-[11px] text-slate-700">
                {list.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#2563eb]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case 'checklist-visita':
      return (
        <div className="mx-auto w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
            <span className="text-xs font-extrabold text-[#0a2e66] uppercase">
              Ficha de Visita Técnica — Pronta para Imprimir ou Usar no Celular
            </span>
            <CheckSquare className="h-4 w-4 text-[#2563eb]" />
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {[
              'Dados e endereço do cliente',
              'Descrição do serviço solicitado',
              'Quantidade de pontos por ambiente',
              'Condições do quadro e fiação',
              'Lista preliminar de materiais',
              'Observações e acesso ao local',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-[11.5px] font-medium text-slate-700"
              >
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-[#2563eb] bg-white text-[#2563eb]">
                  <Check className="h-2.5 w-2.5" />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'orcamentos-preenchidos':
      return (
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-4 sm:grid-cols-3">
          {[
            {title: 'Pequeno Reparo', mat: 'R$ 95', mo: 'R$ 160', total: 'R$ 310'},
            {title: 'Instalação Iluminação', mat: 'R$ 280', mo: 'R$ 420', total: 'R$ 865'},
            {title: 'Reforma Parcial', mat: 'R$ 850', mo: 'R$ 1.250', total: 'R$ 2.580'},
          ].map((ex) => (
            <div key={ex.title} className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[9px] font-bold text-[#2563eb] uppercase">
                Exemplo ilustrativo
              </span>
              <p className="mt-1.5 text-xs font-extrabold text-[#0a2e66]">{ex.title}</p>
              <div className="mt-2 space-y-1 text-[10.5px] text-slate-600">
                <div className="flex justify-between">
                  <span>Materiais</span>
                  <span className="font-semibold text-slate-800">{ex.mat}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mão de obra</span>
                  <span className="font-semibold text-slate-800">{ex.mo}</span>
                </div>
              </div>
              <div className="mt-2 border-t border-slate-100 pt-1.5 flex justify-between text-[11px] font-extrabold text-[#0a2e66]">
                <span>Total</span>
                <span className="text-[#2563eb]">{ex.total}</span>
              </div>
            </div>
          ))}
        </div>
      );

    case 'mensagens-whatsapp':
      return (
        <div className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#f7faff] p-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold text-[#2563eb] uppercase">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Envio do orçamento</span>
            </div>
            <div className="rounded-lg bg-emerald-50 p-2.5 text-[11px] leading-relaxed text-slate-700">
              “Olá, [Nome]! Conforme combinamos na visita, segue o orçamento detalhado com materiais, mão de obra e condições de pagamento. Qualquer dúvida estou à disposição.”
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
            <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-extrabold text-[#2563eb] uppercase">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Resposta a pedido de desconto</span>
            </div>
            <div className="rounded-lg bg-emerald-50 p-2.5 text-[11px] leading-relaxed text-slate-700">
              “Entendo, [Nome]. Esse valor já considera os materiais e a execução segura do serviço. Se quiser, podemos revisar algum item do escopo para caber melhor no seu planejamento.”
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

/**
 * MOCKUPS DOS 6 BÔNUS COMPLEMENTARES — SEÇÃO 08
 * Sem inventar quantidades de projetos, páginas ou arquivos.
 */
export function BonusIcon({icon, className = 'h-5 w-5'}: {icon: string; className?: string}) {
  switch (icon) {
    case 'folderKanban':
      return <FolderKanban className={className} />;
    case 'lightbulb':
      return <Lightbulb className={className} />;
    case 'plug':
      return <Plug className={className} />;
    case 'hammer':
      return <Hammer className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'shieldCheck':
      return <ShieldCheck className={className} />;
    default:
      return <FileText className={className} />;
  }
}

export function BonusPreviewCard({id, icon, title}: {id: string; icon: string; title: string}) {
  const customUrl = CUSTOM_IMAGES.bonuses[id];
  if (customUrl) {
    return (
      <div className="flex items-center justify-center overflow-hidden rounded-xl bg-white p-2">
        <img
          src={customUrl}
          alt={title}
          className="mx-auto h-auto w-full max-w-[360px] object-contain transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-[1.04]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-[#dce6f5] bg-[#f0f5ff]/70 px-4 py-3.5 text-center">
      <span className="text-[10px] font-extrabold tracking-wider text-[#2563eb] uppercase">
        Material de referência
      </span>
      <p className="line-clamp-2 max-w-[240px] text-xs leading-snug font-bold text-[#0a2e66]">
        {title}
      </p>
      <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-slate-600 ring-1 ring-blue-100">
        Consulta rápida • Digital
      </span>
    </div>
  );
}

/**
 * COMPARAÇÃO VISUAL ILUSTRATIVA — ANTES X COM O KIT (SEÇÃO 09)
 */
export function ComparisonVisualMockup() {
  return (
    <div className="mt-8 rounded-2xl border border-[#dce6f5] bg-white p-4 shadow-sm sm:p-6">
      <p className="mb-4 text-center text-xs font-bold text-[#2563eb] uppercase tracking-wider">
        Comparação visual • Exemplo ilustrativo para o mesmo serviço
      </p>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Plain WhatsApp message */}
        <div className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-slate-600 uppercase">
            <XCircle className="h-4 w-4 text-red-500" />
            <span>Apenas o preço no WhatsApp</span>
          </div>
          <div className="flex flex-1 flex-col justify-center rounded-xl border border-slate-200 bg-white p-4">
            <div className="ml-auto max-w-[230px] rounded-2xl rounded-tr-sm bg-[#dcf8c6] px-3.5 py-2.5 text-sm text-slate-800 shadow-xs">
              Fica 950 reais tudo pronto.
              <span className="mt-1 block text-right text-[10px] text-slate-500">14:22</span>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">
              Não mostra materiais, mão de obra, prazo nem o que está incluído.
            </p>
          </div>
        </div>

        {/* Professional organized quote */}
        <div className="flex flex-col rounded-xl border-2 border-[#2563eb] bg-[#f7faff] p-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-[#0a2e66] uppercase">
            <CheckCircle2 className="h-4 w-4 text-[#2563eb]" />
            <span>Orçamento profissional com o kit</span>
          </div>
          <div className="rounded-xl border border-blue-200 bg-white p-4 shadow-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div>
                <p className="text-xs font-extrabold text-[#0a2e66]">Proposta de Serviço Elétrico</p>
                <p className="text-[10px] text-slate-500">Instalação residencial • Exemplo ilustrativo</p>
              </div>
              <span className="rounded bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-[#2563eb]">
                PDF
              </span>
            </div>
            <div className="mt-2.5 space-y-1 text-xs text-slate-700">
              <div className="flex justify-between gap-2">
                <span>Materiais discriminados</span>
                <span className="whitespace-nowrap font-semibold">R$ 340,00</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Mão de obra técnica</span>
                <span className="whitespace-nowrap font-semibold">R$ 480,00</span>
              </div>
              <div className="flex justify-between gap-2">
                <span>Despesas / deslocamento</span>
                <span className="whitespace-nowrap font-semibold">R$ 80,00</span>
              </div>
              <div className="flex justify-between gap-2 border-t border-slate-100 pt-1.5 text-sm font-black text-[#0a2e66]">
                <span>Total (margem planejada)</span>
                <span className="whitespace-nowrap text-[#2563eb]">R$ 1.080,00</span>
              </div>
            </div>
            <p className="mt-2 text-[10.5px] font-medium text-emerald-700">
              ✓ Escopo claro • Prazo • Condições de pagamento
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
