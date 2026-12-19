import React, { useMemo, useState } from 'react';
import {
  Car,
  Bike,
  Calculator,
  Map as MapIcon,
  Compass,
  Fuel,
  FileCheck2,
  Snowflake,
  RotateCcw,
  PiggyBank,
  Route,
  Calendar,
} from 'lucide-react';
import { MAIN_DESTINATIONS } from './data/expeditionData';
import { calculateExpedition, formatBRL, formatDateBR } from './utils/calculator';
import SimulatorPanel from './components/SimulatorPanel';
import ExpeditionMap from './components/ExpeditionMap';
import DestinationsGallery from './components/DestinationsGallery';
import VehiclesFuelPanel from './components/VehiclesFuelPanel';
import DocsConnectivityPanel from './components/DocsConnectivityPanel';

const INITIAL_CONFIG = {
  vehicleMode: 'car', // 'car' | 'motos'
  scenarioId: 'complete_6', // 'complete_6' | 'classic_5' | 'direct_fast'
  kmPerDay: 900,
  foxKmPerLiter: 11,
  mt03KmPerLiter: 20,
  mirageKmPerLiter: 22,
  foxOilPrice: 60,
  motulOilPrice: 80,
  includeMiragePurchase: false,
  miragePurchasePrice: 12000,
  stayDays: {
    paraguai: MAIN_DESTINATIONS.paraguai.defaultDays,
    uruguai: MAIN_DESTINATIONS.uruguai.defaultDays,
    bariloche: MAIN_DESTINATIONS.bariloche.defaultDays,
    chile: MAIN_DESTINATIONS.chile.defaultDays,
    bolivia: MAIN_DESTINATIONS.bolivia.defaultDays,
  },
  mainLodgingPrices: {
    paraguai: MAIN_DESTINATIONS.paraguai.defaultLodgingPerNight,
    uruguai: MAIN_DESTINATIONS.uruguai.defaultLodgingPerNight,
    bariloche: MAIN_DESTINATIONS.bariloche.defaultLodgingPerNight,
    chile: MAIN_DESTINATIONS.chile.defaultLodgingPerNight,
    bolivia: MAIN_DESTINATIONS.bolivia.defaultLodgingPerNight,
  },
  mainMealPrices: {
    paraguai: MAIN_DESTINATIONS.paraguai.defaultSpecialMealCasal,
    uruguai: MAIN_DESTINATIONS.uruguai.defaultSpecialMealCasal,
    bariloche: MAIN_DESTINATIONS.bariloche.defaultSpecialMealCasal,
    chile: MAIN_DESTINATIONS.chile.defaultSpecialMealCasal,
    bolivia: MAIN_DESTINATIONS.bolivia.defaultSpecialMealCasal,
  },
  transitHotelPrice: 120,
  carSleepNights: 4,
  pfPricePerPerson: 25,
  cookingMode: 'lunch_only', // 'never' | 'lunch_only' | 'both_road' | 'custom'
  customCookedMeals: 10,
  cookedMealCostCasal: 22,
  includeStoveKitCost: true,
  useUruguayFerry: false,
  includeActivitiesBudget: true,
  useStarlink: true,
  includeStarlinkHardware: true,
  starlinkHardwarePrice: 1199,
  starlinkPlan: 'unlimited', // 'unlimited' | 'roam100'
  mobilePlanId: 'esim_airalo',
  mobileLinesCount: 1,
  safetyReservePercent: 18,
  applyInflation: true,
  annualInflationRate: 4.5,
  targetYear: 2028,
};

