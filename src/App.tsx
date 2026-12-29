import {useState} from 'react';
import {
  Banknote,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  CheckSquare,
  ClipboardList,
  Clock,
  Compass,
  Download,
  FileCheck,
  FileEdit,
  FileText,
  FileWarning,
  Gift,
  Layers,
  MapPin,
  MessageCircle,
  MessageSquare,
  Plug,
  Presentation,
  Printer,
  Receipt,
  ShieldCheck,
  Smartphone,
  Star,
  Table,
  TrendingDown,
  TrendingUp,
  Wallet,
  Wrench,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  BONUS_ITEMS,
  FOOTER_CONFIG,
  HOW_YOU_RECEIVE_ITEMS,
  MAIN_DELIVERABLES,
  PAIN_CARDS,
  PLANS,
  PRODUCT_NAME,
  TESTIMONIALS,
} from './config/offer';
import {
  BonusPreviewCard,
  DeliverableMockup,
  HeroKitMockup,
} from './components/Mockups';
import {GalleryMarquee} from './components/GalleryMarquee';
import {FaqAccordion} from './components/FaqAccordion';
import {Reveal} from './components/Reveal';

function FeatureIcon({name, className = 'h-4 w-4'}: {name: string; className?: string}) {
  switch (name) {
    case 'clock':
      return <Clock className={className} />;
    case 'wallet':
      return <Wallet className={className} />;
    case 'fileWarning':
      return <FileWarning className={className} />;
    case 'messageSquare':
      return <MessageSquare className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'wrench':
      return <Wrench className={className} />;
    case 'trendingUp':
      return <TrendingUp className={className} />;
    case 'receipt':
      return <Receipt className={className} />;
    case 'fileEdit':
      return <FileEdit className={className} />;
    case 'fileCheck':
      return <FileCheck className={className} />;
    case 'bookOpen':
      return <BookOpen className={className} />;
    case 'table':
      return <Table className={className} />;
    case 'clipboardList':
      return <ClipboardList className={className} />;
    case 'checkSquare':
      return <CheckSquare className={className} />;
    case 'fileText':
      return <FileText className={className} />;
    case 'presentation':
      return <Presentation className={className} />;
    case 'messageCircle':
      return <MessageCircle className={className} />;
    case 'zap':
      return <Zap className={className} />;
    case 'compass':
      return <Compass className={className} />;
    case 'printer':
      return <Printer className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'download':
      return <Download className={className} />;
    case 'banknote':
      return <Banknote className={className} />;
    case 'plug':
      return <Plug className={className} />;
    case 'trendingDown':
      return <TrendingDown className={className} />;
    case 'mapPin':
      return <MapPin className={className} />;
    case 'shieldCheck':
      return <ShieldCheck className={className} />;
    default:
      return <CheckCircle2 className={className} />;
  }
}

