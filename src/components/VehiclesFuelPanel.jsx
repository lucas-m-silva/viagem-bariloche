import React from 'react';
import {
  Fuel,
  Wrench,
  AlertTriangle,
  Car,
  Bike,
  CheckCircle2,
  Droplets,
  DollarSign,
} from 'lucide-react';
import { FUEL_PRICES_BY_REGION, VEHICLES } from '../data/expeditionData';
import { formatBRL } from '../utils/calculator';

export default function VehiclesFuelPanel({ calc, config, setConfig }) {
  const update = (patch) => setConfig((prev) => ({ ...prev, ...patch }));
  const fox = VEHICLES.car;
  const [mt03, mirage] = VEHICLES.motos.bikes;

  return (
    <div className="space-y-6 animate-fade-up">
      {/* Alerta de Segurança Inverno/Neve para Motos */}
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-4 flex items-start gap-3 text-xs text-amber-950">
        <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <div className="font-extrabold text-sm text-amber-900">
            Comparativo Realista para Temporada de Neve (Agosto em Bariloche)
          </div>
          <p className="mt-1 leading-relaxed">{VEHICLES.motos.winterWarning}</p>
        </div>
      </div>

      {/* Cards dos 3 Veículos com Fotos Reais + Parâmetros Editáveis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* VW FOX 2014/2015 */}
        <div
          className={`bg-white rounded-3xl border-2 overflow-hidden shadow-sm flex flex-col transition ${
            config.vehicleMode === 'car' ? 'border-sky-500 ring-2 ring-sky-100' : 'border-slate-200'
          }`}
        >
          <div className="relative h-48 overflow-hidden bg-slate-100">
            <img src={fox.image} alt={fox.name} className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-xs font-extrabold text-slate-900 flex items-center gap-1 shadow-xs">
              <Car className="w-3.5 h-3.5 text-sky-600" /> Modo Carro
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{fox.name}</h3>
              <p className="text-xs text-slate-500">{fox.subtitle}</p>

              <div className="mt-4 space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">Consumo médio:</span>
                    <strong className="text-sky-700">{config.foxKmPerLiter} km/L</strong>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={15}
                    step={0.5}
                    value={config.foxKmPerLiter}
                    onChange={(e) => update({ foxKmPerLiter: Number(e.target.value) })}
                    className="w-full mt-1"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">Óleo VW Maxi Perf. 5W-40 (L):</span>
                    <strong className="text-amber-700">{formatBRL(config.foxOilPrice)}/L</strong>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={85}
                    step={5}
                    value={config.foxOilPrice}
                    onChange={(e) => update({ foxOilPrice: Number(e.target.value) })}
                    className="w-full mt-1"
                  />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-100">
                  <div className="text-[10.5px] text-sky-700 font-semibold">Combustível na rota</div>
                  <div className="font-extrabold text-slate-900">{formatBRL(calc.fuelSummary.foxCost)}</div>
                  <div className="text-[10.5px] text-slate-500">{Math.round(calc.fuelSummary.foxLiters)} litros</div>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="text-[10.5px] text-amber-800 font-semibold">Trocas óleo estrada</div>
                  <div className="font-extrabold text-slate-900">
                    {calc.oilSummary.foxChangesOnRoad}x ({formatBRL(calc.oilSummary.foxRoadCost)})
                  </div>
                  <div className="text-[10.5px] text-slate-500">4,0 L + filtro / 10.000 km</div>
                </div>
              </div>
            </div>

            <ul className="space-y-1.5 text-[11.5px] text-slate-600 pt-2 border-t border-slate-100">
              {fox.pros.slice(0, 3).map((p, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* YAMAHA MT-03 18/19 */}
        <div
          className={`bg-white rounded-3xl border-2 overflow-hidden shadow-sm flex flex-col transition ${
            config.vehicleMode === 'motos' ? 'border-rose-500 ring-2 ring-rose-100' : 'border-slate-200'
          }`}
        >
          <div className="relative h-48 overflow-hidden bg-slate-100">
            <img src={mt03.image} alt={mt03.name} className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-xs font-extrabold text-slate-900 flex items-center gap-1 shadow-xs">
              <Bike className="w-3.5 h-3.5 text-blue-600" /> Moto 1 (Sua)
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{mt03.name}</h3>
              <p className="text-xs text-blue-700 font-semibold">{mt03.colorNote}</p>

              <div className="mt-4 space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">Consumo médio:</span>
                    <strong className="text-sky-700">{config.mt03KmPerLiter} km/L</strong>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={26}
                    step={0.5}
                    value={config.mt03KmPerLiter}
                    onChange={(e) => update({ mt03KmPerLiter: Number(e.target.value) })}
                    className="w-full mt-1"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">Motul 5100 10W-40 (L):</span>
                    <strong className="text-amber-700">{formatBRL(config.motulOilPrice)}/L</strong>
                  </div>
                  <input
                    type="range"
                    min={60}
                    max={110}
                    step={5}
                    value={config.motulOilPrice}
                    onChange={(e) => update({ motulOilPrice: Number(e.target.value) })}
                    className="w-full mt-1"
                  />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-100">
                  <div className="text-[10.5px] text-sky-700 font-semibold">Combustível MT-03</div>
                  <div className="font-extrabold text-slate-900">{formatBRL(calc.fuelSummary.mt03Cost)}</div>
                  <div className="text-[10.5px] text-slate-500">{Math.round(calc.fuelSummary.mt03Liters)} litros</div>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="text-[10.5px] text-amber-800 font-semibold">Trocas óleo estrada</div>
                  <div className="font-extrabold text-slate-900">
                    {calc.oilSummary.mt03ChangesOnRoad}x ({formatBRL(calc.oilSummary.mt03RoadCost)})
                  </div>
                  <div className="text-[10.5px] text-slate-500">2,1 L + filtro / 5.000 km (DIY R$ 0 m.o.)</div>
                </div>
              </div>
            </div>

            <p className="text-[11.5px] text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
              {mt03.notes}
            </p>
          </div>
        </div>

        {/* KASINSKI MIRAGE 250 */}
        <div
          className={`bg-white rounded-3xl border-2 overflow-hidden shadow-sm flex flex-col transition ${
            config.vehicleMode === 'motos' ? 'border-rose-500 ring-2 ring-rose-100' : 'border-slate-200'
          }`}
        >
          <div className="relative h-48 overflow-hidden bg-slate-100">
            <img src={mirage.image} alt={mirage.name} className="w-full h-full object-cover" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 text-xs font-extrabold text-slate-900 flex items-center gap-1 shadow-xs">
              <Bike className="w-3.5 h-3.5 text-rose-600" /> Moto 2 (Esposa)
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
            <div>
              <h3 className="text-lg font-extrabold text-slate-900">{mirage.name}</h3>
              <p className="text-xs text-rose-700 font-semibold">{mirage.colorNote}</p>

              <div className="mt-4 space-y-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-100">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700">Consumo médio:</span>
                    <strong className="text-sky-700">{config.mirageKmPerLiter} km/L</strong>
                  </div>
                  <input
                    type="range"
                    min={17}
                    max={28}
                    step={0.5}
                    value={config.mirageKmPerLiter}
                    onChange={(e) => update({ mirageKmPerLiter: Number(e.target.value) })}
                    className="w-full mt-1"
                  />
                </div>

                {/* Toggle de compra da Mirage 250 */}
                <div className="pt-2 border-t border-slate-200 space-y-1.5">
                  <label className="flex items-center gap-2 text-xs font-bold text-violet-900 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={config.includeMiragePurchase}
                      onChange={(e) => update({ includeMiragePurchase: e.target.checked })}
                      className="w-4 h-4 accent-violet-600"
                    />
                    <DollarSign className="w-3.5 h-3.5" />
                    Somar compra da Mirage 250 no total
                  </label>
                  {config.includeMiragePurchase && (
                    <div>
                      <div className="flex justify-between text-xs text-violet-800">
                        <span>Valor estimado da compra:</span>
                        <strong>{formatBRL(config.miragePurchasePrice)}</strong>
                      </div>
                      <input
                        type="range"
                        min={8000}
                        max={16000}
                        step={500}
                        value={config.miragePurchasePrice}
                        onChange={(e) => update({ miragePurchasePrice: Number(e.target.value) })}
                        className="w-full mt-1"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-100">
                  <div className="text-[10.5px] text-sky-700 font-semibold">Combustível Mirage</div>
                  <div className="font-extrabold text-slate-900">{formatBRL(calc.fuelSummary.mirageCost)}</div>
                  <div className="text-[10.5px] text-slate-500">{Math.round(calc.fuelSummary.mirageLiters)} litros</div>
                </div>
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-100">
                  <div className="text-[10.5px] text-amber-800 font-semibold">Trocas óleo estrada</div>
                  <div className="font-extrabold text-slate-900">
                    {calc.oilSummary.mirageChangesOnRoad}x ({formatBRL(calc.oilSummary.mirageRoadCost)})
                  </div>
                  <div className="text-[10.5px] text-slate-500">1,5 L + filtro / 3.500 km (DIY R$ 0 m.o.)</div>
                </div>
              </div>
            </div>

            <p className="text-[11.5px] text-slate-600 pt-2 border-t border-slate-100 leading-relaxed">
              {mirage.notes}
            </p>
          </div>
        </div>
      </div>

      {/* Cronograma Separado de Trocas de Óleo na Estrada */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-600" />
              Cronograma Exato de Troca de Óleo na Estrada (Separado por Veículo)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Considerando saída com óleo novo (revisão pré-viagem) e trocas ao longo dos {calc.grandTotalKm.toLocaleString('pt-BR')} km. Nas <strong>duas motos, mão de obra = R$ 0</strong> (você mesmo faz, pagando só Motul 5100 + filtro).
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-800">
              Fox: {calc.foxOilStops.length} troca(s) ({formatBRL(calc.oilSummary.foxRoadCost)})
            </span>
            <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-800">
              2 Motos: {calc.mt03OilStops.length + calc.mirageOilStops.length} troca(s) ({formatBRL(calc.oilSummary.motosRoadCost)})
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: 'VW Fox 1.6 (a cada 10.000 km)', stops: calc.foxOilStops, unit: calc.oilSummary.foxUnitCost, spec: fox.oilName, badge: 'bg-sky-100 text-sky-800' },
            { title: 'Yamaha MT-03 (a cada 5.000 km)', stops: calc.mt03OilStops, unit: calc.oilSummary.mt03UnitCost, spec: mt03.oilName, badge: 'bg-blue-100 text-blue-800' },
            { title: 'Kasinski Mirage 250 (a cada 3.500 km)', stops: calc.mirageOilStops, unit: calc.oilSummary.mirageUnitCost, spec: mirage.oilName, badge: 'bg-rose-100 text-rose-800' },
          ].map((col) => (
            <div key={col.title} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <div className="text-xs font-extrabold text-slate-900">{col.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-amber-500 shrink-0" /> {col.spec}
                </div>
              </div>
              <div className="space-y-2">
                {col.stops.map((st, idx) => (
                  <div key={st.id} className="bg-white p-2.5 rounded-xl border border-slate-200 text-xs">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span>#{idx + 1} • {st.km.toLocaleString('pt-BR')} km</span>
                      <span className="text-amber-700">{formatBRL(st.cost)}</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">
                      Próx. a <strong>{st.nearCity}</strong> ({st.country})
                    </div>
                  </div>
                ))}
              </div>
              <div className={`text-[11px] font-bold px-2.5 py-1.5 rounded-xl text-center ${col.badge}`}>
                Custo/troca: {formatBRL(col.unit)} {col.title.includes('Fox') ? '(c/ m.o.)' : '(m.o. R$ 0 — você faz)'} • Estrada: {formatBRL(col.stops.length * col.unit)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabela Detalhada de Combustível por País & Estado (Dados Reais ANP / 2026) */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-sm space-y-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <Fuel className="w-5 h-5 text-sky-600" />
            Combustível Detalhado por Estado e País na Rota Atual (Preços Reais 2026)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Fontes: Levantamento ANP Dez/2026 (Brasil) e Global Petrol Prices / Tarifa Estrangeiro B-SISA (USD = R$ 5,68).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 bg-slate-50">
                <th className="py-2.5 px-3 rounded-tl-xl">Trecho / Região</th>
                <th className="py-2.5 px-3 text-right">Distância</th>
                <th className="py-2.5 px-3 text-right">Preço/L</th>
                <th className="py-2.5 px-3 text-right">Fox ({config.foxKmPerLiter} km/L)</th>
                <th className="py-2.5 px-3 text-right">MT-03 ({config.mt03KmPerLiter} km/L)</th>
                <th className="py-2.5 px-3 text-right">Mirage ({config.mirageKmPerLiter} km/L)</th>
                <th className="py-2.5 px-3 text-right rounded-tr-xl">Total 2 Motos</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {calc.fuelByRegion.map((row) => (
                <tr key={row.key} className="hover:bg-slate-50/70 transition">
                  <td className="py-2.5 px-3 font-semibold text-slate-800">{row.key}</td>
                  <td className="py-2.5 px-3 text-right text-slate-600">{Math.round(row.km).toLocaleString('pt-BR')} km</td>
                  <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                    R$ {row.priceBRL.toFixed(2).replace('.', ',')}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="font-bold text-sky-800">{formatBRL(row.foxCost)}</span>
                    <span className="block text-[10px] text-slate-400">{Math.round(row.foxLiters)} L</span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="font-semibold text-slate-800">{formatBRL(row.mt03Cost)}</span>
                    <span className="block text-[10px] text-slate-400">{Math.round(row.mt03Liters)} L</span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="font-semibold text-slate-800">{formatBRL(row.mirageCost)}</span>
                    <span className="block text-[10px] text-slate-400">{Math.round(row.mirageLiters)} L</span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <span className="font-bold text-rose-700">{formatBRL(row.motosTotalCost)}</span>
                    <span className="block text-[10px] text-slate-400">{Math.round(row.motosTotalLiters)} L</span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-slate-900 text-white font-bold">
                <td className="py-3 px-3 rounded-bl-xl">TOTAL DA ROTA</td>
                <td className="py-3 px-3 text-right">{calc.grandTotalKm.toLocaleString('pt-BR')} km</td>
                <td className="py-3 px-3 text-right">—</td>
                <td className="py-3 px-3 text-right text-sky-300">
                  {formatBRL(calc.fuelSummary.foxCost)} ({Math.round(calc.fuelSummary.foxLiters)} L)
                </td>
                <td className="py-3 px-3 text-right">
                  {formatBRL(calc.fuelSummary.mt03Cost)} ({Math.round(calc.fuelSummary.mt03Liters)} L)
                </td>
                <td className="py-3 px-3 text-right">
                  {formatBRL(calc.fuelSummary.mirageCost)} ({Math.round(calc.fuelSummary.mirageLiters)} L)
                </td>
                <td className="py-3 px-3 text-right text-rose-300 rounded-br-xl">
                  {formatBRL(calc.fuelSummary.motosTotalCost)} ({Math.round(calc.fuelSummary.motosTotalLiters)} L)
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Referência Completa de Preços Pesquisados */}
        <div className="pt-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
            Base de Preços de Combustível Pesquisados (Brasil por Estado + Cone Sul)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {FUEL_PRICES_BY_REGION.map((r) => (
              <div key={r.code} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-[11px]">
                <div className="flex justify-between font-bold text-slate-800">
                  <span>{r.name}</span>
                  <span className={r.priceBRL > 10 ? 'text-rose-600' : 'text-sky-700'}>
                    R$ {r.priceBRL.toFixed(2).replace('.', ',')}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5 truncate" title={r.note}>
                  {r.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
