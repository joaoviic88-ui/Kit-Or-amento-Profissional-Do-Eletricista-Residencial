import {useState} from 'react';
import {Calculator, Smartphone} from 'lucide-react';

interface PresetService {
  id: string;
  label: string;
  materials: number;
  labor: number;
  travel: number;
  expenses: number;
  marginPercent: number;
}

const PRESET_SERVICES: PresetService[] = [
  {
    id: 'chuveiro',
    label: 'Chuveiro + Disjuntor',
    materials: 185,
    labor: 220,
    travel: 35,
    expenses: 20,
    marginPercent: 20,
  },
  {
    id: 'tomadas',
    label: '8 Tomadas + Iluminação',
    materials: 340,
    labor: 480,
    travel: 45,
    expenses: 35,
    marginPercent: 25,
  },
  {
    id: 'quadro',
    label: 'Quadro Elétrico',
    materials: 690,
    labor: 850,
    travel: 60,
    expenses: 50,
    marginPercent: 25,
  },
];

function formatBRL(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function InteractiveCalculatorPreview() {
  const [activeId, setActiveId] = useState<string>('chuveiro');
  const service = PRESET_SERVICES.find((s) => s.id === activeId) ?? PRESET_SERVICES[0];

  const baseCost = service.materials + service.labor + service.travel + service.expenses;
  const marginValue = Math.round(baseCost * (service.marginPercent / 100));
  const total = baseCost + marginValue;

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4 rounded-xl border border-slate-200 bg-[#f7faff] p-3 sm:flex-row sm:items-stretch sm:gap-5 sm:p-6">
      {/* Smartphone frame displaying the calculator */}
      <div className="mx-auto w-full max-w-[248px] shrink-0 rounded-[26px] border-[5px] border-[#0f172a] bg-white p-2.5 shadow-lg sm:p-3">
        <div className="mx-auto mb-2.5 h-1.5 w-14 rounded-full bg-slate-200" />
        <div className="flex items-center justify-between gap-1.5 rounded-lg bg-[#0a2e66] px-2.5 py-2 text-white">
          <div className="flex min-w-0 items-center gap-1.5">
            <Calculator className="h-3.5 w-3.5 shrink-0 text-blue-200" />
            <span className="truncate text-[10.5px] font-bold tracking-tight">
              Calculadora de Orçamento
            </span>
          </div>
          <span className="shrink-0 rounded bg-blue-500/30 px-1.5 py-0.5 text-[8.5px] font-semibold uppercase">
            Celular
          </span>
        </div>

        <div className="mt-2.5 space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between gap-2 rounded-md bg-slate-50 px-2.5 py-1.5">
            <span className="text-slate-600">Materiais</span>
            <span className="whitespace-nowrap font-bold text-slate-800">
              {formatBRL(service.materials)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-md bg-slate-50 px-2.5 py-1.5">
            <span className="text-slate-600">Mão de obra</span>
            <span className="whitespace-nowrap font-bold text-slate-800">
              {formatBRL(service.labor)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-md bg-slate-50 px-2.5 py-1.5">
            <span className="text-slate-600">Deslocamento</span>
            <span className="whitespace-nowrap font-bold text-slate-800">
              {formatBRL(service.travel)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-md bg-slate-50 px-2.5 py-1.5">
            <span className="text-slate-600">Despesas extras</span>
            <span className="whitespace-nowrap font-bold text-slate-800">
              {formatBRL(service.expenses)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-md bg-blue-50 px-2.5 py-1.5">
            <span className="font-medium text-[#0a2e66]">
              Margem ({service.marginPercent}%)
            </span>
            <span className="whitespace-nowrap font-bold text-[#2563eb]">
              {formatBRL(marginValue)}
            </span>
          </div>
        </div>

        <div className="mt-2.5 rounded-lg bg-[#2563eb] px-3 py-2 text-center text-white">
          <p className="text-[9px] font-semibold tracking-wide text-blue-100 uppercase">
            Preço final sugerido
          </p>
          <p className="whitespace-nowrap text-lg font-extrabold leading-tight">
            {formatBRL(total)}
          </p>
        </div>
      </div>

      {/* Right side: service switcher & spreadsheet summary */}
      <div className="flex w-full min-w-0 flex-1 flex-col justify-between gap-3 text-left">
        <div>
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-[#2563eb] uppercase">
            <Smartphone className="h-3.5 w-3.5 shrink-0" />
            <span>Exemplo ilustrativo — toque para testar</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_SERVICES.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'border-[#2563eb] bg-[#2563eb] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mini spreadsheet breakdown */}
        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[9.5px] font-bold text-slate-500 uppercase sm:px-3 sm:text-[10px]">
            <span className="col-span-5">Item</span>
            <span className="col-span-3 text-center">Tipo</span>
            <span className="col-span-4 text-right">Valor</span>
          </div>
          <div className="divide-y divide-slate-100 text-[10.5px] sm:text-[11px]">
            <div className="grid grid-cols-12 items-center px-2.5 py-1.5 sm:px-3">
              <span className="col-span-5 truncate font-medium text-slate-700">Subtotal custos</span>
              <span className="col-span-3 text-center text-slate-500">Custos</span>
              <span className="col-span-4 whitespace-nowrap text-right font-semibold text-slate-800">
                {formatBRL(baseCost)}
              </span>
            </div>
            <div className="grid grid-cols-12 items-center px-2.5 py-1.5 sm:px-3">
              <span className="col-span-5 truncate font-medium text-slate-700">Margem aplicada</span>
              <span className="col-span-3 text-center font-medium text-[#2563eb]">
                {service.marginPercent}%
              </span>
              <span className="col-span-4 whitespace-nowrap text-right font-semibold text-[#2563eb]">
                +{formatBRL(marginValue)}
              </span>
            </div>
            <div className="grid grid-cols-12 items-center bg-blue-50/70 px-2.5 py-2 font-bold text-[#0a2e66] sm:px-3">
              <span className="col-span-5">Total cliente</span>
              <span className="col-span-3 text-center">—</span>
              <span className="col-span-4 whitespace-nowrap text-right">{formatBRL(total)}</span>
            </div>
          </div>
        </div>

        <p className="text-[11px] leading-snug text-slate-500">
          Valores fictícios apenas para demonstração. Você preenche com os seus custos e preços reais.
        </p>
      </div>
    </div>
  );
}
