import {
  CONNECTIVITY_OPTIONS,
  DOCUMENTATION_CHECKLIST,
  MAIN_DESTINATIONS,
  ROUTE_SCENARIOS,
  VEHICLES,
} from '../data/expeditionData';

// Interpola um ponto geográfico ao longo dos waypoints em uma distância alvo (km)
function interpolateAlongRoute(waypoints, targetKm) {
  let acc = 0;
  for (let i = 1; i < waypoints.length; i++) {
    const prev = waypoints[i - 1];
    const curr = waypoints[i];
    const segKm = curr.kmFromPrev || 0;
    if (acc + segKm >= targetKm && segKm > 0) {
      const ratio = Math.max(0, Math.min(1, (targetKm - acc) / segKm));
      return {
        lat: prev.lat + (curr.lat - prev.lat) * ratio,
        lng: prev.lng + (curr.lng - prev.lng) * ratio,
        nearCity: ratio < 0.45 ? prev.name : curr.name,
        region: ratio < 0.45 ? prev.region : curr.region,
        country: ratio < 0.45 ? prev.country : curr.country,
        fuelPrice: ratio < 0.45 ? prev.fuelPrice : curr.fuelPrice,
        road: curr.road || prev.road,
      };
    }
    acc += segKm;
  }
  const last = waypoints[waypoints.length - 1];
  return {
    lat: last.lat,
    lng: last.lng,
    nearCity: last.name,
    region: last.region,
    country: last.country,
    fuelPrice: last.fuelPrice,
    road: last.road,
  };
}