function enforceMax30Days(candidate, prev) {
  let next = {
    ...candidate,
    stayDays: { ...candidate.stayDays },
  };
  let result = calculateExpedition(next);
  if (result.totalTripDays <= 30) {
    return { config: next, notice: null };
  }

  // Se o usuário tentou aumentar os dias de alguma cidade e passou de 30, bloqueia no teto exato de 30 dias
  const increasedStop = Object.keys(next.stayDays).find(
    (k) => (next.stayDays[k] || 0) > (prev.stayDays[k] || 0)
  );
  if (increasedStop) {
    const excess = result.totalTripDays - 30;
    next.stayDays[increasedStop] = Math.max(
      MAIN_DESTINATIONS[increasedStop].minDays,
      next.stayDays[increasedStop] - excess
    );
    return {
      config: next,
      notice: 'Limite máximo de 30 dias atingido: reduza dias em outra cidade ou aumente o km/dia para adicionar mais dias aqui.',
    };
  }

  // Caso tenha reduzido km/dia ou mudado para rota mais longa: ajusta paradas secundárias automaticamente para caber em 30 dias
  const trimOrder = ['paraguai', 'chile', 'uruguai', 'bolivia', 'bariloche'];
  for (const stopId of trimOrder) {
    if (!result.scenario.activeMainStops.includes(stopId)) continue;
    const minAllowed = stopId === 'bariloche' ? 3 : 0;
    while (result.totalTripDays > 30 && next.stayDays[stopId] > minAllowed) {
      next.stayDays[stopId] -= 1;
      result = calculateExpedition(next);
    }
    if (result.totalTripDays <= 30) break;
  }

  // Se mesmo assim ainda passar de 30 dias (ex: km/dia muito baixo), eleva km/dia ao mínimo necessário para fechar em 30 dias
  if (result.totalTripDays > 30) {
    while (result.totalTripDays > 30 && next.kmPerDay < 1000) {
      next.kmPerDay = Math.min(1000, next.kmPerDay + 25);
      result = calculateExpedition(next);
    }
  }

  return {
    config: next,
    notice: `Trava de 30 dias aplicada: ajustamos automaticamente paradas/ritmo (${next.kmPerDay} km/dia) para não ultrapassar suas férias de 30 dias.`,
  };
}

