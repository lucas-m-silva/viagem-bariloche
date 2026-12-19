import React from 'react';
import {
  Route,
  Gauge,
  CalendarDays,
  BedDouble,
  Utensils,
  Flame,
  Wifi,
  ShieldCheck,
  TrendingUp,
  PiggyBank,
  Snowflake,
  AlertTriangle,
  Car,
  Bike,
  Ship,
  Sparkles,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {
  CONNECTIVITY_OPTIONS,
  MAIN_DESTINATIONS,
  ROUTE_SCENARIOS,
} from '../data/expeditionData';
import { formatBRL, formatDateBR } from '../utils/calculator';

export default function SimulatorPanel({ calc, config, setConfig }) {
  const update = (patch) => setConfig((prev) => ({ ...prev, ...patch }));

  const breakdownItems = [
    {
      label:
        config.vehicleMode === 'car'
          ? `Combustível Fox (${Math.round(calc.fuelSummary.foxLiters)} L)`
          : `Combustível 2 Motos (${Math.round(calc.fuelSummary.mt03Liters)} L + ${Math.round(calc.fuelSummary.mirageLiters)} L)`,
      value: calc.fuelSummary.activeCost,
      color: 'bg-sky-500',
    },
    {
      label: `Trocas de Óleo (${calc.oilStops.length} na estrada) + Revisão Pré`,
      value: calc.oilSummary.activeTotalMaintenance,
      color: 'bg-amber-500',
    },
    {
      label: `Hospedagem (${calc.paidTransitNights} estrada + ${calc.totalMainStayDays} principais)`,
      value: calc.totalLodgingCost,
      color: 'bg-indigo-500',
    },
    {
      label: `Alimentação (${calc.cookedRoadMeals} cozinhando + restaurantes/PF)`,
      value: calc.totalFoodCost,
      color: 'bg-orange-500',
    },
    {
      label: 'Conectividade (Starlink / eSIM / Pós)',
      value: calc.connectivityCost,
      color: 'bg-emerald-500',
    },
    {
      label: 'Seguros (Carta Verde, SOAPEX, Saúde), Pedágios & Kits',
      value: calc.docsAndRoadFeesCost,
      color: 'bg-rose-500',
    },
    ...(calc.activitiesCost > 0
      ? [{ label: 'Passeios (Esqui Cerro Catedral / Salar 4x4 / Chile)', value: calc.activitiesCost, color: 'bg-cyan-500' }]
      : []),
    ...(calc.miragePurchaseCost > 0
      ? [{ label: 'Aquisição da 2ª Moto (Kasinski Mirage 250)', value: calc.miragePurchaseCost, color: 'bg-violet-600' }]
      : []),
  ];

  const maxBreakdown = Math.max(...breakdownItems.map((i) => i.value), 1);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 animate-fade-up">
      {/* Coluna principal de controles */}
      <div className="xl:col-span-8 space-y-5">
        {/* Banner Temporada Ideal de Neve & Data de Saída Calculada */}
        <div className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-3xl p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full">
                <Snowflake className="w-3.5 h-3.5" /> Janela Ideal de Neve (Sem Excesso de Nevasca)
              </div>
              <h2 className="text-xl font-extrabold">
                Chegada em Bariloche: {formatDateBR(calc.targetArrivalDate)}
              </h2>
              <p className="text-xs text-sky-100 max-w-2xl leading-relaxed">
                A <strong>2ª quinzena de agosto</strong> combina base consolidada de neve para esquiar no Cerro Catedral com menos tempestades/bloqueios e casas mais baratas que julho. No seu ritmo de{' '}
                <strong>{config.kmPerDay} km/dia</strong>, você deve sair de Teresina em{' '}
                <strong className="underline decoration-amber-300">{formatDateBR(calc.suggestedDepartureDate)}</strong> e voltar em{' '}
                <strong>{formatDateBR(calc.suggestedReturnDate)}</strong>.
              </p>
            </div>
            <div className="px-4 py-3 rounded-2xl text-center shrink-0 border bg-white/15 border-white/25">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-sky-100">
                Limite Rígido (Férias)
              </div>
              <div className="text-2xl font-extrabold">
                {calc.totalTripDays} <span className="text-sm font-semibold">/ 30 dias</span>
              </div>
              <div className="text-[11px] text-sky-100">
                {calc.totalDrivingDays}d estrada + {calc.totalMainStayDays}d destinos
                {calc.remainingVacationDays > 0 ? ` • ${calc.remainingVacationDays}d livres` : ' • teto 30d'}
              </div>
            </div>
          </div>
        </div>

        {/* 1. Cenário de Rota & Quilometragem Diária */}
        <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <Route className="w-5 h-5 text-sky-600" />
              1. Cenário de Rota & Ritmo Diário
            </h3>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700">
              {calc.grandTotalKm.toLocaleString('pt-BR')} km totais
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {Object.values(ROUTE_SCENARIOS).map((sc) => {
              const selected = config.scenarioId === sc.id;
              return (
                <button
                  key={sc.id}
                  onClick={() => update({ scenarioId: sc.id })}
                  className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                    selected
                      ? 'border-sky-600 bg-sky-50/50 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900">{sc.name}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        selected ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {sc.badge}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-slate-600 mt-2 leading-snug">{sc.description}</p>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {sc.countries.map((c) => (
                      <span key={c} className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700">
                        {c}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Slider km/dia */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-sky-600" />
                <span className="text-sm font-bold text-slate-900">
                  Média de deslocamento por dia:
                </span>
                <span className="text-base font-extrabold text-sky-700">
                  {config.kmPerDay} km/dia
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[300, 500, 700, 800, 1000].map((v) => (
                  <button
                    key={v}
                    onClick={() => update({ kmPerDay: v })}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                      config.kmPerDay === v
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {v} km
                  </button>
                ))}
              </div>
            </div>
            <input
              type="range"
              min={200}
              max={1000}
              step={25}
              value={config.kmPerDay}
              onChange={(e) => update({ kmPerDay: Number(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-[11px] text-slate-500">
              <span>200 km/dia (passeio lento)</span>
              <span>Ida: <strong>{calc.outboundDrivingDays}d</strong> • Volta: <strong>{calc.returnDrivingDays}d</strong></span>
              <span>1.000 km/dia (tiro longo)</span>
            </div>
          </div>

          {/* Opções Extras de Rota: Balsa Uruguai + Passeios Neve/Salar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {calc.scenario.hasUruguay && (
              <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 hover:border-sky-300 cursor-pointer bg-white transition">
                <input
                  type="checkbox"
                  checked={config.useUruguayFerry}
                  onChange={(e) => update({ useUruguayFerry: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-sky-600"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Ship className="w-4 h-4 text-sky-600" /> Balsa Colônia (UY) → Buenos Aires (AR)
                  </div>
                  <p className="text-slate-500 mt-0.5">
                    Economiza ~370 km de estrada ({config.vehicleMode === 'car' ? '+R$ 1.150 carro' : '+R$ 900 duas motos'}). Desmarque para ir pela ponte Fray Bentos.
                  </p>
                </div>
              </label>
            )}

            <label className="flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200 hover:border-sky-300 cursor-pointer bg-white transition">
              <input
                type="checkbox"
                checked={config.includeActivitiesBudget}
                onChange={(e) => update({ includeActivitiesBudget: e.target.checked })}
                className="mt-1 w-4 h-4 accent-sky-600"
              />
              <div className="text-xs">
                <div className="font-bold text-slate-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" /> Incluir Passeios (Esqui + Salar 4x4)
                </div>
                <p className="text-slate-500 mt-0.5">
                  Estima aluguel de roupa/esqui + passe Cerro Catedral, teleférico e tour 4x4 no Salar de Uyuni ({formatBRL(calc.activitiesCost)}).
                </p>
              </div>
            </label>
          </div>
        </section>

        {/* 2. Dias em cada Cidade Principal */}
        <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-violet-600" />
              2. Dias nas Cidades Principais (Personalizável)
            </h3>
            <span className="text-xs font-semibold text-slate-500">
              Trava máx. <strong>30 dias</strong> ({calc.remainingVacationDays}d disponíveis) • Coloque 0 para pular
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {calc.scenario.activeMainStops.map((stopId) => {
              const dest = MAIN_DESTINATIONS[stopId];
              const days = config.stayDays[stopId] ?? dest.defaultDays;
              const rate = config.mainLodgingPrices[stopId] ?? dest.defaultLodgingPerNight;
              return (
                <div
                  key={stopId}
                  className={`p-3.5 rounded-2xl border transition ${
                    days > 0 ? 'border-slate-200 bg-slate-50/70' : 'border-dashed border-slate-200 bg-slate-50/30 opacity-65'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-900">
                      {dest.flag} {dest.country}
                    </span>
                    <span className="text-xs font-extrabold text-violet-700">{days} dia(s)</span>
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">{dest.city}</div>
                  <input
                    type="range"
                    min={dest.minDays}
                    max={dest.maxDays}
                    step={1}
                    value={days}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        stayDays: { ...prev.stayDays, [stopId]: Number(e.target.value) },
                      }))
                    }
                    className="w-full mt-2"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                    <span>{formatBRL(rate)}/noite</span>
                    <span className="font-bold text-slate-800">{formatBRL(days * rate)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Hospedagem & Opção "Dormir no Carro" */}
        <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-indigo-600" />
              3. Hospedagem na Estrada & Dormir no Fox
            </h3>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full">
              Total Hosp.: {formatBRL(calc.totalLodgingCost)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-800">Hotel / Pousada econômica (estrada)</span>
                <span className="font-extrabold text-slate-900">{formatBRL(config.transitHotelPrice)}/noite</span>
              </div>
              <input
                type="range"
                min={80}
                max={280}
                step={10}
                value={config.transitHotelPrice}
                onChange={(e) => update({ transitHotelPrice: Number(e.target.value) })}
                className="w-full"
              />
              <p className="text-[11px] text-slate-500">
                Pernoites de passagem (casal): {calc.paidTransitNights} noite(s) pagas × {formatBRL(config.transitHotelPrice)} ={' '}
                <strong>{formatBRL(calc.transitLodgingCost)}</strong>.
              </p>
            </div>

            {config.vehicleMode === 'car' ? (
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-emerald-950 flex items-center gap-1.5">
                    <Car className="w-4 h-4 text-emerald-700" /> Dormir dentro do Fox (estrada)
                  </span>
                  <span className="font-extrabold text-emerald-800">
                    {calc.carSleepNights} de {calc.transitNightsTotal} noites
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={calc.transitNightsTotal}
                  step={1}
                  value={calc.carSleepNights}
                  onChange={(e) => update({ carSleepNights: Number(e.target.value) })}
                  className="w-full"
                />
                <div className="flex justify-between items-center text-[11px] text-emerald-900">
                  <span>Bancos rebatidos + colchão em postos 24h seguros</span>
                  <span className="font-extrabold bg-emerald-600 text-white px-2 py-0.5 rounded-full">
                    Economia: {formatBRL(calc.carSleepSavings)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-2xl bg-slate-50 border border-dashed border-slate-300 flex items-center gap-3 text-xs text-slate-600">
                <Bike className="w-6 h-6 text-rose-500 shrink-0" />
                <span>
                  No modo <strong>2 Motos</strong>, todas as {calc.transitNightsTotal} noites de estrada consideram hospedagem em hotel/pousada econômica com estacionamento fechado para as motos.
                </span>
              </div>
            )}
          </div>
        </section>

        {/* 4. Alimentação & Cozinhar (Carro E Moto!) */}
        <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <Utensils className="w-5 h-5 text-orange-600" />
              4. Alimentação & Cozinhar na Estrada (Fogareiro)
            </h3>
            <div className="flex items-center gap-2">
              {calc.cookingSavings > 0 && (
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  Economia cozinhando: {formatBRL(calc.cookingSavings)}
                </span>
              )}
              <span className="text-xs font-bold text-orange-700 bg-orange-50 px-3 py-1 rounded-full">
                Total Alim.: {formatBRL(calc.totalFoodCost)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {[
              { id: 'never', label: 'Sempre comer fora', sub: 'PF na estrada + típico nas cidades' },
              { id: 'lunch_only', label: 'Cozinhar só almoço', sub: 'Macarrão/lanche no dia, jantar fora' },
              { id: 'both_road', label: 'Cozinhar na estrada', sub: 'Almoço e jantar na estrada no fogareiro' },
              { id: 'custom', label: 'Escolher nº refeições', sub: 'Você define quantas vezes cozinhar' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => update({ cookingMode: m.id })}
                className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                  config.cookingMode === m.id
                    ? 'border-orange-500 bg-orange-50/70'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                  {m.id !== 'never' && <Flame className="w-3.5 h-3.5 text-orange-500 shrink-0" />}
                  {m.label}
                </div>
                <div className="text-[11px] text-slate-500 mt-1 leading-tight">{m.sub}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">PF na estrada (por pessoa)</span>
                <span className="font-extrabold text-slate-900">{formatBRL(config.pfPricePerPerson)}</span>
              </div>
              <input
                type="range"
                min={16}
                max={45}
                step={1}
                value={config.pfPricePerPerson}
                onChange={(e) => update({ pfPricePerPerson: Number(e.target.value) })}
                className="w-full mt-2"
              />
              <div className="text-[11px] text-slate-500 mt-1">
                Casal: {formatBRL(config.pfPricePerPerson * 2)}/refeição ({calc.paidRoadMeals} ref. fora)
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-700">Insumo refeição feita (casal)</span>
                <span className="font-extrabold text-slate-900">{formatBRL(config.cookedMealCostCasal)}</span>
              </div>
              <input
                type="range"
                min={12}
                max={40}
                step={2}
                value={config.cookedMealCostCasal}
                onChange={(e) => update({ cookedMealCostCasal: Number(e.target.value) })}
                className="w-full mt-2"
              />
              <div className="text-[11px] text-slate-500 mt-1">
                Macarrão, proteína, água e gás portátil ({calc.cookedRoadMeals} ref. feitas)
              </div>
            </div>

            {config.cookingMode === 'custom' ? (
              <div className="p-3.5 rounded-2xl bg-orange-50/70 border border-orange-200">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-orange-950">Qtd. refeições cozinhando</span>
                  <span className="font-extrabold text-orange-800">{calc.cookedRoadMeals}x</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={calc.totalRoadMeals + calc.totalMainStayDays}
                  step={1}
                  value={config.customCookedMeals}
                  onChange={(e) => update({ customCookedMeals: Number(e.target.value) })}
                  className="w-full mt-2"
                />
                <div className="text-[11px] text-orange-900 mt-1">
                  Funciona tanto no Fox quanto no baú das motos (fogareiro compacto).
                </div>
              </div>
            ) : (
              <label className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.includeStoveKitCost}
                  onChange={(e) => update({ includeStoveKitCost: e.target.checked })}
                  className="mt-0.5 w-4 h-4 accent-orange-600"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-800">Incluir Kit Fogareiro (R$ 240)</div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Mini fogareiro dobrável + refis de gás + panela compacta (cabe no baú da moto ou no Fox).
                  </p>
                </div>
              </label>
            )}
          </div>
        </section>

        {/* 5. Conectividade: Starlink Mini + eSIM / Pós-Pago */}
        <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
              <Wifi className="w-5 h-5 text-emerald-600" />
              5. Internet na Viagem (Starlink Mini, eSIM ou Pós-Pago)
            </h3>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
              Total Internet: {formatBRL(calc.connectivityCost)}
            </span>
          </div>

          {/* Bloco Starlink Mini */}
          <div className={`p-4 rounded-2xl border-2 transition ${config.useStarlink ? 'border-emerald-500 bg-emerald-50/40' : 'border-slate-200 bg-slate-50/50'}`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.useStarlink}
                  onChange={(e) => update({ useStarlink: e.target.checked })}
                  className="w-4 h-4 accent-emerald-600"
                />
                <div>
                  <span className="text-sm font-extrabold text-slate-900">
                    📡 Levar Starlink Mini (Funciona nos 6 países — incl. Bolívia 2026!)
                  </span>
                  <div className="text-[11px] text-slate-600">
                    {config.vehicleMode === 'car'
                      ? 'Ligada na tomada 12V/inversor no painel/teto do Fox.'
                      : 'Suporte removível no baú traseiro (tira e guarda dentro do baú ao estacionar).'}
                  </div>
                </div>
              </label>
            </div>

            {config.useStarlink && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4 pt-3 border-t border-emerald-200/70">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.includeStarlinkHardware}
                      onChange={(e) => update({ includeStarlinkHardware: e.target.checked })}
                      className="w-4 h-4 accent-emerald-600"
                    />
                    Incluir compra da Antena Mini (+ R$ 180 suporte/cabo)
                  </label>
                  {config.includeStarlinkHardware && (
                    <div>
                      <div className="flex justify-between text-xs text-slate-700">
                        <span>Valor da Antena (ajustável p/ promo):</span>
                        <strong>{formatBRL(config.starlinkHardwarePrice)}</strong>
                      </div>
                      <input
                        type="range"
                        min={450}
                        max={1400}
                        step={50}
                        value={config.starlinkHardwarePrice}
                        onChange={(e) => update({ starlinkHardwarePrice: Number(e.target.value) })}
                        className="w-full mt-1"
                      />
                      <p className="text-[10.5px] text-slate-500">{CONNECTIVITY_OPTIONS.starlink.promoHint}</p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-800">Plano Mensal (sem fidelidade — paga só 1 mês):</div>
                  {Object.values(CONNECTIVITY_OPTIONS.starlink.plans).map((pl) => (
                    <label
                      key={pl.id}
                      className={`block p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                        config.starlinkPlan === pl.id
                          ? 'border-emerald-600 bg-white shadow-xs'
                          : 'border-slate-200 bg-white/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2 font-bold text-slate-900">
                          <input
                            type="radio"
                            name="starlinkPlan"
                            checked={config.starlinkPlan === pl.id}
                            onChange={() => update({ starlinkPlan: pl.id })}
                            className="accent-emerald-600"
                          />
                          {pl.name}
                        </span>
                        <span className="font-extrabold text-emerald-700 shrink-0">{formatBRL(pl.monthlyPrice)}</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1 pl-5">{pl.note}</p>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Plano de Celular (eSIM ou Pós-pago) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
            <div className="md:col-span-9 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Plano Celular / Chip Internacional (eSIM ou Pós-Pago)</label>
              <select
                value={config.mobilePlanId}
                onChange={(e) => update({ mobilePlanId: e.target.value })}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {CONNECTIVITY_OPTIONS.mobilePlans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {p.pricePerLine === 0 ? 'R$ 0 extra' : `${formatBRL(p.pricePerLine)}/linha`}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500">
                {CONNECTIVITY_OPTIONS.mobilePlans.find((p) => p.id === config.mobilePlanId)?.details}
              </p>
            </div>
            <div className="md:col-span-3 space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Qtd. Celulares</label>
              <div className="grid grid-cols-2 gap-1.5">
                {[1, 2].map((n) => (
                  <button
                    key={n}
                    onClick={() => update({ mobileLinesCount: n })}
                    className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      config.mobileLinesCount === n
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {n} {n === 1 ? 'linha' : 'linhas'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Reserva de Segurança, Inflação & Plano de Poupança */}
        <section className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
          <h3 className="font-extrabold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-sky-600" />
            6. Margem de Reserva, Inflação & Quanto Guardar por Mês
          </h3>

          {/* Reserva de Segurança fundamentada */}
          <div className="p-4 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">Margem de Segurança / Reserva:</span>
                <span className="text-base font-extrabold text-sky-700">{config.safetyReservePercent}%</span>
                <span className="text-xs font-bold text-sky-800 bg-white px-2.5 py-0.5 rounded-full border border-sky-200">
                  +{formatBRL(calc.safetyReserveAmount)}
                </span>
              </div>
              <button
                onClick={() => update({ safetyReservePercent: 18 })}
                className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer"
              >
                Usar sugerida (18%)
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={1}
              value={config.safetyReservePercent}
              onChange={(e) => update({ safetyReservePercent: Number(e.target.value) })}
              className="w-full"
            />
            <div className="flex items-start gap-2 text-[11.5px] text-slate-700 bg-white/80 rounded-xl p-2.5 border border-sky-100">
              <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>
                <strong>Por que sugerimos 18% (faixa ideal de 15% a 20%)?</strong> Em gestão de risco financeiro e planejamento de expedições overland &gt;12.000 km, a reserva de contingência cobre 3 variáveis mensuráveis: volatilidade cambial USD/BRL (~6%), imprevistos mecânicos/pneus/guinchos (~8%) e desvios climáticos de inverno ou tarifas estrangeiras (~4%).
              </span>
            </div>
          </div>

          {/* Inflação & Ano-Alvo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-xs font-bold text-slate-900 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.applyInflation}
                    onChange={(e) => update({ applyInflation: e.target.checked })}
                    className="w-4 h-4 accent-sky-600"
                  />
                  <TrendingUp className="w-4 h-4 text-amber-600" />
                  Ativar reajuste por Inflação (IPCA)
                </label>
                {config.applyInflation && (
                  <span className="text-xs font-extrabold text-amber-700">
                    +{formatBRL(calc.inflationDelta)}
                  </span>
                )}
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-600 mb-1.5">Ano previsto da viagem (Agosto):</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {[2027, 2028, 2029, 2030].map((yr) => (
                    <button
                      key={yr}
                      onClick={() => update({ targetYear: yr })}
                      className={`py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                        config.targetYear === yr
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {yr}
                    </button>
                  ))}
                </div>
              </div>

              {config.applyInflation && (
                <div>
                  <div className="flex justify-between text-xs text-slate-700">
                    <span>Inflação média anual estimada:</span>
                    <strong>{config.annualInflationRate.toFixed(1).replace('.', ',')}% / ano</strong>
                  </div>
                  <input
                    type="range"
                    min={2.5}
                    max={10}
                    step={0.5}
                    value={config.annualInflationRate}
                    onChange={(e) => update({ annualInflationRate: Number(e.target.value) })}
                    className="w-full mt-1"
                  />
                </div>
              )}
            </div>

            {/* Quanto Guardar por Mês */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 flex flex-col justify-between space-y-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                  <PiggyBank className="w-4 h-4" /> Plano de Poupança ({calc.monthsUntilTrip} meses até Ago/{config.targetYear})
                </div>
                <p className="text-[11px] text-emerald-900/80 mt-1">
                  Quanto guardar por mês a partir de hoje (Dez/2026) para chegar em {formatDateBR(calc.suggestedDepartureDate)} com 100% do valor pago:
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white rounded-xl p-3 border border-emerald-200/80">
                  <div className="text-[10.5px] font-semibold text-slate-500">Guardando parado (0%)</div>
                  <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                    {formatBRL(calc.monthlySaveNoYield)}
                    <span className="text-[11px] font-medium text-slate-500">/mês</span>
                  </div>
                </div>
                <div className="bg-emerald-600 text-white rounded-xl p-3 shadow-xs">
                  <div className="text-[10.5px] font-semibold text-emerald-100">Em CDB/Selic (~0,8%/mês)</div>
                  <div className="text-lg font-extrabold mt-0.5">
                    {formatBRL(calc.monthlySaveWithCDI)}
                    <span className="text-[11px] font-medium text-emerald-100">/mês</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Coluna Lateral Sticky: Resumo Financeiro Total */}
      <aside className="xl:col-span-4">
        <div className="sticky top-24 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-md space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Orçamento Total Projetado
                </div>
                <div className="text-3xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                  {formatBRL(calc.grandTotalProjected)}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">
                  {config.applyInflation
                    ? `Corrigido p/ Ago/${config.targetYear} (${formatBRL(calc.totalWithReserveToday)} hoje)`
                    : 'Em valores atuais (Dez/2026)'}
                </div>
              </div>
              <div className="w-11 h-11 rounded-2xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                {config.vehicleMode === 'car' ? <Car className="w-6 h-6" /> : <Bike className="w-6 h-6" />}
              </div>
            </div>

            {/* Barras de Breakdown */}
            <div className="space-y-3">
              {breakdownItems.map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-xs gap-2">
                    <span className="text-slate-600 font-medium leading-tight">{item.label}</span>
                    <span className="font-bold text-slate-900 shrink-0">{formatBRL(item.value)}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${item.color}`}
                      style={{ width: `${Math.max(3, (item.value / maxBreakdown) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Subtotais: Reserva + Inflação */}
            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal base (hoje)</span>
                <span className="font-semibold text-slate-800">{formatBRL(calc.baseSubtotalToday)}</span>
              </div>
              <div className="flex justify-between text-sky-700">
                <span>Reserva de segurança ({config.safetyReservePercent}%)</span>
                <span className="font-bold">+{formatBRL(calc.safetyReserveAmount)}</span>
              </div>
              {config.applyInflation && (
                <div className="flex justify-between text-amber-700">
                  <span>Projeção inflação ({config.annualInflationRate}%/ano até {config.targetYear})</span>
                  <span className="font-bold">+{formatBRL(calc.inflationDelta)}</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-2 border-t border-slate-100">
                <span>TOTAL FINAL</span>
                <span>{formatBRL(calc.grandTotalProjected)}</span>
              </div>
            </div>

            {/* Comparativo Rápido Combustível Fox vs 2 Motos */}
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2 text-xs">
              <div className="font-bold text-slate-800 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-sky-600" /> Comparativo Direto de Combustível
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">VW Fox 1.6 ({config.foxKmPerLiter} km/L):</span>
                <span className="font-bold text-slate-900">
                  {Math.round(calc.fuelSummary.foxLiters)} L • {formatBRL(calc.fuelSummary.foxCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Yamaha MT-03 ({config.mt03KmPerLiter} km/L):</span>
                <span className="font-bold text-slate-900">
                  {Math.round(calc.fuelSummary.mt03Liters)} L • {formatBRL(calc.fuelSummary.mt03Cost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Mirage 250 ({config.mirageKmPerLiter} km/L):</span>
                <span className="font-bold text-slate-900">
                  {Math.round(calc.fuelSummary.mirageLiters)} L • {formatBRL(calc.fuelSummary.mirageCost)}
                </span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-200 font-bold text-rose-700">
                <span>Soma das 2 Motos:</span>
                <span>
                  {Math.round(calc.fuelSummary.motosTotalLiters)} L • {formatBRL(calc.fuelSummary.motosTotalCost)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
