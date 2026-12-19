import React, { useEffect, useState } from 'react';
import {
  FileCheck2,
  Wifi,
  CreditCard,
  Languages,
  CheckSquare,
  Square,
  ShieldAlert,
  Radio,
} from 'lucide-react';
import {
  CONNECTIVITY_OPTIONS,
  DOCUMENTATION_CHECKLIST,
  MONEY_AND_LANGUAGE_TIPS,
} from '../data/expeditionData';
import { formatBRL } from '../utils/calculator';

export default function DocsConnectivityPanel({ calc, config }) {
  const [checkedItems, setCheckedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('bariloche_checklist_v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('bariloche_checklist_v1', JSON.stringify(checkedItems));
    } catch {
      // ignore storage errors
    }
  }, [checkedItems]);

  const toggleCheck = (id) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const vehicleCount = config.vehicleMode === 'car' ? 1 : 2;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* 1. Checklist Interativo de Documentação, Seguros e Fronteiras */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-sky-600" />
              Checklist Interativo de Documentos, Seguros & Fronteiras
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Marque os itens conforme for preparando — seu progresso fica salvo automaticamente no navegador.
            </p>
          </div>
          <div className="px-4 py-2 rounded-2xl bg-sky-50 border border-sky-200 text-xs font-bold text-sky-900">
            Seguros + Kits + Pedágios: <span className="text-sm font-extrabold">{formatBRL(calc.docsAndRoadFeesCost)}</span>
          </div>
        </div>

        <div className="space-y-5">
          {DOCUMENTATION_CHECKLIST.map((group) => {
            const visibleItems = group.items.filter((item) => {
              if (item.mode && item.mode !== config.vehicleMode) return false;
              if (item.required === 'chile' && !calc.includeChile) return false;
              if (item.required === 'bolivia' && !calc.scenario.hasBolivia) return false;
              return true;
            });

            if (!visibleItems.length) return null;

            return (
              <div key={group.category} className="space-y-2.5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  {group.category}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {visibleItems.map((item) => {
                    const isChecked = !!checkedItems[item.id];
                    let displayCost = 0;
                    if (item.costPerVehicle) displayCost = item.costPerVehicle * vehicleCount;
                    else if (item.costCar && config.vehicleMode === 'car') displayCost = item.costCar;
                    else if (item.costMoto && config.vehicleMode === 'motos') displayCost = item.costMoto;
                    else if (item.cost) displayCost = item.cost;

                    return (
                      <button
                        key={item.id}
                        onClick={() => toggleCheck(item.id)}
                        className={`text-left p-4 rounded-2xl border transition flex items-start gap-3 cursor-pointer ${
                          isChecked
                            ? 'bg-emerald-50/60 border-emerald-300'
                            : 'bg-slate-50/70 border-slate-200 hover:border-sky-300'
                        }`}
                      >
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                        )}
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-xs font-bold ${
                                isChecked ? 'line-through text-emerald-900' : 'text-slate-900'
                              }`}
                            >
                              {item.title}
                            </span>
                            <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 shrink-0">
                              {displayCost === 0 ? 'Grátis' : formatBRL(displayCost)}
                            </span>
                          </div>
                          <p className="text-[11.5px] text-slate-600 mt-1.5 leading-snug">{item.note}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Comparativo Detalhado de Internet: Starlink Mini vs eSIM vs Pós-Pago */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <Wifi className="w-5 h-5 text-emerald-600" />
            Starlink Mini, eSIM Internacional & Pós-Pago Brasileiro (Dados 2026)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Entenda exatamente onde funciona, quanto custa e se compensa pagar apenas 1 mês da Starlink.
          </p>
        </div>

        {/* Destaque Starlink Mini */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200 space-y-2">
          <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-950">
            <Radio className="w-4 h-4 text-emerald-600" />
            Starlink Mini na Prática (Carro ou Baú da Moto)
          </div>
          <p className="text-xs text-slate-700 leading-relaxed">
            {CONNECTIVITY_OPTIONS.starlink.coverageSummary}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 pt-2 text-xs">
            <div className="bg-white/90 rounded-xl p-3 border border-emerald-100">
              <div className="font-bold text-slate-900">1. Dá para pagar só 1 mês?</div>
              <p className="text-[11px] text-slate-600 mt-1">
                <strong>Sim!</strong> Os planos Viagem são mensais sem fidelidade. Você ativa no dia da saída e pausa assim que voltar a Teresina.
              </p>
            </div>
            <div className="bg-white/90 rounded-xl p-3 border border-emerald-100">
              <div className="font-bold text-slate-900">2. Qual plano usar nas fronteiras?</div>
              <p className="text-[11px] text-slate-600 mt-1">
                Prefira o <strong>Viagem Ilimitado (R$ 619/mês)</strong>, que garante roaming internacional oficial em movimento. O Viagem 100 GB (R$ 339) tem restrições geográficas mais rígidas.
              </p>
            </div>
            <div className="bg-white/90 rounded-xl p-3 border border-emerald-100">
              <div className="font-bold text-slate-900">3. Adaptação no Baú da Moto</div>
              <p className="text-[11px] text-slate-600 mt-1">
                A Starlink Mini tem IP67 (resiste a chuva/poeira) e mede ~30×26 cm. Use suporte de engate rápido no topo do baú + ligação pós-chave ou power bank 12V/USB-C PD 100W para não zerar a bateria da moto.
              </p>
            </div>
          </div>
        </div>

        {/* Tabela de Planos Móveis */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 rounded-tl-xl">Opção de Conectividade</th>
                <th className="py-2.5 px-3">Preço Estimado (2026)</th>
                <th className="py-2.5 px-3">Cobertura</th>
                <th className="py-2.5 px-3 rounded-tr-xl">Observação Prática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {CONNECTIVITY_OPTIONS.mobilePlans
                .filter((p) => p.id !== 'none')
                .map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3 font-bold text-slate-900">{p.name}</td>
                    <td className="py-3 px-3 font-extrabold text-sky-700 whitespace-nowrap">
                      {p.pricePerLine === 0 ? 'Incluso (R$ 0 extra)' : `${formatBRL(p.pricePerLine)} / linha`}
                    </td>
                    <td className="py-3 px-3 text-slate-700">{p.coverage}</td>
                    <td className="py-3 px-3 text-slate-600">{p.details}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Cartões, Dinheiro Vivo, Idioma & Fone Tradutor */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-indigo-600" />
            Cartões Internacionais & Dinheiro Vivo
          </h3>
          <div className="space-y-2.5">
            {MONEY_AND_LANGUAGE_TIPS.cards.map((tip) => (
              <div key={tip.title} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-xs font-bold text-slate-900">{tip.title}</div>
                <p className="text-[11.5px] text-slate-600 mt-1 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-3">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Languages className="w-5 h-5 text-amber-600" />
            Idioma (Fone Tradutor), Apps Offline & Regras
          </h3>
          <div className="space-y-2.5">
            {MONEY_AND_LANGUAGE_TIPS.language.map((tip) => (
              <div key={tip.title} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div className="text-xs font-bold text-slate-900">{tip.title}</div>
                <p className="text-[11.5px] text-slate-600 mt-1 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
            <div className="p-3 rounded-2xl bg-red-50 border border-red-100 flex items-start gap-2 text-[11.5px] text-red-900">
              <ShieldAlert className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>
                <strong>Leis de Trânsito Rígidas:</strong> Farol baixo aceso 24h (não confie só no DRL), Álcool ZERO na Argentina/Uruguai/Chile e proibido entrar com frutas, verduras ou queijos frescos no Chile (SAG) e Patagônia.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
