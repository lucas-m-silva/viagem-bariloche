import React, { useState } from 'react';
import {
  MapPin,
  Utensils,
  PawPrint,
  Sparkles,
  Calendar,
  BedDouble,
  Lightbulb,
  Minus,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { MAIN_DESTINATIONS } from '../data/expeditionData';
import { formatBRL } from '../utils/calculator';

function DestinationCard({ dest, isActiveInScenario, days, remainingVacationDays, lodgingRate, mealRate, onChangeDays, onChangeLodging, onChangeMeal, highlighted }) {
  const [photoTab, setPhotoTab] = useState('place'); // 'place' | 'food' | 'fauna'

  const currentPhoto =
    photoTab === 'place' ? dest.placeImage : photoTab === 'food' ? dest.foodImage : dest.faunaImage;
  const currentCaption =
    photoTab === 'place'
      ? `${dest.city} — ${dest.country}`
      : photoTab === 'food'
      ? `Culinária: ${dest.cuisine.name}`
      : `Fauna regional: ${dest.fauna.name}`;

  const stayLodgingTotal = days * lodgingRate;
  const stayFoodEstimate = days * mealRate;

  return (
    <div
      id={`dest-card-${dest.id}`}
      className={`bg-white rounded-3xl border overflow-hidden shadow-sm transition-all hover:shadow-md ${
        highlighted
          ? 'border-sky-500 ring-2 ring-sky-200'
          : !isActiveInScenario
          ? 'border-slate-200 opacity-70'
          : 'border-slate-200'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Galeria Visual (Lugar / Comida Típica / Fauna) */}
        <div className="lg:col-span-5 relative bg-slate-100 flex flex-col">
          <div className="relative h-64 lg:h-full min-h-[260px] overflow-hidden group">
            <img
              src={currentPhoto}
              alt={currentCaption}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-transparent" />

            {/* Badge País */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-xs font-bold text-slate-900 shadow-sm">
                {dest.flag} {dest.country}
              </span>
              {!isActiveInScenario && (
                <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                  Fora do cenário atual
                </span>
              )}
            </div>

            {/* Seletor de fotos (Lugar / Comida / Fauna) */}
            <div className="absolute bottom-3 left-3 right-3 flex flex-col gap-2">
              <p className="text-xs font-medium text-white/95 drop-shadow">{currentCaption}</p>
              <div className="grid grid-cols-3 gap-1.5 bg-slate-900/65 backdrop-blur-md p-1 rounded-xl">
                {[
                  { id: 'place', label: 'O Lugar', icon: MapPin },
                  { id: 'food', label: 'Culinária', icon: Utensils },
                  { id: 'fauna', label: 'Fauna', icon: PawPrint },
                ].map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setPhotoTab(id)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition flex items-center justify-center gap-1 cursor-pointer ${
                      photoTab === id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Conteúdo & Controles Dinâmicos da Parada */}
        <div className="lg:col-span-7 p-5 lg:p-6 flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">{dest.city}</h3>
                <p className="text-sm text-sky-700 font-medium mt-0.5">{dest.tagline}</p>
              </div>
              {/* Controle de dias direto no card */}
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
                <Calendar className="w-4 h-4 text-sky-600" />
                <span className="text-xs font-semibold text-slate-600">Estadia:</span>
                <button
                  disabled={!isActiveInScenario || days <= dest.minDays}
                  onClick={() => onChangeDays(Math.max(dest.minDays, days - 1))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-extrabold text-slate-900 w-10 text-center">
                  {isActiveInScenario ? `${days}d` : '0d'}
                </span>
                <button
                  disabled={!isActiveInScenario || days >= dest.maxDays || remainingVacationDays <= 0}
                  onClick={() => onChangeDays(Math.min(dest.maxDays, days + 1))}
                  className="w-6 h-6 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-600 mt-3 leading-relaxed bg-slate-50 rounded-xl p-3 border border-slate-100">
              <strong className="text-slate-800">Por que parar aqui:</strong> {dest.whyChosen}
            </p>

            {/* Atrações + Cultura/Fauna */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              <div className="space-y-1.5">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" /> O que fazer
                </div>
                <ul className="space-y-1.5">
                  {dest.attractions.map((item, idx) => (
                    <li key={idx} className="text-xs text-slate-700 flex items-start gap-1.5 leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                  <div className="text-xs font-bold text-amber-900 flex items-center gap-1">
                    <Utensils className="w-3.5 h-3.5" /> {dest.cuisine.name}
                  </div>
                  <p className="text-[11.5px] text-amber-950/80 mt-1 leading-snug">{dest.cuisine.description}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                  <div className="text-xs font-bold text-emerald-900 flex items-center gap-1">
                    <PawPrint className="w-3.5 h-3.5" /> {dest.fauna.name}
                  </div>
                  <p className="text-[11.5px] text-emerald-950/80 mt-1 leading-snug">{dest.fauna.description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Custos editáveis desta cidade + Dica de ouro */}
          <div className="pt-3 border-t border-slate-100 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 flex items-center gap-1">
                    <BedDouble className="w-3.5 h-3.5 text-indigo-600" /> Hospedagem/noite
                  </span>
                  <span className="font-bold text-slate-900">{formatBRL(lodgingRate)}</span>
                </div>
                <input
                  type="range"
                  min={80}
                  max={650}
                  step={10}
                  value={lodgingRate}
                  onChange={(e) => onChangeLodging(Number(e.target.value))}
                  className="w-full mt-1.5"
                />
                <div className="flex justify-between text-[10.5px] text-slate-500 mt-0.5">
                  <span>{dest.lodgingType}</span>
                  {isActiveInScenario && days > 0 && (
                    <span className="font-bold text-indigo-700 shrink-0 ml-2">
                      Subtotal: {formatBRL(stayLodgingTotal)}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 flex items-center gap-1">
                    <Utensils className="w-3.5 h-3.5 text-amber-600" /> Refeição típica (casal)
                  </span>
                  <span className="font-bold text-slate-900">{formatBRL(mealRate)}</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={350}
                  step={5}
                  value={mealRate}
                  onChange={(e) => onChangeMeal(Number(e.target.value))}
                  className="w-full mt-1.5"
                />
                <div className="flex justify-between text-[10.5px] text-slate-500 mt-0.5">
                  <span>1 refeição típica/dia nesta cidade</span>
                  {isActiveInScenario && days > 0 && (
                    <span className="font-bold text-amber-700 shrink-0 ml-2">
                      Típicas: {formatBRL(stayFoodEstimate)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs text-sky-900 bg-sky-50 border border-sky-100 rounded-xl p-2.5">
              <Lightbulb className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
              <span>{dest.tip}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DestinationsGallery({ calc, config, setConfig, highlightedDest }) {
  const orderedIds = ['paraguai', 'uruguai', 'bariloche', 'chile', 'bolivia'];

  const updateStayDays = (id, val) => {
    setConfig((prev) => ({
      ...prev,
      stayDays: { ...prev.stayDays, [id]: val },
    }));
  };

  const updateLodging = (id, val) => {
    setConfig((prev) => ({
      ...prev,
      mainLodgingPrices: { ...prev.mainLodgingPrices, [id]: val },
    }));
  };

  const updateMeal = (id, val) => {
    setConfig((prev) => ({
      ...prev,
      mainMealPrices: { ...prev.mainMealPrices, [id]: val },
    }));
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="bg-gradient-to-r from-sky-50 via-white to-amber-50 rounded-3xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900">
            Guia Cultural, Gastronômico & Fauna das Paradas Principais
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Cidades históricas e autênticas escolhidas estrategicamente no eixo da rota (sem desvios desnecessários). Alterne entre <strong>O Lugar</strong>, <strong>Culinária</strong> e <strong>Fauna</strong> e ajuste os dias e valores de cada parada.
          </p>
        </div>
        <div className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs text-right">
          <div className="text-[11px] font-semibold uppercase text-slate-500">Total em Cidades Principais</div>
          <div className="text-lg font-extrabold text-sky-700">
            {calc.totalMainStayDays} dias • {formatBRL(calc.mainLodgingCost)} hosp.
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {orderedIds.map((id) => {
          const dest = MAIN_DESTINATIONS[id];
          const isActiveInScenario = calc.scenario.activeMainStops.includes(id);
          return (
            <DestinationCard
              key={id}
              dest={dest}
              isActiveInScenario={isActiveInScenario}
              days={config.stayDays[id] ?? dest.defaultDays}
              remainingVacationDays={calc.remainingVacationDays}
              lodgingRate={config.mainLodgingPrices[id] ?? dest.defaultLodgingPerNight}
              mealRate={config.mainMealPrices[id] ?? dest.defaultSpecialMealCasal}
              onChangeDays={(val) => updateStayDays(id, val)}
              onChangeLodging={(val) => updateLodging(id, val)}
              onChangeMeal={(val) => updateMeal(id, val)}
              highlighted={highlightedDest === id}
            />
          );
        })}
      </div>
    </div>
  );
}