export default function App() {
  const [config, setConfigRaw] = useState(INITIAL_CONFIG);
  const [capNotice, setCapNotice] = useState(null);
  const [activeTab, setActiveTab] = useState('simulator');
  const [highlightedDest, setHighlightedDest] = useState(null);

  const setConfig = (updater) => {
    setConfigRaw((prev) => {
      const candidate = typeof updater === 'function' ? updater(prev) : updater;
      const { config: safeConfig, notice } = enforceMax30Days(candidate, prev);
      setCapNotice(notice);
      return safeConfig;
    });
  };

  const calc = useMemo(() => calculateExpedition(config), [config]);

  const handleSelectDestinationFromMap = (destId) => {
    setHighlightedDest(destId);
    setActiveTab('destinations');
    setTimeout(() => {
      const el = document.getElementById(`dest-card-${destId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);
  };

  const tabs = [
    { id: 'simulator', label: 'Simulador & Custos', icon: Calculator },
    { id: 'map', label: 'Mapa HD & Paradas', icon: MapIcon },
    { id: 'destinations', label: 'Destinos & Cultura', icon: Compass },
    { id: 'vehicles', label: 'Veículos, Óleo & Gasolina', icon: Fuel },
    { id: 'docs', label: 'Docs, Starlink & Dicas', icon: FileCheck2 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Sticky Header com Seletor de Veículo e Resumo Ao Vivo */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Marca */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sky-600 to-indigo-700 text-white flex items-center justify-center shadow-sm">
                <Snowflake className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 leading-tight">
                  Expedição Teresina → Bariloche
                </h1>
                <p className="text-[11px] text-slate-500 font-medium">
                  Planejador Interativo • Temporada de Neve (Agosto {config.targetYear})
                </p>
              </div>
            </div>

            {/* Seletor Principal Carro vs 2 Motos */}
            <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl border border-slate-200">
              <button
                onClick={() => setConfig((p) => ({ ...p, vehicleMode: 'car' }))}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer ${
                  config.vehicleMode === 'car'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Car className="w-4 h-4" />
                <span>VW Fox 1.6</span>
              </button>
              <button
                onClick={() => setConfig((p) => ({ ...p, vehicleMode: 'motos' }))}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 cursor-pointer ${
                  config.vehicleMode === 'motos'
                    ? 'bg-rose-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Bike className="w-4 h-4" />
                <span>2 Motos (MT-03 + Mirage)</span>
              </button>
            </div>

            {/* Pílulas Ao Vivo de Total e Dias */}
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:block text-right">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Total Projetado ({config.targetYear})
                </div>
                <div className="text-base font-extrabold text-slate-900 leading-tight">
                  {formatBRL(calc.grandTotalProjected)}
                </div>
              </div>
              <div
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border ${
                  calc.exceeds30Days
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                }`}
              >
                {calc.totalTripDays}d / 30d
              </div>
              <button
                onClick={() => setConfig(INITIAL_CONFIG)}
                title="Restaurar valores padrão"
                className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Abas de Navegação */}
          <nav className="flex items-center gap-1.5 mt-3 overflow-x-auto pb-0.5">
            {tabs.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Faixa KPI Compacta */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
              <Route className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Distância Total</div>
              <div className="text-base font-extrabold text-slate-900">
                {calc.grandTotalKm.toLocaleString('pt-BR')} km
              </div>
              <div className="text-[10.5px] text-slate-500">
                {calc.fuelStops.length} paradas abastecimento
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">Saída Sugerida</div>
              <div className="text-base font-extrabold text-slate-900">
                {formatDateBR(calc.suggestedDepartureDate)}
              </div>
              <div className="text-[10.5px] text-slate-500">
                Chega Bariloche em 15/Ago
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
              <Fuel className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">
                Combustível ({config.vehicleMode === 'car' ? 'Fox' : '2 Motos'})
              </div>
              <div className="text-base font-extrabold text-slate-900">
                {formatBRL(calc.fuelSummary.activeCost)}
              </div>
              <div className="text-[10.5px] text-slate-500">
                {Math.round(calc.fuelSummary.activeLiters)} litros • {calc.oilStops.length} troca(s) óleo
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <PiggyBank className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-slate-500">
                Meta Mensal (CDI)
              </div>
              <div className="text-base font-extrabold text-emerald-700">
                {formatBRL(calc.monthlySaveWithCDI)}/mês
              </div>
              <div className="text-[10.5px] text-slate-500">
                por {calc.monthsUntilTrip} meses até {config.targetYear}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 flex-1">
        {capNotice && (
          <div className="mb-4 px-4 py-2.5 rounded-2xl bg-sky-50 border border-sky-200 text-xs font-semibold text-sky-900 flex items-center justify-between gap-3">
            <span>⏱️ {capNotice}</span>
            <button
              onClick={() => setCapNotice(null)}
              className="text-sky-700 hover:text-sky-950 font-bold cursor-pointer"
            >
              OK
            </button>
          </div>
        )}
        {activeTab === 'simulator' && (
          <SimulatorPanel calc={calc} config={config} setConfig={setConfig} />
        )}
        {activeTab === 'map' && (
          <ExpeditionMap
            calc={calc}
            config={config}
            onSelectDestination={handleSelectDestinationFromMap}
          />
        )}
        {activeTab === 'destinations' && (
          <DestinationsGallery
            calc={calc}
            config={config}
            setConfig={setConfig}
            highlightedDest={highlightedDest}
          />
        )}
        {activeTab === 'vehicles' && (
          <VehiclesFuelPanel calc={calc} config={config} setConfig={setConfig} />
        )}
        {activeTab === 'docs' && (
          <DocsConnectivityPanel calc={calc} config={config} />
        )}
      </main>

      {/* Rodapé */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            Planejador Interativo <strong>Teresina → Bariloche</strong> • Base de preços reais (ANP Dez/2026, Global Petrol Prices, Starlink 2026, USD = R$ 5,68).
          </span>
          <span>Todos os filtros são editáveis em tempo real conforme seus planos.</span>
        </div>
      </footer>
    </div>
  );
}