export function calculateExpedition(config) {
  const scenario = ROUTE_SCENARIOS[config.scenarioId] || ROUTE_SCENARIOS.complete_6;
  const includeChile = config.stayDays.chile > 0;
  const waypoints = scenario.buildWaypoints(includeChile);

  // Acumular km em cada waypoint
  let runningKm = 0;
  const enrichedWaypoints = waypoints.map((wp, idx) => {
    runningKm += wp.kmFromPrev || 0;
    return { ...wp, index: idx, cumulativeKm: runningKm };
  });

  // Se o usuário escolheu usar Balsa (Buquebus) Colônia → Buenos Aires (quando passa no Uruguai), reduz 370 km de estrada e soma custo da balsa
  const ferrySavingsKm = scenario.hasUruguay && config.useUruguayFerry ? 370 : 0;
  const totalRouteKm = Math.max(1000, runningKm - ferrySavingsKm);

  // Km extra estimado em passeios locais (ex: Circuito Chico, Cerro Catedral, Puerto Varas)
  const localExcursionKm =
    (config.stayDays.bariloche > 0 ? 350 : 0) +
    (includeChile ? 140 : 0) +
    (scenario.hasUruguay && config.stayDays.uruguai > 0 ? 60 : 0);

  const grandTotalKm = totalRouteKm + localExcursionKm;

  // 1. COMBUSTÍVEL POR PAÍS/ESTADO (usando preços reais de cada segmento!)
  const fuelByRegionMap = {};
  for (let i = 1; i < enrichedWaypoints.length; i++) {
    const wp = enrichedWaypoints[i];
    const segKm = wp.kmFromPrev || 0;
    const key = `${wp.country} (${wp.region})`;
    if (!fuelByRegionMap[key]) {
      fuelByRegionMap[key] = {
        key,
        country: wp.country,
        region: wp.region,
        km: 0,
        priceBRL: wp.fuelPrice,
      };
    }
    fuelByRegionMap[key].km += segKm;
  }
  // Adiciona passeios locais em Bariloche (AR) e Chile (CL)
  if (localExcursionKm > 0) {
    const arKey = 'Argentina (AR)';
    if (fuelByRegionMap[arKey]) fuelByRegionMap[arKey].km += 350;
    if (includeChile && fuelByRegionMap['Chile (CL)']) fuelByRegionMap['Chile (CL)'].km += 140;
  }
  // Desconta ferry se selecionado (remove da Argentina)
  if (ferrySavingsKm > 0 && fuelByRegionMap['Argentina (AR)']) {
    fuelByRegionMap['Argentina (AR)'].km = Math.max(0, fuelByRegionMap['Argentina (AR)'].km - ferrySavingsKm);
  }

  const fuelByRegion = Object.values(fuelByRegionMap).map((seg) => {
    const foxLiters = seg.km / config.foxKmPerLiter;
    const mt03Liters = seg.km / config.mt03KmPerLiter;
    const mirageLiters = seg.km / config.mirageKmPerLiter;
    return {
      ...seg,
      foxLiters,
      foxCost: foxLiters * seg.priceBRL,
      mt03Liters,
      mt03Cost: mt03Liters * seg.priceBRL,
      mirageLiters,
      mirageCost: mirageLiters * seg.priceBRL,
      motosTotalLiters: mt03Liters + mirageLiters,
      motosTotalCost: (mt03Liters + mirageLiters) * seg.priceBRL,
    };
  });

  const fuelSummary = {
    foxLiters: fuelByRegion.reduce((s, r) => s + r.foxLiters, 0),
    foxCost: fuelByRegion.reduce((s, r) => s + r.foxCost, 0),
    mt03Liters: fuelByRegion.reduce((s, r) => s + r.mt03Liters, 0),
    mt03Cost: fuelByRegion.reduce((s, r) => s + r.mt03Cost, 0),
    mirageLiters: fuelByRegion.reduce((s, r) => s + r.mirageLiters, 0),
    mirageCost: fuelByRegion.reduce((s, r) => s + r.mirageCost, 0),
  };
  fuelSummary.motosTotalLiters = fuelSummary.mt03Liters + fuelSummary.mirageLiters;
  fuelSummary.motosTotalCost = fuelSummary.mt03Cost + fuelSummary.mirageCost;
  fuelSummary.activeCost = config.vehicleMode === 'car' ? fuelSummary.foxCost : fuelSummary.motosTotalCost;
  fuelSummary.activeLiters = config.vehicleMode === 'car' ? fuelSummary.foxLiters : fuelSummary.motosTotalLiters;

  // 2. PARADAS DE ABASTECIMENTO NO MAPA (diferentes entre Carro e Motos!)
  const safeRangeKm = config.vehicleMode === 'car' ? VEHICLES.car.safeRangeKm : VEHICLES.motos.bikes[0].safeRangeKm;
  const fuelStops = [];
  for (let km = safeRangeKm; km < runningKm - 80; km += safeRangeKm) {
    const pt = interpolateAlongRoute(enrichedWaypoints, km);
    fuelStops.push({
      id: `fuel-${km}`,
      km: Math.round(km),
      ...pt,
      vehicleLabel: config.vehicleMode === 'car' ? 'Abastecimento Fox (~430 km)' : 'Abastecimento Motos (~210 km)',
    });
  }

  // 3. TROCAS DE ÓLEO NA ESTRADA (com pontos exatos no mapa e custos separados!)
  const foxOilUnit =
    VEHICLES.car.oilLitersPerChange * config.foxOilPrice +
    VEHICLES.car.filterPrice +
    VEHICLES.car.laborPrice;
  const mt03OilUnit =
    VEHICLES.motos.bikes[0].oilLitersPerChange * config.motulOilPrice +
    VEHICLES.motos.bikes[0].filterPrice +
    VEHICLES.motos.bikes[0].laborPrice;
  const mirageOilUnit =
    VEHICLES.motos.bikes[1].oilLitersPerChange * config.motulOilPrice +
    VEHICLES.motos.bikes[1].filterPrice +
    VEHICLES.motos.bikes[1].laborPrice;

  const oilStops = [];
  const foxOilStops = [];
  for (let km = VEHICLES.car.oilIntervalKm; km < grandTotalKm; km += VEHICLES.car.oilIntervalKm) {
    const pt = interpolateAlongRoute(enrichedWaypoints, Math.min(km, runningKm - 50));
    foxOilStops.push({
      id: `oil-fox-${km}`,
      vehicle: 'VW Fox 1.6',
      oilSpec: 'VW Maxi Performance 5W-40 (4,0 L + filtro)',
      km,
      cost: foxOilUnit,
      ...pt,
    });
  }

  const mt03OilStops = [];
  for (let km = VEHICLES.motos.bikes[0].oilIntervalKm; km < grandTotalKm; km += VEHICLES.motos.bikes[0].oilIntervalKm) {
    const pt = interpolateAlongRoute(enrichedWaypoints, Math.min(km, runningKm - 50));
    mt03OilStops.push({
      id: `oil-mt03-${km}`,
      vehicle: 'Yamaha MT-03',
      oilSpec: 'Motul 5100 10W-40 (2,1 L + filtro)',
      km,
      cost: mt03OilUnit,
      ...pt,
    });
  }

  const mirageOilStops = [];
  for (let km = VEHICLES.motos.bikes[1].oilIntervalKm; km < grandTotalKm; km += VEHICLES.motos.bikes[1].oilIntervalKm) {
    const pt = interpolateAlongRoute(enrichedWaypoints, Math.min(km, runningKm - 50));
    mirageOilStops.push({
      id: `oil-mirage-${km}`,
      vehicle: 'Kasinski Mirage 250',
      oilSpec: 'Motul 5100 10W-40 (1,5 L + filtro)',
      km,
      cost: mirageOilUnit,
      ...pt,
    });
  }

  if (config.vehicleMode === 'car') {
    oilStops.push(...foxOilStops);
  } else {
    oilStops.push(...mt03OilStops, ...mirageOilStops);
  }
  oilStops.sort((a, b) => a.km - b.km);

  // Revisão pré-viagem (1 troca antes de sair + revisão básica)
  const oilSummary = {
    foxChangesOnRoad: foxOilStops.length,
    foxRoadCost: foxOilStops.length * foxOilUnit,
    foxUnitCost: foxOilUnit,
    mt03ChangesOnRoad: mt03OilStops.length,
    mt03RoadCost: mt03OilStops.length * mt03OilUnit,
    mt03UnitCost: mt03OilUnit,
    mirageChangesOnRoad: mirageOilStops.length,
    mirageRoadCost: mirageOilStops.length * mirageOilUnit,
    mirageUnitCost: mirageOilUnit,
    preTripMaintenance: config.vehicleMode === 'car' ? 650 : 950, // revisão pré-viagem + 1ª troca antes de sair
  };
  oilSummary.motosRoadCost = oilSummary.mt03RoadCost + oilSummary.mirageRoadCost;
  oilSummary.activeRoadCost = config.vehicleMode === 'car' ? oilSummary.foxRoadCost : oilSummary.motosRoadCost;
  oilSummary.activeTotalMaintenance = oilSummary.activeRoadCost + oilSummary.preTripMaintenance;

  // 4. DIAS DE VIAGEM, PARADAS DE PERNOITE E DATA DE SAÍDA (mirando 15 de Agosto em Bariloche!)
  // Nota: o trecho Bariloche ↔ Puerto Varas (690 km ida/volta) acontece dentro dos dias de estadia no Chile, não como dia extra de trânsito.
  const barilocheWp = enrichedWaypoints.find((w) => w.mainStopId === 'bariloche');
  const outboundKm = barilocheWp ? Math.max(500, barilocheWp.cumulativeKm - ferrySavingsKm) : totalRouteKm / 2;
  const chileLoopKm = includeChile ? 690 : 0;
  const returnKm = Math.max(500, totalRouteKm - outboundKm - chileLoopKm);

  const outboundDrivingDays = Math.ceil(outboundKm / config.kmPerDay);
  const returnDrivingDays = Math.ceil(returnKm / config.kmPerDay);
  const totalDrivingDays = outboundDrivingDays + returnDrivingDays;

  // Dias de estadia nas cidades principais ativas neste cenário (com trava rígida de máx. 30 dias!)
  const activeStopsList = scenario.activeMainStops.filter((id) => (config.stayDays[id] || 0) > 0);
  const outboundStayDays =
    (scenario.hasParaguay ? config.stayDays.paraguai || 0 : 0) +
    (scenario.hasUruguay ? config.stayDays.uruguai || 0 : 0);
  const barilocheStayDays = config.stayDays.bariloche || 0;
  const chileStayDays = includeChile ? config.stayDays.chile || 0 : 0;
  const boliviaStayDays = scenario.hasBolivia ? config.stayDays.bolivia || 0 : 0;

  const totalMainStayDays = outboundStayDays + barilocheStayDays + chileStayDays + boliviaStayDays;
  const totalTripDays = totalDrivingDays + totalMainStayDays;
  const remainingVacationDays = Math.max(0, 30 - totalTripDays);
  const minKmPerDayFor30Days = Math.min(
    1000,
    Math.max(200, Math.ceil((outboundKm + returnKm) / Math.max(1, 30 - totalMainStayDays)))
  );

  // Calcula data sugerida de saída para chegar em Bariloche em 15 de Agosto do ano alvo!
  const targetArrivalDate = new Date(config.targetYear, 7, 15); // 15 de Agosto (mês 7 em JS)
  const daysBeforeBariloche = outboundDrivingDays + outboundStayDays;
  const suggestedDepartureDate = new Date(targetArrivalDate);
  suggestedDepartureDate.setDate(targetArrivalDate.getDate() - daysBeforeBariloche);
  const suggestedReturnDate = new Date(suggestedDepartureDate);
  suggestedReturnDate.setDate(suggestedDepartureDate.getDate() + totalTripDays);

  // Paradas de pernoite na estrada (dinâmicas pelo slider km/dia!)
  const transitOvernightStops = [];
  for (let d = 1; d < totalDrivingDays; d++) {
    const km = d * config.kmPerDay;
    if (km < runningKm - 150) {
      const pt = interpolateAlongRoute(enrichedWaypoints, km);
      // Evita duplicar exatamente sobre uma cidade principal já listada
      const nearMain = Object.values(MAIN_DESTINATIONS).some(
        (m) => Math.hypot(m.lat - pt.lat, m.lng - pt.lng) < 0.7
      );
      if (!nearMain) {
        transitOvernightStops.push({
          id: `sleep-${d}`,
          stopNumber: transitOvernightStops.length + 1,
          km: Math.round(km),
          ...pt,
        });
      }
    }
  }

  // 5. HOSPEDAGEM (incluindo noites dormindo no Fox!)
  const transitNightsTotal = Math.max(0, totalDrivingDays - 1);
  const carSleepNights =
    config.vehicleMode === 'car'
      ? Math.min(config.carSleepNights, transitNightsTotal)
      : 0;
  const paidTransitNights = Math.max(0, transitNightsTotal - carSleepNights);
  const transitLodgingCost = paidTransitNights * config.transitHotelPrice;
  const carSleepSavings = carSleepNights * config.transitHotelPrice;

  const mainStopsLodgingBreakdown = activeStopsList.map((stopId) => {
    const dest = MAIN_DESTINATIONS[stopId];
    const nights = config.stayDays[stopId] || 0;
    const rate = config.mainLodgingPrices[stopId] ?? dest.defaultLodgingPerNight;
    return {
      stopId,
      city: dest.city,
      country: dest.country,
      nights,
      rate,
      total: nights * rate,
    };
  });
  const mainLodgingCost = mainStopsLodgingBreakdown.reduce((s, x) => s + x.total, 0);
  const totalLodgingCost = transitLodgingCost + mainLodgingCost;

  // 6. ALIMENTAÇÃO (PF na estrada + Refeições típicas nas cidades principais + Opção cozinhar no Carro OU na Moto!)
  // 2 refeições principais/dia + lanches/café (~R$ 30/dia casal)
  const snacksTotal = totalTripDays * 30;
  const totalRoadMeals = totalDrivingDays * 2; // almoço e jantar na estrada
  let cookedRoadMeals = 0;
  if (config.cookingMode === 'lunch_only') {
    cookedRoadMeals = totalDrivingDays;
  } else if (config.cookingMode === 'both_road') {
    cookedRoadMeals = totalRoadMeals;
  } else if (config.cookingMode === 'custom') {
    cookedRoadMeals = Math.min(config.customCookedMeals, totalRoadMeals + totalMainStayDays);
  }

  const paidRoadMeals = Math.max(0, totalRoadMeals - cookedRoadMeals);
  const roadMealsOutsideCost = paidRoadMeals * (config.pfPricePerPerson * 2);

  // Nas cidades principais: almoço normal/típico + jantar típico mais caprichado
  let mainCityMealsCost = 0;
  let mainCitySpecialCount = 0;
  activeStopsList.forEach((stopId) => {
    const dest = MAIN_DESTINATIONS[stopId];
    const days = config.stayDays[stopId] || 0;
    const specialMeal = config.mainMealPrices[stopId] ?? dest.defaultSpecialMealCasal;
    // 1 refeição típica caprichada + 1 refeição regular por dia na cidade principal
    mainCitySpecialCount += days;
    mainCityMealsCost += days * (specialMeal + config.pfPricePerPerson * 2);
  });

  // Se o modo custom cozinhou mais do que as refeições de estrada, abate também nas cidades principais
  const extraCookedInCities = Math.max(0, cookedRoadMeals - totalRoadMeals);
  mainCityMealsCost = Math.max(0, mainCityMealsCost - extraCookedInCities * (config.pfPricePerPerson * 2));

  const cookingIngredientsCost = cookedRoadMeals * config.cookedMealCostCasal;
  const stoveKitCost = cookedRoadMeals > 0 && config.includeStoveKitCost ? 240 : 0;

  const totalFoodWithoutCooking =
    totalRoadMeals * (config.pfPricePerPerson * 2) +
    activeStopsList.reduce((acc, stopId) => {
      const dest = MAIN_DESTINATIONS[stopId];
      const days = config.stayDays[stopId] || 0;
      const specialMeal = config.mainMealPrices[stopId] ?? dest.defaultSpecialMealCasal;
      return acc + days * (specialMeal + config.pfPricePerPerson * 2);
    }, 0) +
    snacksTotal;

  const totalFoodCost = roadMealsOutsideCost + mainCityMealsCost + cookingIngredientsCost + snacksTotal + stoveKitCost;
  const cookingSavings = Math.max(0, totalFoodWithoutCooking - (totalFoodCost - stoveKitCost));

  // 7. CONECTIVIDADE (Starlink Mini + Plano + eSIM / Pós-pago)
  let connectivityCost = 0;
  const connectivityItems = [];

  if (config.useStarlink) {
    const planObj = CONNECTIVITY_OPTIONS.starlink.plans[config.starlinkPlan] || CONNECTIVITY_OPTIONS.starlink.plans.unlimited;
    if (config.includeStarlinkHardware) {
      connectivityCost += config.starlinkHardwarePrice;
      connectivityItems.push({ label: 'Kit Antena Starlink Mini (Compra)', cost: config.starlinkHardwarePrice });
      connectivityCost += CONNECTIVITY_OPTIONS.starlink.mountCost;
      connectivityItems.push({ label: 'Suporte removível / alimentação 12V', cost: CONNECTIVITY_OPTIONS.starlink.mountCost });
    }
    connectivityCost += planObj.monthlyPrice;
    connectivityItems.push({ label: `Starlink ${planObj.name} (1 mês)`, cost: planObj.monthlyPrice });
  }

  const mobilePlanObj =
    CONNECTIVITY_OPTIONS.mobilePlans.find((p) => p.id === config.mobilePlanId) ||
    CONNECTIVITY_OPTIONS.mobilePlans[0];
  if (mobilePlanObj.pricePerLine > 0) {
    const mobileTotal = mobilePlanObj.pricePerLine * config.mobileLinesCount;
    connectivityCost += mobileTotal;
    connectivityItems.push({
      label: `${mobilePlanObj.name} (${config.mobileLinesCount}x)`,
      cost: mobileTotal,
    });
  }

  // 8. DOCUMENTAÇÃO, SEGUROS, PEDÁGIOS, BALSA & KIT
  const vehicleCount = config.vehicleMode === 'car' ? 1 : 2;
  const cartaVerdeCost = 214 * vehicleCount;
  const soapexCost = includeChile ? 249 * vehicleCount : 0;
  const travelInsuranceCost = config.vehicleMode === 'car' ? 900 : 1300;
  const safetyKitCost = config.vehicleMode === 'car' ? 280 + 180 + 90 : 450 + 90; // kit obrigatório/correntes ou ferramentas moto + adaptadores
  const tollsCost = config.vehicleMode === 'car' ? scenario.estimatedTollsCar : scenario.estimatedTollsMoto;
  const ferryCost = scenario.hasUruguay && config.useUruguayFerry ? (config.vehicleMode === 'car' ? 1150 : 900) : 0;

  const docsAndRoadFeesCost =
    cartaVerdeCost + soapexCost + travelInsuranceCost + safetyKitCost + tollsCost + ferryCost;

  // 9. ATIVIDADES / PASSEIOS NA NEVE E SALAR (opcional configurável)
  const activitiesCost = config.includeActivitiesBudget
    ? (barilocheStayDays > 0 ? 1850 : 0) + // Esqui Cerro Catedral (aluguel roupas/equip + passe 2 dias casal) + teleférico
      (scenario.hasBolivia && boliviaStayDays > 0 ? 520 : 0) + // Tour 4x4 Salar de Uyuni casal
      (includeChile ? 280 : 0) // Saltos del Petrohué + passeios
    : 0;

  // 10. CUSTO OPCIONAL DE COMPRA DA MIRAGE 250 (no modo moto)
  const miragePurchaseCost =
    config.vehicleMode === 'motos' && config.includeMiragePurchase ? config.miragePurchasePrice : 0;

  // SUBTOTAL BASE (valores de hoje — Dez/2026)
  const baseSubtotalToday =
    fuelSummary.activeCost +
    oilSummary.activeTotalMaintenance +
    totalLodgingCost +
    totalFoodCost +
    connectivityCost +
    docsAndRoadFeesCost +
    activitiesCost +
    miragePurchaseCost;

  // MARGEM DE RESERVA DE SEGURANÇA (aplicada sobre custos operacionais da viagem, excluindo compra da moto)
  const operationalBase = baseSubtotalToday - miragePurchaseCost;
  const safetyReserveAmount = operationalBase * (config.safetyReservePercent / 100);
  const totalWithReserveToday = baseSubtotalToday + safetyReserveAmount;

  // PROJEÇÃO DE INFLAÇÃO ATÉ A DATA ALVO (a partir de Dez/2026)
  const currentDate = new Date(2026, 11, 19); // 19 Dez 2026
  const monthsUntilTrip = Math.max(
    1,
    (suggestedDepartureDate.getFullYear() - currentDate.getFullYear()) * 12 +
      (suggestedDepartureDate.getMonth() - currentDate.getMonth())
  );
  const yearsUntilTrip = monthsUntilTrip / 12;

  const inflationFactor = config.applyInflation
    ? Math.pow(1 + config.annualInflationRate / 100, yearsUntilTrip)
    : 1;

  const grandTotalProjected = totalWithReserveToday * inflationFactor;
  const inflationDelta = grandTotalProjected - totalWithReserveToday;

  // PLANO DE POUPANÇA MENSAL (sem rendimento vs CDI/Selic ~0,8% a.m. líquido)
  const monthlySaveNoYield = grandTotalProjected / monthsUntilTrip;
  const r = 0.008; // 0,8% ao mês líquido (conservador p/ Tesouro Selic / CDB 100% CDI)
  const monthlySaveWithCDI =
    monthsUntilTrip > 1
      ? (grandTotalProjected * r) / (Math.pow(1 + r, monthsUntilTrip) - 1)
      : grandTotalProjected;

  return {
    scenario,
    includeChile,
    waypoints: enrichedWaypoints,
    totalRouteKm,
    localExcursionKm,
    grandTotalKm,
    outboundKm,
    returnKm,
    outboundDrivingDays,
    returnDrivingDays,
    totalDrivingDays,
    totalMainStayDays,
    totalTripDays,
    remainingVacationDays,
    minKmPerDayFor30Days,
    exceeds30Days: totalTripDays > 30,
    suggestedDepartureDate,
    targetArrivalDate,
    suggestedReturnDate,
    fuelByRegion,
    fuelSummary,
    fuelStops,
    oilStops,
    foxOilStops,
    mt03OilStops,
    mirageOilStops,
    oilSummary,
    transitOvernightStops,
    transitNightsTotal,
    carSleepNights,
    paidTransitNights,
    transitLodgingCost,
    carSleepSavings,
    mainStopsLodgingBreakdown,
    mainLodgingCost,
    totalLodgingCost,
    cookedRoadMeals,
    paidRoadMeals,
    totalRoadMeals,
    mainCitySpecialCount,
    totalFoodCost,
    cookingSavings,
    stoveKitCost,
    connectivityCost,
    connectivityItems,
    docsBreakdown: {
      cartaVerdeCost,
      soapexCost,
      travelInsuranceCost,
      safetyKitCost,
      tollsCost,
      ferryCost,
    },
    docsAndRoadFeesCost,
    activitiesCost,
    miragePurchaseCost,
    baseSubtotalToday,
    safetyReserveAmount,
    totalWithReserveToday,
    monthsUntilTrip,
    yearsUntilTrip,
    inflationFactor,
    inflationDelta,
    grandTotalProjected,
    monthlySaveNoYield,
    monthlySaveWithCDI,
    activeStopsList,
  };
}

export function formatBRL(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export function formatDateBR(date) {
  if (!date) return '';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