export default function App() {
  const [checkoutNotice, setCheckoutNotice] = useState<{planName: string; variableName: string} | null>(
    null,
  );

  const handleCheckoutClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    url: string,
    planName: string,
    variableName: string,
  ) => {
    if (!url || url.startsWith('#')) {
      e.preventDefault();
      setCheckoutNotice({planName, variableName});
    }
  };

  const hasTestimonials = TESTIMONIALS.length > 0;

  return (
    <div className="min-h-screen bg-white text-slate-800">
      <main>
        {/* SEÇÃO 02 — PRIMEIRA DOBRA / HERO SECTION */}
        <section className="bg-white px-4 pt-8 pb-12 sm:pt-12 sm:pb-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-[#2563eb] px-4 py-1.5 text-[11px] font-extrabold tracking-wide text-white uppercase shadow-[0_6px_16px_-6px_rgba(37,99,235,0.55)] sm:text-xs">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Compra 100% segura e confiável</span>
            </div>

            <h1 className="text-[26px] font-black leading-[1.12] tracking-tight text-[#0a2e66] uppercase sm:text-[40px] md:text-[44px]">
              Eletricista, pare de fazer orçamentos no chute!
            </h1>

            <p className="mx-auto mt-3.5 max-w-xl text-[15px] leading-relaxed text-slate-600 sm:mt-4 sm:text-[17px]">
              Calcule quanto cobrar por cada serviço com uma calculadora inteligente que considera
              materiais, mão de obra, despesas e o lucro que você deseja obter.
            </p>
            <p className="mx-auto mt-2 max-w-xl text-[15px] font-bold text-[#2563eb] sm:text-[17px]">
              Tudo diretamente pelo seu celular.
            </p>

            <div className="mt-6 sm:mt-8">
              <HeroKitMockup />
            </div>

            <div className="mx-auto mt-6 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:mt-7 sm:text-[15.5px]">
              <p>
                Preencha os dados do serviço, confira quanto poderá sobrar pra você e prepare uma
                proposta profissional para enviar ao cliente pelo WhatsApp.
              </p>

              <ul className="mx-auto mt-5 inline-flex flex-col items-start gap-2.5 text-left text-[14px] font-semibold text-slate-700 sm:text-[15px]">
                {[
                  'Calculadora automática de orçamento',
                  'Modelos profissionais prontos para preencher',
                  'Guia de quanto cobrar pelos serviços',
                  'Listas de materiais e ferramentas de apoio',
                  '6 Bônus Inclusos',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col items-center">
              <a
                href={PLANS.pro.checkoutUrl}
                className="inline-flex w-full max-w-sm items-center justify-center rounded-lg bg-[#2563eb] px-6 py-4 text-center text-sm font-extrabold tracking-wide text-white uppercase shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)] transition-colors hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:w-auto sm:min-w-[330px] sm:text-[15px]"
              >
                QUERO O MEU KIT PROFISSIONAL AGORA!
              </a>
              <p className="mt-3 text-xs font-medium text-slate-500">
                Pagamento único • Acesso imediato • Garantia de 7 dias
              </p>
            </div>
          </div>
        </section>

        {/* SEÇÃO 03 — IDENTIFICAÇÃO COM AS DORES */}
        <section className="bg-[#f0f5ff] px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="text-2xl font-black tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                Você já passou por alguma dessas situações?
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
                Você sabe executar o serviço, mas será que está cobrando o suficiente por ele?
              </p>
            </div>

            <div className="card-3d-stage mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {PAIN_CARDS.map((card, idx) => (
                <Reveal key={card.id} delay={idx * 80} className="h-full">
                  <article className="card-3d group flex h-full flex-col items-center rounded-2xl border p-6 text-center">
                    <div className="card-3d-icon mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#eff6ff] to-[#dbeafe] text-[#2563eb] ring-1 ring-blue-200/80">
                      <FeatureIcon name={card.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-[16.5px] font-extrabold leading-snug text-[#0a2e66]">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-center text-[15.5px] font-extrabold leading-snug text-[#2563eb] sm:text-[17.5px]">
              E o pior é que, quando você percebe que cobrou errado, muitas vezes o serviço já está
              fechado.
            </p>
          </div>
        </section>

        {/* SEÇÃO 04 — MÉTODO 4P DO ORÇAMENTO ELÉTRICO */}
        <section className="bg-white px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
              Conheça o Método 4P do Orçamento Elétrico
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
              Um passo a passo simples para organizar a jornada do seu serviço desde a visita ao
              cliente até o envio da proposta.
            </p>

            <div className="card-3d-stage mt-8 grid grid-cols-1 gap-5 text-left sm:grid-cols-2">
              {[
                {
                  step: '01. Planejar',
                  action: 'Levantar os serviços e materiais necessários',
                  tool: 'Checklist de visita técnica',
                  icon: 'checkSquare',
                },
                {
                  step: '02. Precificar',
                  action: 'Calcular custos, despesas e lucro desejado',
                  tool: 'Calculadora inteligente',
                  icon: 'calculator',
                },
                {
                  step: '03. Preparar',
                  action: 'Organizar os valores e condições do serviço',
                  tool: 'Modelos de orçamento',
                  icon: 'fileEdit',
                },
                {
                  step: '04. Propor',
                  action: 'Apresentar a proposta ao cliente',
                  tool: 'Modelos e mensagens de WhatsApp',
                  icon: 'messageCircle',
                },
              ].map((item, idx) => (
                <Reveal key={item.step} delay={idx * 80} className="h-full">
                  <article className="card-3d group flex h-full flex-col justify-between rounded-2xl border p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-lg bg-[#0a2e66] px-3 py-1.5 text-[13px] font-black tracking-wide text-white shadow-sm sm:text-[14px]">
                          {item.step}
                        </span>
                        <div className="card-3d-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#eff6ff] to-[#dbeafe] text-[#2563eb] ring-1 ring-blue-200/80">
                          <FeatureIcon name={item.icon} className="h-5 w-5" />
                        </div>
                      </div>

                      <div className="mt-4">
                        <p className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                          O QUE VOCÊ VAI FAZER
                        </p>
                        <p className="mt-1 text-[15px] font-bold leading-snug text-slate-800">
                          {item.action}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 rounded-xl border border-[#dce6f5] bg-[#f0f5ff] px-3.5 py-2.5">
                      <p className="text-[10.5px] font-bold tracking-wider text-[#2563eb] uppercase">
                        FERRAMENTA QUE VAI TE AJUDAR
                      </p>
                      <p className="mt-0.5 text-[13.5px] font-extrabold text-[#0a2e66]">
                        {item.tool}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-xl text-[15.5px] font-extrabold leading-snug text-[#0a2e66] sm:text-[17px]">
              Quatro passos para transformar as informações da sua visita em um orçamento
              profissional.
            </p>
          </div>
        </section>

        {/* SEÇÃO 05 — DEMONSTRAÇÃO DOS ENTREGÁVEIS */}
        <section className="bg-[#f0f5ff] py-14 sm:py-16">
          <div className="mx-auto max-w-3xl px-4 text-center">
            <h2 className="text-2xl font-black tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
              Veja na prática o que você vai receber
            </h2>
            <p className="mx-auto mt-2.5 max-w-xl text-[13px] font-semibold text-[#2563eb]">
              Tudo pronto para usar no celular ou no computador
            </p>
          </div>

          <div className="mt-8">
            <GalleryMarquee />
          </div>
        </section>

        {/* SEÇÃO 07 — O QUE VEM DENTRO / PRINCIPAIS ENTREGÁVEIS */}
        <section className="bg-white px-3 py-14 sm:px-4 sm:py-16">
          <div className="mx-auto max-w-4xl rounded-2xl border border-[#dce6f5] bg-[#f7faff] p-3 shadow-xs sm:p-7">
            <div className="px-1 text-center">
              <h2 className="text-2xl font-black tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                O que vem dentro do kit?
              </h2>
              <p className="mx-auto mt-2 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
                Ferramentas para facilitar sua rotina desde a primeira conversa com o cliente até o
                envio do orçamento.
              </p>
            </div>

            <div className="card-3d-stage mt-6 space-y-5 sm:mt-7 sm:space-y-6">
              {MAIN_DELIVERABLES.map((item, idx) => {
                const isHeroDeliverable = idx < 2;
                return (
                  <Reveal key={item.id}>
                    <article
                      className={`card-3d card-3d-wide group rounded-2xl border p-5 sm:p-7 ${
                        isHeroDeliverable ? 'card-3d-featured' : ''
                      }`}
                    >
                      <div className="flex flex-col items-center text-center">
                        <div className="card-3d-icon mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-b from-[#eff6ff] to-[#dbeafe] text-[#2563eb] ring-1 ring-blue-200/80">
                          <FeatureIcon name={item.icon} className="h-5 w-5" />
                        </div>
                        <span className="inline-block max-w-full rounded-full bg-[#eff6ff] px-3.5 py-1 text-[10.5px] font-extrabold leading-snug tracking-wider text-[#2563eb] uppercase sm:text-[11px]">
                          {item.label}
                        </span>
                        <h3 className="mt-2.5 max-w-xl text-[18px] font-black leading-snug text-[#0a2e66] sm:text-[22px]">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-slate-600 sm:text-[15px]">
                          {item.description}
                        </p>
                        {item.subDescription ? (
                          <p className="mt-2 max-w-xl text-[14px] font-semibold leading-relaxed text-slate-700 sm:text-[15px]">
                            {item.subDescription}
                          </p>
                        ) : null}
                      </div>

                      {item.bullets && item.bullets.length > 0 ? (
                        <ul className="mx-auto mt-4 grid max-w-xl grid-cols-1 gap-x-6 gap-y-2 rounded-xl border border-slate-100 bg-[#f8fbff] p-4 sm:grid-cols-2">
                          {item.bullets.map((bullet) => (
                            <li
                              key={bullet}
                              className="flex items-center gap-2 text-[13px] font-semibold text-slate-700"
                            >
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {item.benefit || item.note ? (
                        <div className="mx-auto mt-4 max-w-2xl text-center">
                          {item.benefit ? (
                            <p className="rounded-xl border border-blue-100 bg-[#f0f5ff] px-4 py-2.5 text-[13.5px] font-bold text-[#0a2e66] sm:text-[14px]">
                              {item.benefit}
                            </p>
                          ) : null}
                          {item.note ? (
                            <p className="mt-2 text-[11.5px] leading-snug text-slate-500">
                              {item.note}
                            </p>
                          ) : null}
                        </div>
                      ) : null}

                      <div className="mt-5">
                        <DeliverableMockup id={item.id} />
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* SEÇÃO 08 — BÔNUS */}
        <section className="bg-white px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#2563eb] uppercase">
                <Gift className="h-3.5 w-3.5" />
                <span>Materiais complementares</span>
              </div>
              <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                Pensa que acabou? Ainda tem mais! Você ainda leva 6 bônus para te ajudar no seu dia a dia na obra
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
                Guias rápidos que te ajudam a planejar, consultar e organizar seus serviços elétricos
                com mais confiança.
              </p>
            </div>

            <div className="card-3d-stage mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {BONUS_ITEMS.map((bonus, idx) => (
                <Reveal key={bonus.id} delay={(idx % 2) * 90} className="h-full">
                  <article className="card-3d group flex h-full flex-col items-center rounded-2xl border p-5 text-center sm:p-6">
                    <div className="flex flex-col items-center">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eff6ff] px-3 py-0.5 text-[10.5px] font-extrabold tracking-wider text-[#2563eb] uppercase">
                        <Gift className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{bonus.label}</span>
                      </span>
                      <h3 className="mt-2 max-w-md text-[16px] font-extrabold leading-snug text-[#0a2e66] sm:text-[17px]">
                        {bonus.title}
                      </h3>
                    </div>
                    <div className="mt-4 w-full">
                      <BonusPreviewCard id={bonus.id} icon={bonus.icon} title={bonus.title} />
                    </div>
                    {bonus.description ? (
                      <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-slate-600 sm:text-[14px]">
                        {bonus.description}
                      </p>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>

            <div className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 rounded-xl border border-[#cfe0f5] bg-[#f0f5ff] px-4 py-3 text-center">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563eb]" aria-hidden="true" />
              <p className="text-[14px] font-extrabold text-[#0a2e66] sm:text-[15px]">
                Todos esses materiais estão incluídos no Kit Profissional, sem pagamento adicional.
              </p>
            </div>
          </div>
        </section>

        {/* SEÇÃO 09 — PROVA SOCIAL OU ANTES E DEPOIS */}
        <section className="bg-[#f0f5ff] px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl">
            {hasTestimonials ? (
              <>
                <div className="text-center">
                  <h2 className="text-2xl font-black tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                    Veja o que os eletricistas estão dizendo
                  </h2>
                </div>
                <div className="card-3d-stage mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                  {TESTIMONIALS.map((t, idx) => (
                    <Reveal key={t.id} delay={(idx % 3) * 80} className="h-full">
                      <article className="card-3d group flex h-full flex-col items-center rounded-2xl border p-6 text-center">
                        <img
                          src={t.photoUrl}
                          alt={t.name}
                          className="h-14 w-14 rounded-full object-cover ring-2 ring-blue-100 transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <p className="mt-3 text-sm font-extrabold text-[#0a2e66]">{t.name}</p>
                        <p className="text-xs text-slate-500">{t.cityState}</p>
                        {t.rating ? (
                          <div className="mt-2.5 flex justify-center gap-0.5 text-amber-400">
                            {Array.from({length: t.rating}).map((_, starIdx) => (
                              <Star key={starIdx} className="h-4 w-4 fill-current" />
                            ))}
                          </div>
                        ) : null}
                        <p className="mt-3 text-[13.5px] leading-relaxed text-slate-600">
                          “{t.quote}”
                        </p>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="text-center">
                  <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                    Qual destes dois orçamentos transmite mais confiança?
                  </h2>
                </div>

                {/* COMPARATIVO REAL NO WHATSAPP */}
                <div className="card-3d-stage mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-2">
                  {/* EXEMPLO 01 — ORÇAMENTO IMPROVISADO */}
                  <Reveal>
                    <article className="card-3d card-3d-danger overflow-hidden rounded-2xl border p-4 text-center sm:p-5">
                      <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5 text-[13px] font-extrabold text-red-700">
                        <XCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
                        <span>Orçamento improvisado</span>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                        <img
                          src="/assets/aistudio/Or_amento_para_tomadas_e_ilumina__o_2dbddd60.png"
                          alt="Print de orçamento improvisado no WhatsApp informando apenas o valor total de R$ 1.200,00 para tomadas e iluminação"
                          className="h-auto w-full object-contain"
                          loading="lazy"
                        />
                      </div>

                      <p className="mt-3.5 text-[13.5px] font-medium leading-relaxed text-slate-600">
                        Sem detalhamento dos materiais, descrição completa do serviço, prazo ou
                        condições de pagamento.
                      </p>
                    </article>
                  </Reveal>

                  {/* EXEMPLO 02 — ORÇAMENTO PROFISSIONAL */}
                  <Reveal delay={100}>
                    <article className="card-3d card-3d-featured overflow-hidden rounded-2xl border-2 p-4 text-center sm:p-5">
                      <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-[13px] font-extrabold text-emerald-700">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <span>Orçamento profissional</span>
                      </div>

                      <div className="overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm">
                        <img
                          src="/assets/aistudio/Or_amento_el_trico_enviado_no_WhatsApp_3e6700c9.png"
                          alt="Print de orçamento profissional enviado no WhatsApp com proposta detalhada em PDF"
                          className="h-auto w-full object-contain"
                          loading="lazy"
                        />
                      </div>
                    </article>
                  </Reveal>
                </div>

                <p className="mx-auto mt-7 max-w-2xl text-center text-[16px] font-black leading-snug text-[#0a2e66] sm:text-[18.5px]">
                  O mesmo serviço. O mesmo preço.{' '}
                  <span className="text-[#2563eb]">Uma apresentação completamente diferente.</span>
                </p>
              </>
            )}
          </div>
        </section>

        {/* QUEBRA DE OBJEÇÕES — SIMPLICIDADE */}
        <section className="border-b border-[#dce6f5] bg-gradient-to-b from-white to-[#f8fbff] px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                Achou que seria complicado? Não é!
              </h2>
              <p className="mx-auto mt-2.5 max-w-xl text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
                O Kit Orçamento Profissional foi pensado para a rotina do eletricista que precisa de
                praticidade, mesmo sem experiência com ferramentas digitais.
              </p>
            </div>

            <div className="card-3d-stage mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                {
                  id: 'sem-computador',
                  icon: 'smartphone',
                  title: '“Mas eu não tenho computador...”',
                  description:
                    'Nem precisa, você pode acessar os materiais, preencher seus orçamentos e compartilhar suas propostas diretamente pelo celular, inclusive durante o atendimento ao cliente.',
                },
                {
                  id: 'sem-planilhas',
                  icon: 'table',
                  title: '“Eu não sei mexer em planilhas...”',
                  description:
                    'As fórmulas já estão configuradas. Você só precisa preencher os campos indicados com as informações do serviço e conferir os resultados.',
                },
                {
                  id: 'precos-cidade',
                  icon: 'mapPin',
                  title: '“Na minha cidade os preços são diferentes...”',
                  description:
                    'Você pode personalizar os valores dos materiais, da mão de obra e das despesas conforme a realidade da sua região e de cada serviço.',
                },
                {
                  id: 'experiencia',
                  icon: 'zap',
                  title: '“Já trabalho há anos como eletricista...”',
                  description:
                    'Sua experiência continua sendo fundamental. O kit ajuda você a organizar seus conhecimentos, agilizar os cálculos e padronizar a apresentação dos seus orçamentos.',
                },
              ].map((card, idx) => (
                <Reveal key={card.id} delay={idx * 80} className="h-full">
                  <article className="card-3d group flex h-full flex-col items-center rounded-2xl border p-6 text-center">
                    <div className="card-3d-icon mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#eff6ff] to-[#dbeafe] text-[#2563eb] ring-1 ring-blue-200/80">
                      <FeatureIcon name={card.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-[16.5px] font-extrabold leading-snug text-[#0a2e66]">
                      {card.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-[14px] leading-relaxed text-slate-600">
                      {card.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <p className="mx-auto mt-8 max-w-2xl text-center text-[15.5px] font-extrabold leading-snug text-[#0a2e66] sm:text-[17px]">
              Você continua fazendo o que já sabe. Só que agora com ferramentas para facilitar a
              parte comercial do seu trabalho.
            </p>

            <div className="mt-7 flex flex-col items-center">
              <a
                href={PLANS.pro.checkoutUrl}
                className="inline-flex w-full max-w-sm items-center justify-center rounded-lg bg-[#2563eb] px-6 py-4 text-center text-sm font-extrabold tracking-wide text-white uppercase shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)] transition-colors hover:bg-[#1d4ed8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] sm:w-auto sm:min-w-[330px] sm:text-[15px]"
              >
                QUERO O MEU KIT PROFISSIONAL AGORA!
              </a>
            </div>
          </div>
        </section>

        {/* SEÇÃO 10 — OFERTA ÚNICA: KIT PROFISSIONAL */}
        <section id="planos" className="scroll-mt-6 bg-white px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-2xl">
            <div className="text-center">
              <h2 className="text-2xl font-black leading-tight tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                Tudo isso por apenas
              </h2>
              <p className="mt-2.5 text-[14.5px] font-medium text-slate-600">
                Pagamento único • Acesso imediato • Sem mensalidades
              </p>
            </div>

            <div className="card-3d-stage mx-auto mt-10 max-w-md">
              <Reveal>
                <div className="card-3d card-3d-wide pro-card-spotlight relative rounded-2xl border-2 p-6 sm:p-8">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0a2e66] px-4 py-1.5 text-[11px] font-black tracking-wider text-white uppercase shadow-[0_6px_16px_-4px_rgba(10,46,102,0.55)] ring-2 ring-white">
                      <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                      <span>{PLANS.pro.badge}</span>
                    </span>
                  </div>

                  <h3 className="mt-2 text-center text-xl font-black text-[#0a2e66] uppercase sm:text-[22px]">
                    {PLANS.pro.name}
                  </h3>
                  <div className="mt-4 text-center">
                    <div className="flex items-baseline justify-center gap-1 whitespace-nowrap text-[#0a2e66]">
                      <span className="text-xl font-bold">R$</span>
                      <span className="text-5xl font-black tracking-tight text-[#2563eb] sm:text-6xl">
                        {PLANS.pro.price}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-slate-600 uppercase">
                      {PLANS.pro.paymentType}
                    </p>
                  </div>

                  <ul className="mx-auto mt-6 max-w-sm space-y-2 rounded-xl border border-blue-100 bg-white/95 p-4">
                    {PLANS.pro.features.map((feat) => {
                      const isBonus = feat.startsWith('BÔNUS');
                      return (
                        <li
                          key={feat}
                          className={`flex items-start gap-2.5 text-[13.5px] ${
                            isBonus ? 'font-bold text-[#0a2e66]' : 'text-slate-700'
                          }`}
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isBonus ? 'text-[#2563eb]' : 'text-emerald-600'
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="mt-7">
                    <a
                      href={PLANS.pro.checkoutUrl}
                      onClick={(e) =>
                        handleCheckoutClick(
                          e,
                          PLANS.pro.checkoutUrl,
                          PLANS.pro.name,
                          'CHECKOUT_KIT_PROFISSIONAL',
                        )
                      }
                      className="cta-pulse flex w-full items-center justify-center rounded-xl bg-[#2563eb] px-5 py-4 text-center text-sm font-black tracking-wide text-white uppercase transition-colors hover:bg-[#1d4ed8]"
                    >
                      {PLANS.pro.cta}
                    </a>
                    <p className="mt-2.5 text-center text-[11.5px] font-medium text-slate-600">
                      {PLANS.pro.microcopy}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SEÇÃO 11 — COMO VOCÊ RECEBE */}
        <section className="bg-[#f0f5ff] px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h2 className="text-2xl font-black tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                Como você recebe seu kit?
              </h2>
            </div>

            <div className="card-3d-stage mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_YOU_RECEIVE_ITEMS.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 75} className="h-full">
                  <div className="card-3d group flex h-full flex-col items-center rounded-2xl border p-6 text-center">
                    <div className="card-3d-icon mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-b from-[#eff6ff] to-[#dbeafe] text-[#2563eb] ring-1 ring-blue-200/80">
                      <FeatureIcon name={item.icon} className="h-5 w-5" />
                    </div>
                    <h3 className="text-[15px] font-extrabold text-[#0a2e66]">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SEÇÃO 12 — GARANTIA */}
        <section className="bg-white px-4 py-14 sm:py-16">
          <div className="card-3d-stage mx-auto max-w-3xl">
            <Reveal>
              <div className="card-3d card-3d-wide group rounded-2xl border p-7 text-center sm:p-10">
                {/* Guarantee Seal */}
                <img
                  src="/assets/aistudio/Selo-de-Garantia-de-7-Dias-PNG-Transparente-Sem-Fundo-1_695a26c0.png"
                  alt="Selo de Garantia de 7 Dias"
                  className="mx-auto h-28 w-28 object-contain drop-shadow-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 sm:h-32 sm:w-32"
                  loading="lazy"
                />

                <h2 className="mt-5 text-2xl font-black leading-tight tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                  Teste o kit por 7 dias com tranquilidade
                </h2>

                <div className="mx-auto mt-4 max-w-xl space-y-3 text-[14.5px] leading-relaxed text-slate-600 sm:text-[15.5px]">
                  <p>
                    Abra a calculadora, simule um orçamento de um serviço que você já realizou e
                    confira como funcionam os modelos profissionais.
                  </p>
                  <p>
                    Se dentro de 7 dias você decidir que o material não atende às suas necessidades,
                    poderá solicitar o reembolso integral do valor pago.
                  </p>
                </div>

                <p className="mt-5 inline-block rounded-lg bg-blue-50 px-4 py-2.5 text-[14.5px] font-extrabold text-[#0a2e66]">
                  Você tem tempo para conhecer as ferramentas e decidir se elas fazem sentido para
                  sua rotina.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* SEÇÃO 13 — PERGUNTAS FREQUENTES */}
        <section className="bg-[#f0f5ff] px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <h2 className="text-2xl font-black tracking-tight text-[#0a2e66] uppercase sm:text-3xl">
                Perguntas frequentes
              </h2>
            </div>

            <div className="mt-8">
              <FaqAccordion />
            </div>
          </div>
        </section>

        {/* SEÇÃO 14 — CHAMADA FINAL */}
        <section className="bg-[#0a2e66] px-4 py-14 text-center text-white sm:py-16">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-black leading-tight tracking-tight uppercase sm:text-3xl">
              Seu próximo orçamento pode ser muito mais profissional
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-blue-100">
              Tenha em mãos as ferramentas para calcular seus custos, organizar seus preços e
              apresentar propostas com mais confiança aos seus clientes.
            </p>
            <div className="mt-7">
              <a
                href={PLANS.pro.checkoutUrl}
                className="inline-flex w-full max-w-sm items-center justify-center rounded-lg bg-[#2563eb] px-6 py-4 text-center text-sm font-extrabold tracking-wide text-white uppercase shadow-[0_8px_24px_-6px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#1d4ed8] sm:w-auto sm:min-w-[360px]"
              >
                QUERO O MEU KIT PROFISSIONAL AGORA!
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* SEÇÃO 15 — RODAPÉ */}
      <footer className="bg-[#07214a] px-4 py-8 text-center text-blue-100">
        <div className="mx-auto max-w-4xl space-y-3">
          <p className="text-sm font-extrabold text-white">{FOOTER_CONFIG.productName}</p>

          {(FOOTER_CONFIG.privacyPolicyUrl ||
            FOOTER_CONFIG.termsOfUseUrl ||
            FOOTER_CONFIG.contactUrl ||
            FOOTER_CONFIG.supportUrl) && (
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-blue-200">
              {FOOTER_CONFIG.privacyPolicyUrl ? (
                <a
                  href={FOOTER_CONFIG.privacyPolicyUrl}
                  className="underline-offset-2 hover:text-white hover:underline"
                >
                  Política de privacidade
                </a>
              ) : null}
              {FOOTER_CONFIG.termsOfUseUrl ? (
                <a
                  href={FOOTER_CONFIG.termsOfUseUrl}
                  className="underline-offset-2 hover:text-white hover:underline"
                >
                  Termos de uso
                </a>
              ) : null}
              {FOOTER_CONFIG.contactUrl ? (
                <a
                  href={FOOTER_CONFIG.contactUrl}
                  className="underline-offset-2 hover:text-white hover:underline"
                >
                  {FOOTER_CONFIG.contactLabel || 'Contato'}
                </a>
              ) : null}
              {FOOTER_CONFIG.supportUrl ? (
                <a
                  href={FOOTER_CONFIG.supportUrl}
                  className="underline-offset-2 hover:text-white hover:underline"
                >
                  {FOOTER_CONFIG.supportLabel || 'Suporte'}
                </a>
              ) : null}
            </div>
          )}

          {FOOTER_CONFIG.responsibleParty ? (
            <p className="text-xs text-blue-200">{FOOTER_CONFIG.responsibleParty}</p>
          ) : null}

          <p className="text-[11.5px] text-blue-300/80">{FOOTER_CONFIG.copyrightText}</p>
        </div>
      </footer>

      {/* Aviso discreto apenas quando o link de checkout ainda não foi preenchido */}
      {checkoutNotice ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-notice-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4"
          onClick={() => setCheckoutNotice(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <h3 id="checkout-notice-title" className="text-lg font-black text-[#0a2e66]">
                Link de checkout pendente
              </h3>
              <button
                type="button"
                aria-label="Fechar aviso"
                onClick={() => setCheckoutNotice(null)}
                className="cursor-pointer rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Para ativar a compra do <strong>{checkoutNotice.planName}</strong>, informe a URL real
              de pagamento na variável{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-[#0a2e66]">
                {checkoutNotice.variableName}
              </code>{' '}
              dentro de{' '}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs text-slate-700">
                src/config/offer.ts
              </code>
              .
            </p>
            <button
              type="button"
              onClick={() => setCheckoutNotice(null)}
              className="mt-5 w-full cursor-pointer rounded-lg bg-[#2563eb] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1d4ed8]"
            >
              Entendi
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
