import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Compass,
  Fuel,
  BedDouble,
  Wrench,
  Flag,
  Wifi,
  MapPin,
  Layers,
  Crosshair,
  AlertTriangle,
} from 'lucide-react';
import { MAIN_DESTINATIONS, STARLINK_COVERAGE_POLYGONS } from '../data/expeditionData';
import { formatBRL } from '../utils/calculator';

function makeCircleIcon(bg, emoji, size = 28) {
  return L.divIcon({
    className: '',
    html: `<div class="custom-map-pin" style="width:${size}px;height:${size}px;background:${bg};font-size:${Math.round(
      size * 0.48
    )}px;line-height:1;">${emoji}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

export default function ExpeditionMap({ calc, config, onSelectDestination }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const layersRef = useRef({});

  const [mapStyle, setMapStyle] = useState('roadmap'); // 'roadmap' | 'hybrid'
  const [activeLayers, setActiveLayers] = useState({
    mainStops: true,
    fuel: true,
    overnight: true,
    oil: true,
    borders: true,
    starlink: false,
  });
  const [listTab, setListTab] = useState('fuel'); // 'fuel' | 'overnight' | 'oil' | 'borders'

  // Inicializa o mapa Leaflet com Google Maps HD e travas de zoom/limites (sem duplicar o Brasil!)
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const southAmericaBounds = L.latLngBounds(
      L.latLng(-56, -85),
      L.latLng(12, -28)
    );

    const map = L.map(mapContainerRef.current, {
      center: [-23.5, -58.0],
      zoom: 4,
      minZoom: 4,
      maxZoom: 18,
      maxBounds: southAmericaBounds,
      maxBoundsViscosity: 1.0,
      worldCopyJump: false,
      zoomControl: true,
    });

    const tile = L.tileLayer(
      'https://mt{s}.google.com/vt/lyrs=m&hl=pt-BR&scale=2&x={x}&y={y}&z={z}',
      {
        subdomains: ['0', '1', '2', '3'],
        maxZoom: 18,
        maxNativeZoom: 18,
        noWrap: true,
        bounds: southAmericaBounds,
        attribution: 'Map data © Google HD',
      }
    ).addTo(map);

    tileLayerRef.current = tile;
    mapInstanceRef.current = map;

    layersRef.current = {
      route: L.layerGroup().addTo(map),
      mainStops: L.layerGroup().addTo(map),
      fuel: L.layerGroup().addTo(map),
      overnight: L.layerGroup().addTo(map),
      oil: L.layerGroup().addTo(map),
      borders: L.layerGroup().addTo(map),
      starlink: L.layerGroup(),
    };

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Alterna entre Google Mapa HD e Google Satélite Híbrido HD
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !tileLayerRef.current) return;

    const lyrs = mapStyle === 'roadmap' ? 'm' : 'y';
    tileLayerRef.current.setUrl(
      `https://mt{s}.google.com/vt/lyrs=${lyrs}&hl=pt-BR&scale=2&x={x}&y={y}&z={z}`
    );
  }, [mapStyle]);

  // Atualiza rotas e marcadores dinamicamente conforme Veículo, Cenário e km/dia
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    const { route, mainStops, fuel, overnight, oil, borders, starlink } = layersRef.current;
    Object.values(layersRef.current).forEach((g) => g.clearLayers());

    // 1. Traçado da Rota (Ida em Azul, Chile em Esmeralda, Volta em Âmbar)
    const wps = calc.waypoints;
    const barilocheIdx = wps.findIndex((w) => w.mainStopId === 'bariloche');
    const chileEndIdx = wps.findIndex((w) => w.name.includes('Retorno a Bariloche'));

    const outboundCoords = wps.slice(0, barilocheIdx + 1).map((w) => [w.lat, w.lng]);
    if (outboundCoords.length > 1) {
      L.polyline(outboundCoords, {
        color: '#0284c7',
        weight: 4.5,
        opacity: 0.9,
      })
        .bindPopup('<strong>Rota de Ida</strong><br/>Teresina → Bariloche')
        .addTo(route);
    }

    if (chileEndIdx > barilocheIdx) {
      const chileCoords = wps.slice(barilocheIdx, chileEndIdx + 1).map((w) => [w.lat, w.lng]);
      L.polyline(chileCoords, {
        color: '#059669',
        weight: 4.5,
        opacity: 0.92,
        dashArray: '8 6',
      })
        .bindPopup('<strong>Esticada ao Chile</strong><br/>Bariloche ↔ Puerto Varas & Frutillar')
        .addTo(route);
    }

    const returnStartIdx = chileEndIdx > barilocheIdx ? chileEndIdx : barilocheIdx;
    const returnCoords = wps.slice(returnStartIdx).map((w) => [w.lat, w.lng]);
    if (returnCoords.length > 1) {
      L.polyline(returnCoords, {
        color: '#d97706',
        weight: 4,
        opacity: 0.88,
        dashArray: '10 6',
      })
        .bindPopup(
          `<strong>Rota de Volta</strong><br/>${
            calc.scenario.hasBolivia ? 'Subindo pela Bolívia (Uyuni & Sucre) → Corumbá → Teresina' : 'Retorno via Rosário / Uruguaiana → Teresina'
          }`
        )
        .addTo(route);
    }

    // Origem: Teresina
    L.marker([-5.0919, -42.8034], { icon: makeCircleIcon('#0f172a', '🏁', 34) })
      .bindPopup(
        `<div style="min-width:180px">
          <div style="font-weight:700;font-size:14px;color:#0f172a">Teresina (PI) — Origem & Chegada</div>
          <div style="font-size:12px;color:#475569;margin-top:4px">Gasolina ANP: R$ 6,46/L<br/>Distância total: ${calc.grandTotalKm.toLocaleString('pt-BR')} km</div>
        </div>`
      )
      .addTo(mainStops);

    // 2. Cidades Principais
    calc.activeStopsList.forEach((stopId) => {
      const dest = MAIN_DESTINATIONS[stopId];
      const days = config.stayDays[stopId] || 0;
      const pinColor = stopId === 'bariloche' ? '#0369a1' : '#7c3aed';
      const marker = L.marker([dest.lat, dest.lng], {
        icon: makeCircleIcon(pinColor, dest.flag, 36),
        zIndexOffset: 500,
      });
      marker.bindPopup(
        `<div style="width:230px">
          <img src="${dest.placeImage}" alt="${dest.city}" style="width:100%;height:110px;object-fit:cover;border-radius:8px;margin-bottom:8px"/>
          <div style="font-weight:700;font-size:14px;color:#0f172a">${dest.flag} ${dest.city}</div>
          <div style="font-size:12px;color:#0369a1;font-weight:600;margin-top:2px">${days} dia(s) configurados • ${formatBRL(
            config.mainLodgingPrices[stopId] ?? dest.defaultLodgingPerNight
          )}/noite</div>
          <p style="font-size:11.5px;color:#475569;margin:6px 0">${dest.tagline}</p>
          <div style="font-size:11px;color:#0f172a"><strong>Comida típica:</strong> ${dest.cuisine.name}</div>
        </div>`
      );
      marker.addTo(mainStops);
    });

    // 3. Paradas de Abastecimento (diferentes entre Carro e Motos!)
    calc.fuelStops.forEach((st, i) => {
      L.marker([st.lat, st.lng], {
        icon: makeCircleIcon(config.vehicleMode === 'car' ? '#0284c7' : '#e11d48', '⛽', 24),
      })
        .bindPopup(
          `<div style="min-width:190px">
            <div style="font-weight:700;font-size:13px;color:#0f172a">Abastecimento #${i + 1}</div>
            <div style="font-size:12px;color:#334155;margin-top:2px">Próx. a <strong>${st.nearCity}</strong></div>
            <div style="font-size:11.5px;color:#475569;margin-top:4px">
              • KM acumulado: <strong>${st.km.toLocaleString('pt-BR')} km</strong><br/>
              • Preço estimado: <strong>R$ ${st.fuelPrice.toFixed(2).replace('.', ',')}/L</strong> (${st.country})<br/>
              • Perfil: ${st.vehicleLabel}
            </div>
          </div>`
        )
        .addTo(fuel);
    });

    // 4. Paradas de Pernoite na Estrada (dinâmicas pelo slider km/dia)
    calc.transitOvernightStops.forEach((st) => {
      L.marker([st.lat, st.lng], {
        icon: makeCircleIcon('#4f46e5', '🛏️', 26),
        zIndexOffset: 200,
      })
        .bindPopup(
          `<div style="min-width:190px">
            <div style="font-weight:700;font-size:13px;color:#0f172a">Pernoite na Estrada #${st.stopNumber}</div>
            <div style="font-size:12px;color:#334155;margin-top:2px">Região de <strong>${st.nearCity}</strong></div>
            <div style="font-size:11.5px;color:#475569;margin-top:4px">
              • KM acumulado: <strong>${st.km.toLocaleString('pt-BR')} km</strong><br/>
              • Ritmo atual: ${config.kmPerDay} km/dia<br/>
              • ${
                config.vehicleMode === 'car'
                  ? 'Elegível para dormir no Fox ou hotel econômico (~' + formatBRL(config.transitHotelPrice) + ')'
                  : 'Hotel / Pousada econômica (~' + formatBRL(config.transitHotelPrice) + ')'
              }
            </div>
          </div>`
        )
        .addTo(overnight);
    });

    // 5. Trocas de Óleo na Estrada
    calc.oilStops.forEach((st) => {
      L.marker([st.lat, st.lng], {
        icon: makeCircleIcon('#d97706', '🛢️', 30),
        zIndexOffset: 350,
      })
        .bindPopup(
          `<div style="min-width:210px">
            <div style="font-weight:700;font-size:13px;color:#b45309">Troca de Óleo — ${st.vehicle}</div>
            <div style="font-size:12px;color:#0f172a;margin-top:3px">Marca de <strong>${st.km.toLocaleString('pt-BR')} km</strong> (próx. ${st.nearCity})</div>
            <div style="font-size:11.5px;color:#475569;margin-top:4px">
              • Óleo: ${st.oilSpec}<br/>
              • Custo estimado: <strong>${formatBRL(st.cost)}</strong>
            </div>
          </div>`
        )
        .addTo(oil);
    });

    // 6. Fronteiras Internacionais
    wps
      .filter((w) => w.isBorder)
      .forEach((b) => {
        L.marker([b.lat, b.lng], {
          icon: makeCircleIcon('#dc2626', '🛂', 28),
          zIndexOffset: 300,
        })
          .bindPopup(
            `<div style="min-width:210px">
              <div style="font-weight:700;font-size:13px;color:#b91c1c">Fronteira: ${b.name}</div>
              <div style="font-size:11.5px;color:#334155;margin-top:4px">${b.borderNote}</div>
            </div>`
          )
          .addTo(borders);
      });

    // 7. Cobertura Starlink (6 países 2026)
    STARLINK_COVERAGE_POLYGONS.forEach((poly) => {
      L.polygon(poly.coords, {
        color: poly.color,
        weight: 1.5,
        fillColor: poly.color,
        fillOpacity: 0.16,
      })
        .bindPopup(
          `<div style="min-width:190px">
            <div style="font-weight:700;font-size:13px;color:#0f172a">📡 Starlink: ${poly.country}</div>
            <div style="font-size:11.5px;color:#475569;margin-top:3px">${
              poly.status === 'active-new'
                ? 'Cobertura comercial ativada em Fev/2026 (Decreto 5509)! Funciona com plano Viagem Ilimitado.'
                : 'Cobertura oficial Starlink ativa em rodovias e áreas remotas (limite de 60 dias em roaming).'
            }</div>
          </div>`
        )
        .addTo(starlink);
    });

    // Sincroniza visibilidade das camadas
    Object.entries(activeLayers).forEach(([key, visible]) => {
      const grp = layersRef.current[key];
      if (!grp) return;
      if (visible && !map.hasLayer(grp)) map.addLayer(grp);
      if (!visible && map.hasLayer(grp)) map.removeLayer(grp);
    });
  }, [calc, config, activeLayers]);

  const toggleLayer = (key) => {
    setActiveLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFitRoute = () => {
    const map = mapInstanceRef.current;
    if (!map || !calc.waypoints.length) return;
    const bounds = L.latLngBounds(calc.waypoints.map((w) => [w.lat, w.lng]));
    map.fitBounds(bounds, { padding: [32, 32], maxZoom: 6 });
  };

  const flyToPoint = (lat, lng, zoom = 9) => {
    const map = mapInstanceRef.current;
    if (!map) return;
    map.flyTo([lat, lng], zoom, { duration: 1.0 });
  };

  const borderStops = calc.waypoints.filter((w) => w.isBorder);

  return (
    <div className="space-y-4 animate-fade-up">
      {/* Barra de controles do mapa */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" /> Camadas:
          </span>
          {[
            { key: 'mainStops', label: 'Cidades Principais', icon: MapPin, activeCls: 'bg-violet-50 text-violet-700 border-violet-300' },
            {
              key: 'fuel',
              label: `Abastecimentos (${calc.fuelStops.length})`,
              icon: Fuel,
              activeCls: config.vehicleMode === 'car' ? 'bg-sky-50 text-sky-700 border-sky-300' : 'bg-rose-50 text-rose-700 border-rose-300',
            },
            { key: 'overnight', label: `Pernoites (${calc.transitOvernightStops.length})`, icon: BedDouble, activeCls: 'bg-indigo-50 text-indigo-700 border-indigo-300' },
            { key: 'oil', label: `Troca de Óleo (${calc.oilStops.length})`, icon: Wrench, activeCls: 'bg-amber-50 text-amber-800 border-amber-300' },
            { key: 'borders', label: `Fronteiras (${borderStops.length})`, icon: Flag, activeCls: 'bg-red-50 text-red-700 border-red-300' },
            { key: 'starlink', label: 'Cobertura Starlink', icon: Wifi, activeCls: 'bg-emerald-50 text-emerald-700 border-emerald-300' },
          ].map(({ key, label, icon: Icon, activeCls }) => (
            <button
              key={key}
              onClick={() => toggleLayer(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 cursor-pointer ${
                activeLayers[key] ? activeCls : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            <button
              onClick={() => setMapStyle('roadmap')}
              className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                mapStyle === 'roadmap' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Google HD
            </button>
            <button
              onClick={() => setMapStyle('hybrid')}
              className={`px-2.5 py-1 rounded-md font-medium transition cursor-pointer ${
                mapStyle === 'hybrid' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Satélite HD
            </button>
          </div>
          <button
            onClick={handleFitRoute}
            className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Crosshair className="w-3.5 h-3.5" />
            Enquadrar Rota
          </button>
        </div>
      </div>

      {/* Mapa + Painel lateral de paradas clicáveis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm relative">
          <div ref={mapContainerRef} className="w-full h-[540px] lg:h-[600px]" />

          {/* Legenda flutuante */}
          <div className="absolute bottom-3 left-3 z-[400] bg-white/95 backdrop-blur-sm border border-slate-200 rounded-xl px-3 py-2 text-[11px] shadow-md flex flex-wrap gap-3">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="w-4 h-1 rounded bg-sky-600 inline-block" /> Ida ({calc.outboundKm.toLocaleString('pt-BR')} km)
            </span>
            {calc.includeChile && (
              <span className="flex items-center gap-1.5 font-medium text-slate-700">
                <span className="w-4 h-1 rounded bg-emerald-600 inline-block" /> Chile
              </span>
            )}
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="w-4 h-1 rounded bg-amber-600 inline-block" /> Volta ({calc.returnKm.toLocaleString('pt-BR')} km)
            </span>
            <span className="text-slate-400">• Zoom travado (min 4 / max 18 HD)</span>
          </div>
        </div>

        {/* Lista interativa de paradas */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[540px] lg:h-[600px]">
          <div className="p-3.5 border-b border-slate-100">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-sky-600" />
              Paradas Calculadas ({config.vehicleMode === 'car' ? 'VW Fox 1.6' : 'MT-03 + Mirage 250'})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Clique em qualquer parada para dar zoom em HD no mapa.
            </p>
            <div className="grid grid-cols-4 gap-1 mt-3 bg-slate-100 p-1 rounded-xl text-[11px] font-semibold">
              {[
                { id: 'fuel', label: `Postos (${calc.fuelStops.length})` },
                { id: 'overnight', label: `Dormir (${calc.transitOvernightStops.length})` },
                { id: 'oil', label: `Óleo (${calc.oilStops.length})` },
                { id: 'borders', label: `Aduana (${borderStops.length})` },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setListTab(t.id)}
                  className={`py-1.5 px-1 rounded-lg transition cursor-pointer ${
                    listTab === t.id ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {listTab === 'fuel' &&
              calc.fuelStops.map((st, idx) => (
                <button
                  key={st.id}
                  onClick={() => flyToPoint(st.lat, st.lng, 10)}
                  className="w-full text-left p-2.5 rounded-xl border border-slate-100 hover:border-sky-300 hover:bg-sky-50/50 transition flex items-center justify-between gap-2 cursor-pointer"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      ⛽ #{idx + 1} • Próx. {st.nearCity}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {st.km.toLocaleString('pt-BR')} km • {st.road}
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 shrink-0">
                    R$ {st.fuelPrice.toFixed(2).replace('.', ',')}/L
                  </span>
                </button>
              ))}

            {listTab === 'overnight' &&
              calc.transitOvernightStops.map((st) => (
                <button
                  key={st.id}
                  onClick={() => flyToPoint(st.lat, st.lng, 10)}
                  className="w-full text-left p-2.5 rounded-xl border border-slate-100 hover:border-indigo-300 hover:bg-indigo-50/50 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">
                      🛏️ Pernoite #{st.stopNumber} • {st.nearCity}
                    </span>
                    <span className="text-[11px] font-semibold text-indigo-700">
                      {st.km.toLocaleString('pt-BR')} km
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {st.country} • {config.vehicleMode === 'car' ? 'Hotel econômico ou dormir no Fox' : 'Hotel econômico (~' + formatBRL(config.transitHotelPrice) + ')'}
                  </div>
                </button>
              ))}

            {listTab === 'oil' &&
              calc.oilStops.map((st) => (
                <button
                  key={st.id}
                  onClick={() => flyToPoint(st.lat, st.lng, 10)}
                  className="w-full text-left p-3 rounded-xl border border-amber-200 bg-amber-50/40 hover:bg-amber-50 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-amber-900">🛢️ {st.vehicle}</span>
                    <span className="text-xs font-bold text-amber-700">{formatBRL(st.cost)}</span>
                  </div>
                  <div className="text-[11px] text-slate-700 mt-1">
                    Aos <strong>{st.km.toLocaleString('pt-BR')} km</strong> — próx. a <strong>{st.nearCity}</strong>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{st.oilSpec}</div>
                </button>
              ))}

            {listTab === 'borders' &&
              borderStops.map((b, i) => (
                <button
                  key={`${b.name}-${i}`}
                  onClick={() => flyToPoint(b.lat, b.lng, 11)}
                  className="w-full text-left p-3 rounded-xl border border-red-100 bg-red-50/40 hover:bg-red-50 transition cursor-pointer"
                >
                  <div className="text-xs font-bold text-red-900 flex items-center gap-1">
                    🛂 {b.name}
                  </div>
                  <div className="text-[11px] text-slate-600 mt-1">{b.borderNote}</div>
                </button>
              ))}
          </div>

          {activeLayers.starlink && (
            <div className="p-3 border-t border-emerald-100 bg-emerald-50/60 text-[11px] text-emerald-900 flex items-start gap-2 rounded-b-2xl">
              <AlertTriangle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>
                <strong>Starlink 2026:</strong> Todos os 6 países (incluindo a <strong>Bolívia</strong>, ativa desde Fev/2026) possuem cobertura oficial no plano Viagem Ilimitado (até 60 dias em roaming).
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Atalhos rápidos para as Cidades Principais */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
          Ir direto no mapa para os Destinos Principais da Rota
        </div>
        <div className="flex flex-wrap gap-2">
          {calc.activeStopsList.map((stopId) => {
            const d = MAIN_DESTINATIONS[stopId];
            return (
              <div key={stopId} className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 overflow-hidden">
                <button
                  onClick={() => flyToPoint(d.lat, d.lng, 12)}
                  className="px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-sky-50 hover:text-sky-700 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{d.flag}</span>
                  <span>{d.city}</span>
                  <span className="text-[11px] text-slate-500">({config.stayDays[stopId]}d)</span>
                </button>
                <button
                  onClick={() => onSelectDestination(stopId)}
                  className="px-2.5 py-2 border-l border-slate-200 text-[11px] font-medium text-sky-700 hover:bg-sky-100 transition cursor-pointer"
                >
                  Ver guia →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
