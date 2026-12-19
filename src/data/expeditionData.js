// Dados reais pesquisados (ANP Dez/2026, Global Petrol Prices 2026, Starlink 2026, seguradoras 2026)
export const EXCHANGE_RATE_USD_BRL = 5.68;

export const FUEL_PRICES_BY_REGION = [
  { code: 'PI', name: 'Piauí (Brasil)', country: 'Brasil', priceBRL: 6.46, source: 'ANP Dez/2026', note: 'Ponto de partida (Teresina)' },
  { code: 'TO', name: 'Tocantins (Brasil)', country: 'Brasil', priceBRL: 6.79, source: 'ANP Dez/2026', note: 'Rota alternativa via TO' },
  { code: 'BA', name: 'Bahia (Brasil)', country: 'Brasil', priceBRL: 6.46, source: 'ANP Dez/2026', note: 'Trecho Oeste Baiano (Barreiras)' },
  { code: 'GO', name: 'Goiás / DF (Brasil)', country: 'Brasil', priceBRL: 6.45, source: 'ANP Dez/2026', note: 'Eixo Brasília / Goiânia / Rio Verde' },
  { code: 'MG', name: 'Minas Gerais (Brasil)', country: 'Brasil', priceBRL: 6.36, source: 'ANP Dez/2026', note: 'Alternativa Triângulo Mineiro' },
  { code: 'MS', name: 'Mato Grosso do Sul (Brasil)', country: 'Brasil', priceBRL: 6.41, source: 'ANP Dez/2026', note: 'Corumbá / Campo Grande / Paranaíba' },
  { code: 'SP', name: 'São Paulo (Brasil)', country: 'Brasil', priceBRL: 6.37, source: 'ANP Dez/2026', note: 'Oeste Paulista (Pres. Prudente)' },
  { code: 'PR', name: 'Paraná (Brasil)', country: 'Brasil', priceBRL: 6.66, source: 'ANP Dez/2026', note: 'Cascavel / Foz do Iguaçu' },
  { code: 'RS', name: 'Rio Grande do Sul (Brasil)', country: 'Brasil', priceBRL: 6.29, source: 'ANP Dez/2026', note: 'Passo Fundo / Uruguaiana' },
  { code: 'PY', name: 'Paraguai', country: 'Paraguai', priceBRL: 6.19, priceUSD: 1.09, source: 'Global Petrol Prices 2026', note: 'Gasolina competitiva na fronteira' },
  { code: 'UY', name: 'Uruguai', country: 'Uruguai', priceBRL: 12.15, priceUSD: 2.14, source: 'Global Petrol Prices 2026', note: 'Mais cara da América do Sul! Abasteça antes de cruzar.' },
  { code: 'AR', name: 'Argentina', country: 'Argentina', priceBRL: 7.55, priceUSD: 1.33, source: 'Global Petrol Prices 2026', note: 'Preços alinhados ao mercado internacional (YPF/Shell/Axion)' },
  { code: 'CL', name: 'Chile', country: 'Chile', priceBRL: 8.12, priceUSD: 1.43, source: 'Global Petrol Prices 2026', note: 'Copec / Shell na Região dos Lagos (93/95 oct)' },
  { code: 'BO', name: 'Bolívia (Tarifa Estrangeiro)', country: 'Bolívia', priceBRL: 7.10, priceUSD: 1.25, source: 'Tarifa B-SISA 2026', note: 'Local subsidiada é ~R$ 3,35/L, mas placas estrangeiras pagam tarifa internacional (~8,68 BOB/L) em espécie.' },
];

export const VEHICLES = {
  car: {
    id: 'car',
    name: 'VW Fox 1.6 8v (2014/2015)',
    shortName: 'VW Fox 1.6',
    subtitle: 'Motor EA111 • 1 veículo para o casal',
    image: './images/fox-2015.jpg',
    defaultKmPerLiter: 11,
    tankLiters: 50,
    safeRangeKm: 430, // ~39L usados com folga segura na Patagônia
    oilName: 'Volkswagen Maxi Performance 5W-40 (100% Sintético VW 508 88)',
    oilLitersPerChange: 4.0,
    defaultOilPricePerLiter: 60,
    filterPrice: 35,
    laborPrice: 60,
    oilIntervalKm: 10000,
    pros: [
      'Conforto térmico total no inverno/neve de Bariloche (ar quente e abrigo contra vento patagônico).',
      'Espaço para fogareiro, galão de água, roupas térmicas pesadas e compras.',
      'Possibilidade real de rebater os bancos e dormir no carro nas paradas de estrada.',
      '1 única Carta Verde e 1 único SOAPEX (metade do custo das 2 motos).',
    ],
    alerts: [
      'Revisão prévia obrigatória: arrefecimento (aditivo anticongelante para temperaturas negativas!), freios, suspensão, bateria e pneus.',
      'Em agosto em Bariloche, tenha ou alugue correntes para neve caso haja gelo na subida ao Cerro Catedral ou Passo Cardenal Samoré.',
    ],
  },
  motos: {
    id: 'motos',
    name: 'Duas Motos: MT-03 + Mirage 250',
    shortName: '2 Motos',
    subtitle: 'Experiência sobre duas rodas (cada um na sua moto)',
    bikes: [
      {
        id: 'mt03',
        name: 'Yamaha MT-03 (2018/2019)',
        colorNote: 'Preta com azul (doc. Azul)',
        image: './images/mt03-blue-black.jpg',
        defaultKmPerLiter: 20,
        tankLiters: 14,
        safeRangeKm: 210,
        oilName: 'Motul 5100 10W-40 Semissintético (Importado • Ester)',
        oilLitersPerChange: 2.1,
        defaultOilPricePerLiter: 80,
        filterPrice: 45,
        laborPrice: 0, // você mesmo faz a troca na moto!
        oilIntervalKm: 5000,
        notes: 'Ótima presença da Yamaha na América do Sul; atenção à autonomia do tanque (14 L) na Ruta 237 / Ruta 40 e na Bolívia.',
      },
      {
        id: 'mirage250',
        name: 'Kasinski Mirage 250',
        colorNote: 'Custom baixa • Ideal para 1,48 m',
        image: './images/mirage-250.jpg',
        defaultKmPerLiter: 22,
        tankLiters: 14,
        safeRangeKm: 220,
        oilName: 'Motul 5100 10W-40 Semissintético (Importado • Ester)',
        oilLitersPerChange: 1.5,
        defaultOilPricePerLiter: 80,
        filterPrice: 35,
        laborPrice: 0, // você mesmo faz a troca na moto!
        oilIntervalKm: 3500,
        defaultPurchasePrice: 12000,
        notes: 'Banco baixo e confortável. Por estar fora de linha, leve kit próprio de peças (cabos, filtro, vela, retificador revisado) e prefira modelo injetado para a altitude da Bolívia.',
      },
    ],
    winterWarning:
      'Atenção de segurança: viajar de moto para Bariloche em agosto (temporada de neve) envolve risco real de gelo negro (hielo negro) no asfalto, temperaturas negativas e rajadas de vento patagônico. Exige vestimenta térmica/impermeável de alto nível, manopla aquecida e flexibilidade caso passos andinos fechem.',
  },
};

export const MAIN_DESTINATIONS = {
  paraguai: {
    id: 'paraguai',
    country: 'Paraguai',
    flag: '🇵🇾',
    city: 'Encarnación & Ruínas de Trinidad',
    tagline: 'Patrimônio UNESCO, cultura guarani e costanera charmosa direto na rota',
    whyChosen:
      'Fica exatamente no eixo de descida de Foz do Iguaçu para a Argentina (sem desvio desnecessário). Une as famosas Ruínas Jesuíticas de Santísima Trinidad del Paraná com a orla moderna de Encarnación.',
    lat: -27.3306,
    lng: -55.8667,
    defaultDays: 1,
    minDays: 0,
    maxDays: 4,
    defaultLodgingPerNight: 150,
    lodgingType: 'Hotel econômico ou pousada perto da Costanera',
    defaultSpecialMealCasal: 95,
    placeImage: './images/dest-paraguai.jpg',
    foodImage: './images/food-paraguai.jpg',
    faunaImage: './images/fauna-paraguai.jpg',
    attractions: [
      'Missões Jesuíticas de Santísima Trinidad del Paraná (Patrimônio Mundial UNESCO — show de luzes à noite)',
      'Costanera de Encarnación e Praia San José ao pôr do sol no Rio Paraná',
      'Compras rápidas em Ciudad del Este (na entrada) ou centro comercial de Encarnación',
    ],
    cuisine: {
      name: 'Chipa, Sopa Paraguaya & Vorí Vorí',
      description: 'Pão de queijo artesanal assado em forno de barro (chipa), bolo salgado de milho com queijo (Sopa Paraguaya) e caldo de bolinhas de milho com frango acompanhados de tereré bem gelado.',
    },
    fauna: {
      name: 'Tucano-toco & Fauna da Bacia do Paraná',
      description: 'Mata subtropical rica em tucanos, maritacas, capivaras nas margens do Rio Paraná e grande variedade de borboletas nas ruínas.',
    },
    tip: 'Aproveite para encher o tanque no Paraguai (~R$ 6,19/L) antes de cruzar a ponte para Posadas na Argentina.',
  },
  uruguai: {
    id: 'uruguai',
    country: 'Uruguai',
    flag: '🇺🇾',
    city: 'Colônia do Sacramento',
    tagline: 'Cidade histórica colonial no Rio da Prata, charme e gastronomia sem desviar da rota',
    whyChosen:
      'Em vez de desviar centenas de quilômetros até Punta del Este, Colônia do Sacramento é Patrimônio Histórico da UNESCO, tem vida cultural vibrante, excelente gastronomia e conecta direto a Buenos Aires (de balsa ou rodovia).',
    lat: -34.4626,
    lng: -57.8400,
    defaultDays: 2,
    minDays: 0,
    maxDays: 5,
    defaultLodgingPerNight: 220,
    lodgingType: 'Casa de temporada (Airbnb) ou pousada próxima ao Bairro Histórico',
    defaultSpecialMealCasal: 165,
    placeImage: './images/dest-uruguai.jpg',
    foodImage: './images/food-uruguai.jpg',
    faunaImage: './images/fauna-uruguai.jpg',
    attractions: [
      'Bairro Histórico colonial (Calle de los Suspiros, Portón de Campo e Farol de Colônia)',
      'Pôr do sol lendário na Rambla às margens do Rio da Prata',
      'Plaza de Toros Real de San Carlos (recém-restaurada) e vinícolas familiares da região',
    ],
    cuisine: {
      name: 'Chivito al Plato, Parrilla & Doce de Leite',
      description: 'Sanduíche/prato icônico de filé grelhado com queijo derretido, ovo, presunto e batatas; parrilla uruguaia na brasa de lenha e alfajores artesanais.',
    },
    fauna: {
      name: 'Capivaras (Carpinchos) & Aves do Prata',
      description: 'Os rios e estuários uruguaios abrigam bandos tranquilos de capivaras (carpinchos), quero-queros e garças ao longo das rodovias rurais.',
    },
    tip: 'A gasolina no Uruguai (~R$ 12,15/L) é a mais cara do continente! Entre no país com o tanque cheio na Argentina.',
  },
  bariloche: {
    id: 'bariloche',
    country: 'Argentina',
    flag: '🇦🇷',
    city: 'San Carlos de Bariloche',
    tagline: 'O grande objetivo: neve consolidada em agosto, esqui no Cerro Catedral e Patagônia',
    whyChosen:
      'Destino principal da expedição. Na 2ª quinzena de agosto, o Cerro Catedral tem base excelente de neve para esquiar, com menos filas, menos nevascas bloqueando pistas e preços de casas/cabañas muito mais acessíveis do que em julho.',
    lat: -41.1335,
    lng: -71.3103,
    defaultDays: 7,
    minDays: 3,
    maxDays: 14,
    defaultLodgingPerNight: 310,
    lodgingType: 'Casa / Cabaña (Airbnb) com calefação na Av. Bustillo Km 1–8',
    defaultSpecialMealCasal: 185,
    placeImage: './images/dest-bariloche.jpg',
    foodImage: './images/food-bariloche.jpg',
    faunaImage: './images/fauna-bariloche.jpg',
    attractions: [
      'Cerro Catedral (maior centro de esqui da América do Sul — aulas e aluguel de equipamento)',
      'Circuito Chico, Cerro Campanario (teleférico com vista 360° dos lagos) e Ponto Panorâmico',
      'Cerro Otto (confeitaria giratória e esquibunda) e Ruta de los 7 Lagos até Villa La Angostura',
      'Rua Mitre — fábricas de chocolate artesanal (Rapa Nui, Mamuschka, Frantom)',
    ],
    cuisine: {
      name: 'Cordeiro Patagônico, Fondue & Chocolate Artesanal',
      description: 'Cordeiro assado lentamente na cruz, truta grelhada dos lagos glaciais, fondue de queijos andinos em chalés de madeira e os melhores chocolates artesanais da Argentina.',
    },
    fauna: {
      name: 'Condor-dos-Andes, Zorro Patagônico & Guanaco',
      description: 'Aves gigantes planando nas correntes térmicas andinas, raposas patagônicas (zorros) nas estradas de montanha e guanacos na estepe chegando pela Ruta 237.',
    },
    tip: 'Ao escolher casa/Airbnb em agosto, confirme calefação por radiadores ou piso radiante (losa radiante) — à noite faz facilmente -2°C a -5°C.',
  },
  chile: {
    id: 'chile',
    country: 'Chile',
    flag: '🇨🇱',
    city: 'Puerto Varas & Frutillar',
    tagline: 'A apenas ~345 km de Bariloche pelo Passo Cardenal Samoré: vulcões nevados e lagos azuis',
    whyChosen:
      'Fica colado em Bariloche cruzando uma das estradas mais bonitas dos Andes. Puerto Varas e Frutillar unem cultura chilena e herança alemã diante do perfeito cone nevado do Vulcão Osorno.',
    lat: -41.3195,
    lng: -72.9854,
    defaultDays: 1,
    minDays: 0,
    maxDays: 5,
    defaultLodgingPerNight: 240,
    lodgingType: 'Cabaña ou pousada vista Lago Llanquihue',
    defaultSpecialMealCasal: 170,
    placeImage: './images/dest-chile.jpg',
    foodImage: './images/food-chile.jpg',
    faunaImage: './images/fauna-chile.jpg',
    attractions: [
      'Travessia cênica do Passo Internacional Cardenal Samoré (bosques de araucárias e neve)',
      'Saltos del Petrohué e base do Vulcão Osorno com teleférico panorâmico',
      'Píer de Frutillar e Teatro del Lago — arquitetura histórica germânica na beira do lago',
    ],
    cuisine: {
      name: 'Salmão Patagônico, Curanto & Kuchen Alemão',
      description: 'Salmão fresco temperado com merkén, curanto tradicional de frutos do mar e carnes, empanadas de pino e tortas kuchen de frutas vermelhas em Frutillar.',
    },
    fauna: {
      name: 'Cisne-de-pescoço-preto & Pudú',
      description: 'Cisnes elegantes nos lagos glaciais do sul chileno e o raro pudú (o menor cervo do mundo) nos bosques úmidos do Parque Vicente Pérez Rosales.',
    },
    tip: 'Não precisa de passaporte (RG < 10 anos vale), roaming Vivo/TIM/Claro Pós é GRATUITO por acordo Brasil-Chile, mas lembre do seguro SOAPEX e de NÃO levar frutas/queijos frescos (SAG).',
  },
  bolivia: {
    id: 'bolivia',
    country: 'Bolívia',
    flag: '🇧🇴',
    city: 'Salar de Uyuni & Sucre',
    tagline: 'O maior deserto de sal do planeta + a histórica Cidade Branca colonial na rota de volta',
    whyChosen:
      'Subindo pelo norte da Argentina (Salta/Jujuy), você cruza para Uyuni e depois descansa na charmosa Sucre antes de retornar ao Brasil por Corumbá (MS). É o contraste visual mais épico da América do Sul.',
    lat: -20.4597,
    lng: -66.8250,
    defaultDays: 2,
    minDays: 0,
    maxDays: 6,
    defaultLodgingPerNight: 145,
    lodgingType: 'Hotel aquecido em Uyuni + pousada colonial no centro de Sucre',
    defaultSpecialMealCasal: 85,
    placeImage: './images/dest-bolivia.jpg',
    foodImage: './images/food-bolivia.jpg',
    faunaImage: './images/fauna-bolivia.jpg',
    attractions: [
      'Salar de Uyuni (faça o tour de 1 dia em 4x4 local — NUNCA entre com carro/moto próprios no sal pela corrosão!)',
      'Cemitério de Trens e Ilha Incahuasi (cactos gigantes no meio do salar)',
      'Centro Histórico de Sucre (Patrimônio UNESCO, arquitetura branca colonial, mercados tradicionais e altitude mais amena)',
    ],
    cuisine: {
      name: 'Salteñas, Pique Macho & Chocolate de Sucre',
      description: 'Empanadas assadas recheadas com caldo suculento (salteñas), prato farto de carne com batatas e pimentões (pique macho) e chocolates artesanais famosos de Sucre.',
    },
    fauna: {
      name: 'Lhamas, Vicunhas & Flamingos Andinos',
      description: 'Rebanhos de lhamas ao longo das estradas do Altiplano e flamingos cor-de-rosa nas lagoas salinas em torno de 4.000 m de altitude.',
    },
    tip: 'Obrigatório registrar o veículo na Aduana Boliviana (SIVETUR) na entrada! Leve dinheiro vivo (bolivianos) para gasolina estrangeira e lembre que a Starlink já funciona oficialmente na Bolívia (desde fev/2026).',
  },
};

// Waypoints rodoviários reais (coordenadas + distância real por trecho + preço de combustível da região)
const LEG_BRASIL_TO_FOZ = [
  { name: 'Teresina (PI)', region: 'PI', country: 'Brasil', lat: -5.0919, lng: -42.8034, kmFromPrev: 0, fuelPrice: 6.46, road: 'Partida • BR-343', isOrigin: true },
  { name: 'Floriano (PI)', region: 'PI', country: 'Brasil', lat: -6.7670, lng: -43.0226, kmFromPrev: 240, fuelPrice: 6.46, road: 'BR-343 / BR-230' },
  { name: 'Bom Jesus (PI)', region: 'PI', country: 'Brasil', lat: -9.0744, lng: -44.3586, kmFromPrev: 375, fuelPrice: 6.46, road: 'BR-135' },
  { name: 'Barreiras (BA)', region: 'BA', country: 'Brasil', lat: -12.1483, lng: -44.9925, kmFromPrev: 430, fuelPrice: 6.46, road: 'BR-135 / BR-242' },
  { name: 'Posse (GO)', region: 'GO', country: 'Brasil', lat: -14.0931, lng: -46.3694, kmFromPrev: 295, fuelPrice: 6.45, road: 'BR-020' },
  { name: 'Brasília (DF/GO)', region: 'GO', country: 'Brasil', lat: -15.7939, lng: -47.8828, kmFromPrev: 320, fuelPrice: 6.45, road: 'BR-020' },
  { name: 'Rio Verde (GO)', region: 'GO', country: 'Brasil', lat: -17.7923, lng: -50.9192, kmFromPrev: 415, fuelPrice: 6.45, road: 'BR-060' },
  { name: 'Paranaíba (MS)', region: 'MS', country: 'Brasil', lat: -19.6769, lng: -51.1908, kmFromPrev: 290, fuelPrice: 6.41, road: 'BR-158' },
  { name: 'Presidente Prudente (SP)', region: 'SP', country: 'Brasil', lat: -22.1256, lng: -51.3889, kmFromPrev: 355, fuelPrice: 6.37, road: 'SP-425 / BR-158' },
  { name: 'Cascavel (PR)', region: 'PR', country: 'Brasil', lat: -24.9555, lng: -53.4552, kmFromPrev: 410, fuelPrice: 6.66, road: 'BR-369 / BR-277' },
  { name: 'Foz do Iguaçu (PR)', region: 'PR', country: 'Brasil', lat: -25.5163, lng: -54.5854, kmFromPrev: 145, fuelPrice: 6.66, road: 'BR-277' },
];

const LEG_PY_UY_AR_TO_BARILOCHE = [
  { name: 'Ciudad del Este (Fronteira PY)', region: 'PY', country: 'Paraguai', lat: -25.5097, lng: -54.6111, kmFromPrev: 15, fuelPrice: 6.19, road: 'Ponte da Amizade', isBorder: true, borderNote: 'Imigração Paraguai + Carta Verde' },
  { name: 'Encarnación & Ruínas de Trinidad (PY)', region: 'PY', country: 'Paraguai', lat: -27.3306, lng: -55.8667, kmFromPrev: 285, fuelPrice: 6.19, road: 'Ruta PY06', mainStopId: 'paraguai' },
  { name: 'Posadas (Fronteira AR)', region: 'AR', country: 'Argentina', lat: -27.3671, lng: -55.8961, kmFromPrev: 12, fuelPrice: 7.55, road: 'Ponte San Roque González', isBorder: true, borderNote: 'Aduana Argentina + Carta Verde + Farol Baixo 24h' },
  { name: 'Paso de los Libres (AR)', region: 'AR', country: 'Argentina', lat: -29.7125, lng: -57.0877, kmFromPrev: 345, fuelPrice: 7.55, road: 'Ruta Nacional 14' },
  { name: 'Paysandú (Fronteira UY)', region: 'UY', country: 'Uruguai', lat: -32.3214, lng: -58.0756, kmFromPrev: 360, fuelPrice: 12.15, road: 'Ponte Gral. Artigas • Ruta 3', isBorder: true, borderNote: 'Entrada Uruguai (tanque cheio antes!)' },
  { name: 'Colônia do Sacramento (UY)', region: 'UY', country: 'Uruguai', lat: -34.4626, lng: -57.8400, kmFromPrev: 305, fuelPrice: 12.15, road: 'Ruta 3 / Ruta 1', mainStopId: 'uruguai' },
  { name: 'Fray Bentos / Gualeguaychú (AR)', region: 'AR', country: 'Argentina', lat: -33.0102, lng: -58.5172, kmFromPrev: 250, fuelPrice: 7.55, road: 'Ruta 2 / Ponte Libertador (ou Balsa direta)', isBorder: true, borderNote: 'Retorno à Argentina (opção de balsa economiza ~370 km)' },
  { name: 'Buenos Aires / Luján (AR)', region: 'AR', country: 'Argentina', lat: -34.5703, lng: -59.1050, kmFromPrev: 245, fuelPrice: 7.55, road: 'RN 14 / RN 9 / RN 5' },
  { name: 'Santa Rosa (La Pampa, AR)', region: 'AR', country: 'Argentina', lat: -36.6167, lng: -64.2833, kmFromPrev: 545, fuelPrice: 7.55, road: 'Ruta Nacional 5' },
  { name: 'Neuquén (AR)', region: 'AR', country: 'Argentina', lat: -38.9516, lng: -68.0591, kmFromPrev: 530, fuelPrice: 7.55, road: 'RN 152 / RN 22 • Entrada da Patagônia' },
  { name: 'Piedra del Águila (AR)', region: 'AR', country: 'Argentina', lat: -40.0481, lng: -70.0742, kmFromPrev: 235, fuelPrice: 7.55, road: 'Ruta Nacional 237 (abasteça aqui!)' },
  { name: 'San Carlos de Bariloche (AR)', region: 'AR', country: 'Argentina', lat: -41.1335, lng: -71.3103, kmFromPrev: 210, fuelPrice: 7.55, road: 'RN 237 / RN 40', mainStopId: 'bariloche' },
];

const LEG_DIRECT_TO_BARILOCHE = [
  ...LEG_BRASIL_TO_FOZ.slice(0, -1), // até Cascavel
  { name: 'Chapecó (SC)', region: 'RS', country: 'Brasil', lat: -27.1004, lng: -52.6152, kmFromPrev: 295, fuelPrice: 6.29, road: 'BR-163 / BR-282' },
  { name: 'Uruguaiana (Fronteira RS/AR)', region: 'RS', country: 'Brasil', lat: -29.7549, lng: -57.0883, kmFromPrev: 545, fuelPrice: 6.29, road: 'BR-285 / BR-472', isBorder: true, borderNote: 'Fronteira Brasil–Argentina (Paso de los Libres)' },
  { name: 'Rosário (AR)', region: 'AR', country: 'Argentina', lat: -32.9442, lng: -60.6505, kmFromPrev: 525, fuelPrice: 7.55, road: 'RN 14 / RN 18 / RN 168' },
  { name: 'Santa Rosa (La Pampa, AR)', region: 'AR', country: 'Argentina', lat: -36.6167, lng: -64.2833, kmFromPrev: 680, fuelPrice: 7.55, road: 'RN 33 / RN 5' },
  { name: 'Neuquén (AR)', region: 'AR', country: 'Argentina', lat: -38.9516, lng: -68.0591, kmFromPrev: 530, fuelPrice: 7.55, road: 'RN 152 / RN 22' },
  { name: 'Piedra del Águila (AR)', region: 'AR', country: 'Argentina', lat: -40.0481, lng: -70.0742, kmFromPrev: 235, fuelPrice: 7.55, road: 'Ruta Nacional 237' },
  { name: 'San Carlos de Bariloche (AR)', region: 'AR', country: 'Argentina', lat: -41.1335, lng: -71.3103, kmFromPrev: 210, fuelPrice: 7.55, road: 'RN 237 / RN 40', mainStopId: 'bariloche' },
];

const LEG_CHILE_LOOP = [
  { name: 'Villa La Angostura (AR)', region: 'AR', country: 'Argentina', lat: -40.7617, lng: -71.6463, kmFromPrev: 83, fuelPrice: 7.55, road: 'RN 40 • Lagos Andinos' },
  { name: 'Passo Cardenal Samoré (Fronteira CL)', region: 'CL', country: 'Chile', lat: -40.7133, lng: -71.9467, kmFromPrev: 42, fuelPrice: 8.12, road: 'Ruta 215 • Cordilheira', isBorder: true, borderNote: 'Aduana Chile: SOAPEX + Inspeção SAG (sem frutas/queijos)' },
  { name: 'Osorno (CL)', region: 'CL', country: 'Chile', lat: -40.5739, lng: -73.1335, kmFromPrev: 115, fuelPrice: 8.12, road: 'Ruta 215' },
  { name: 'Puerto Varas & Frutillar (CL)', region: 'CL', country: 'Chile', lat: -41.3195, lng: -72.9854, kmFromPrev: 105, fuelPrice: 8.12, road: 'Ruta 5 Sur • Lago Llanquihue', mainStopId: 'chile' },
  { name: 'Retorno a Bariloche (AR)', region: 'AR', country: 'Argentina', lat: -41.1335, lng: -71.3103, kmFromPrev: 345, fuelPrice: 7.55, road: 'Via Passo Cardenal Samoré' },
];

const LEG_RETURN_BOLIVIA = [
  { name: 'Neuquén (AR)', region: 'AR', country: 'Argentina', lat: -38.9516, lng: -68.0591, kmFromPrev: 445, fuelPrice: 7.55, road: 'RN 237' },
  { name: 'San Rafael (Mendoza, AR)', region: 'AR', country: 'Argentina', lat: -34.6177, lng: -68.3301, kmFromPrev: 615, fuelPrice: 7.55, road: 'RN 40 / RN 143' },
  { name: 'Mendoza (AR)', region: 'AR', country: 'Argentina', lat: -32.8895, lng: -68.8458, kmFromPrev: 235, fuelPrice: 7.55, road: 'RN 40 • Região de Vinícolas' },
  { name: 'La Rioja (AR)', region: 'AR', country: 'Argentina', lat: -29.4131, lng: -66.8558, kmFromPrev: 490, fuelPrice: 7.55, road: 'RN 40 / RN 38' },
  { name: 'San Miguel de Tucumán (AR)', region: 'AR', country: 'Argentina', lat: -26.8083, lng: -65.2176, kmFromPrev: 385, fuelPrice: 7.55, road: 'RN 38' },
  { name: 'Salta (AR)', region: 'AR', country: 'Argentina', lat: -24.7821, lng: -65.4232, kmFromPrev: 310, fuelPrice: 7.55, road: 'RN 9 • Norte Andino' },
  { name: 'La Quiaca / Villazón (Fronteira BO)', region: 'BO', country: 'Bolívia', lat: -22.1045, lng: -65.5960, kmFromPrev: 345, fuelPrice: 7.10, road: 'RN 9 • Altiplano (3.440 m)', isBorder: true, borderNote: 'OBRIGATÓRIO: Registro do veículo na Aduana Boliviana (SIVETUR) + CIVP Febre Amarela' },
  { name: 'Uyuni — Salar de Uyuni (BO)', region: 'BO', country: 'Bolívia', lat: -20.4597, lng: -66.8250, kmFromPrev: 290, fuelPrice: 7.10, road: 'Ruta 14 / Ruta 21', mainStopId: 'bolivia' },
  { name: 'Sucre (BO)', region: 'BO', country: 'Bolívia', lat: -19.0196, lng: -65.2619, kmFromPrev: 360, fuelPrice: 7.10, road: 'Ruta 5 (via Potosí)' },
  { name: 'Santa Cruz de la Sierra (BO)', region: 'BO', country: 'Bolívia', lat: -17.7833, lng: -63.1821, kmFromPrev: 490, fuelPrice: 7.10, road: 'Ruta 7' },
  { name: 'Puerto Quijarro / Corumbá (Fronteira MS)', region: 'MS', country: 'Brasil', lat: -19.0078, lng: -57.6547, kmFromPrev: 645, fuelPrice: 6.41, road: 'Ruta 4 Bioceânica', isBorder: true, borderNote: 'Baixa do SIVETUR na Aduana Boliviana + Retorno ao Brasil' },
  { name: 'Campo Grande (MS)', region: 'MS', country: 'Brasil', lat: -20.4697, lng: -54.6201, kmFromPrev: 425, fuelPrice: 6.41, road: 'BR-262 • Pantanal' },
  { name: 'Rio Verde (GO)', region: 'GO', country: 'Brasil', lat: -17.7923, lng: -50.9192, kmFromPrev: 595, fuelPrice: 6.45, road: 'BR-060' },
  { name: 'Brasília (DF/GO)', region: 'GO', country: 'Brasil', lat: -15.7939, lng: -47.8828, kmFromPrev: 415, fuelPrice: 6.45, road: 'BR-060' },
  { name: 'Barreiras (BA)', region: 'BA', country: 'Brasil', lat: -12.1483, lng: -44.9925, kmFromPrev: 615, fuelPrice: 6.46, road: 'BR-020' },
  { name: 'Floriano (PI)', region: 'PI', country: 'Brasil', lat: -6.7670, lng: -43.0226, kmFromPrev: 760, fuelPrice: 6.46, road: 'BR-135' },
  { name: 'Teresina (PI) — Chegada', region: 'PI', country: 'Brasil', lat: -5.0919, lng: -42.8034, kmFromPrev: 240, fuelPrice: 6.46, road: 'BR-343', isEnd: true },
];

const LEG_RETURN_DIRECT = [
  { name: 'Neuquén (AR)', region: 'AR', country: 'Argentina', lat: -38.9516, lng: -68.0591, kmFromPrev: 445, fuelPrice: 7.55, road: 'RN 237' },
  { name: 'Santa Rosa (La Pampa, AR)', region: 'AR', country: 'Argentina', lat: -36.6167, lng: -64.2833, kmFromPrev: 530, fuelPrice: 7.55, road: 'RN 22 / RN 152' },
  { name: 'Rosário (AR)', region: 'AR', country: 'Argentina', lat: -32.9442, lng: -60.6505, kmFromPrev: 680, fuelPrice: 7.55, road: 'RN 5 / RN 33' },
  { name: 'Uruguaiana (Fronteira AR/RS)', region: 'RS', country: 'Brasil', lat: -29.7549, lng: -57.0883, kmFromPrev: 525, fuelPrice: 6.29, road: 'RN 14 • Retorno ao Brasil', isBorder: true, borderNote: 'Baixa aduaneira da Argentina' },
  { name: 'Chapecó (SC)', region: 'RS', country: 'Brasil', lat: -27.1004, lng: -52.6152, kmFromPrev: 545, fuelPrice: 6.29, road: 'BR-472 / BR-285' },
  { name: 'Cascavel (PR)', region: 'PR', country: 'Brasil', lat: -24.9555, lng: -53.4552, kmFromPrev: 295, fuelPrice: 6.66, road: 'BR-163' },
  { name: 'Presidente Prudente (SP)', region: 'SP', country: 'Brasil', lat: -22.1256, lng: -51.3889, kmFromPrev: 410, fuelPrice: 6.37, road: 'BR-369 / SP-425' },
  { name: 'Paranaíba (MS)', region: 'MS', country: 'Brasil', lat: -19.6769, lng: -51.1908, kmFromPrev: 355, fuelPrice: 6.41, road: 'BR-158' },
  { name: 'Rio Verde (GO)', region: 'GO', country: 'Brasil', lat: -17.7923, lng: -50.9192, kmFromPrev: 290, fuelPrice: 6.45, road: 'BR-158 / BR-060' },
  { name: 'Brasília (DF/GO)', region: 'GO', country: 'Brasil', lat: -15.7939, lng: -47.8828, kmFromPrev: 415, fuelPrice: 6.45, road: 'BR-060' },
  { name: 'Barreiras (BA)', region: 'BA', country: 'Brasil', lat: -12.1483, lng: -44.9925, kmFromPrev: 615, fuelPrice: 6.46, road: 'BR-020' },
  { name: 'Floriano (PI)', region: 'PI', country: 'Brasil', lat: -6.7670, lng: -43.0226, kmFromPrev: 760, fuelPrice: 6.46, road: 'BR-135' },
  { name: 'Teresina (PI) — Chegada', region: 'PI', country: 'Brasil', lat: -5.0919, lng: -42.8034, kmFromPrev: 240, fuelPrice: 6.46, road: 'BR-343', isEnd: true },
];

export const ROUTE_SCENARIOS = {
  complete_6: {
    id: 'complete_6',
    name: 'Expedição Completa (6 Países)',
    badge: 'Mais Completa',
    description: 'Ida por Paraguai e Uruguai → Bariloche + esticada ao Chile → Volta épica subindo pela Bolívia (Salar de Uyuni & Sucre) saindo por Corumbá (MS).',
    countries: ['Brasil', 'Paraguai', 'Uruguai', 'Argentina', 'Chile', 'Bolívia'],
    activeMainStops: ['paraguai', 'uruguai', 'bariloche', 'chile', 'bolivia'],
    hasBolivia: true,
    hasUruguay: true,
    hasParaguay: true,
    hasChileOption: true,
    estimatedTollsCar: 460,
    estimatedTollsMoto: 220, // total 2 motos (motos pagam isenção ou meia em vários pedágios)
    buildWaypoints: (includeChile) => [
      ...LEG_BRASIL_TO_FOZ,
      ...LEG_PY_UY_AR_TO_BARILOCHE,
      ...(includeChile ? LEG_CHILE_LOOP : []),
      ...LEG_RETURN_BOLIVIA,
    ],
  },
  classic_5: {
    id: 'classic_5',
    name: 'Cone Sul Clássico (sem Bolívia)',
    badge: 'Equilibrada',
    description: 'Ida por Paraguai e Uruguai → Bariloche + Chile → Volta mais direta por Rosário e Uruguaiana (economiza ~1.600 km e 2–3 dias).',
    countries: ['Brasil', 'Paraguai', 'Uruguai', 'Argentina', 'Chile'],
    activeMainStops: ['paraguai', 'uruguai', 'bariloche', 'chile'],
    hasBolivia: false,
    hasUruguay: true,
    hasParaguay: true,
    hasChileOption: true,
    estimatedTollsCar: 420,
    estimatedTollsMoto: 200,
    buildWaypoints: (includeChile) => [
      ...LEG_BRASIL_TO_FOZ,
      ...LEG_PY_UY_AR_TO_BARILOCHE,
      ...(includeChile ? LEG_CHILE_LOOP : []),
      ...LEG_RETURN_DIRECT,
    ],
  },
  direct_fast: {
    id: 'direct_fast',
    name: 'Rota Direta Rápida (Bariloche + Chile)',
    badge: 'Menor KM',
    description: 'Ida e volta pelo eixo mais rápido (Uruguaiana/RS → Rosário → Santa Rosa → Bariloche), sobrando máximo tempo livre na neve.',
    countries: ['Brasil', 'Argentina', 'Chile'],
    activeMainStops: ['bariloche', 'chile'],
    hasBolivia: false,
    hasUruguay: false,
    hasParaguay: false,
    hasChileOption: true,
    estimatedTollsCar: 350,
    estimatedTollsMoto: 165,
    buildWaypoints: (includeChile) => [
      ...LEG_DIRECT_TO_BARILOCHE,
      ...(includeChile ? LEG_CHILE_LOOP : []),
      ...LEG_RETURN_DIRECT,
    ],
  },
};

export const CONNECTIVITY_OPTIONS = {
  starlink: {
    id: 'starlink',
    name: 'Starlink Mini (Satélite)',
    defaultHardwarePrice: 1199,
    promoHint: 'Tabela ~R$ 1.199 (em promoções sazonais já apareceu entre R$ 499 e R$ 799 — ajuste livremente abaixo).',
    plans: {
      unlimited: {
        id: 'unlimited',
        name: 'Plano Viagem Ilimitado (Recomendado p/ Fronteiras)',
        monthlyPrice: 619,
        note: 'Roaming internacional oficial em +160 países e uso em movimento. Sem fidelidade: ative 1 mês e pause ao voltar.',
      },
      roam100: {
        id: 'roam100',
        name: 'Plano Viagem 100 GB',
        monthlyPrice: 339,
        note: 'Mais barato, porém possui restrições geográficas mais rígidas fora do país de origem. Verifique termos antes de cruzar.',
      },
    },
    mountCost: 180, // suporte engate rápido para baú ou cabo 12V no carro
    coverageSummary: 'Cobertura OFICIAL nos 6 países da rota em 2026: Brasil, Paraguai, Uruguai, Argentina, Chile e Bolívia (lançada em Fev/2026 pelo Decreto 5509). Limite de até 60 dias consecutivos no exterior — perfeito para viagem de 30 dias.',
  },
  mobilePlans: [
    {
      id: 'none',
      name: 'Sem plano móvel extra (apenas Wi-Fi / Starlink)',
      pricePerLine: 0,
      coverage: 'Sem sinal celular fora de Wi-Fi/Starlink',
      details: 'Arriscado em emergências se não estiver levando Starlink.',
    },
    {
      id: 'esim_airalo',
      name: 'eSIM Regional América Latina 30 dias (Airalo / Saily ~10 GB)',
      pricePerLine: 245,
      coverage: 'Argentina, Paraguai, Uruguai, Chile e Bolívia',
      details: 'Ativação por QR Code antes de viajar, mantém seu WhatsApp original e funciona cruzando fronteiras sem trocar chip físico.',
    },
    {
      id: 'esim_holafly',
      name: 'eSIM Regional Ilimitado 30 dias (Holafly)',
      pricePerLine: 568,
      coverage: 'América Latina inteira com dados ilimitados',
      details: 'Dados ilimitados por 30 dias (US$ 99,90), suporte 24h em português. Atenção: roteamento (hotspot) é limitado.',
    },
    {
      id: 'claro_pos',
      name: 'Claro Passaporte Américas (Pós-Pago)',
      pricePerLine: 120, // ~R$ 9,99/mês contrato anual (total ano R$ 119,88) ou pacote mensal
      coverage: 'Argentina, Paraguai, Uruguai, Chile (grátis) e maioria das Américas',
      details: 'A partir de R$ 9,99/mês no plano anual pós-pago (~R$ 120/ano) — usa sua franquia nacional + ligações ilimitadas. Verifique cobertura específica da Bolívia no seu plano.',
    },
    {
      id: 'tim_vivo_pos',
      name: 'TIM Black / Vivo Travel Américas (Pós-Pago já incluso)',
      pricePerLine: 0,
      coverage: 'Incluso no plano pós elegível + Roaming GRATUITO no Chile por lei',
      details: 'Se você já possui TIM Black ou Vivo Pós com Vivo Travel Américas, o custo extra na viagem é R$ 0 (confira apenas se a Bolívia exige diária separada).',
    },
  ],
};

// Polígonos simplificados para camada visual de cobertura Starlink no mapa
export const STARLINK_COVERAGE_POLYGONS = [
  {
    country: 'Brasil (Ativo)',
    status: 'active',
    color: '#0284c7',
    coords: [[-2, -55], [-2, -35], [-15, -38], [-25, -45], [-33.5, -53.5], [-29.5, -57.5], [-25.5, -54.6], [-20, -58], [-15, -60], [-8, -58]],
  },
  {
    country: 'Paraguai (Ativo)',
    status: 'active',
    color: '#0ea5e9',
    coords: [[-19.5, -62.5], [-20, -57.8], [-24, -54.5], [-27.5, -55.5], [-27.2, -58.5], [-22.5, -62.5]],
  },
  {
    country: 'Uruguai (Ativo)',
    status: 'active',
    color: '#0284c7',
    coords: [[-30.2, -57.6], [-32.5, -53.5], [-34.9, -54.8], [-34.6, -58.2], [-32, -58.2]],
  },
  {
    country: 'Argentina (Ativo)',
    status: 'active',
    color: '#0ea5e9',
    coords: [[-22.1, -66.5], [-25.5, -54.6], [-29.7, -57.1], [-34.5, -58.2], [-38.5, -57.5], [-43, -65], [-45, -71.5], [-40.5, -71.8], [-33, -70], [-24, -67.5]],
  },
  {
    country: 'Chile (Ativo)',
    status: 'active',
    color: '#0284c7',
    coords: [[-30, -71.6], [-30, -70], [-40.5, -71.8], [-44, -71.8], [-44, -74.5], [-36, -73.5]],
  },
  {
    country: 'Bolívia (Ativo desde Fev/2026)',
    status: 'active-new',
    color: '#059669',
    coords: [[-11, -69], [-13, -60], [-19.5, -57.5], [-22.2, -62.5], [-22.2, -67.8], [-17, -69.5]],
  },
];

export const DOCUMENTATION_CHECKLIST = [
  {
    category: 'Documentos Pessoais',
    items: [
      { id: 'rg', title: 'RG físico (< 10 anos) ou CIN / Passaporte', required: true, cost: 0, note: 'Não precisa de passaporte em nenhum dos 6 países! Mas RG com mais de 10 anos ou CNH NÃO são aceitos na imigração.' },
      { id: 'cnh', title: 'CNH Física dentro da validade', required: true, cost: 0, note: 'Não confie na CNH Digital — policiais argentinos e bolivianos exigem o documento físico.' },
      { id: 'civp', title: 'Certificado Internacional de Vacinação (CIVP - Febre Amarela)', required: true, cost: 0, note: 'Emitir gratuitamente no Meu SUS Digital (vacina tomada ≥10 dias antes) e levar IMPRESSO. Essencial para Bolívia.' },
    ],
  },
  {
    category: 'Documentos do Veículo & Fronteiras',
    items: [
      { id: 'crlv', title: 'CRLV impresso e atualizado', required: true, cost: 0, note: 'Imprima em papel A4 legível (além do PDF no celular). Se financiado ou em nome de terceiros, exige procuração pública com Apostila de Haia.' },
      { id: 'carta_verde', title: 'Seguro Carta Verde (Mercosul • 30 dias)', required: true, costPerVehicle: 214, note: 'Obrigatório na Argentina, Paraguai e Uruguai. Mesmo preço para carro ou moto (~R$ 214 cada). Levar impresso!' },
      { id: 'soapex', title: 'Seguro SOAPEX (Obrigatório no Chile)', required: 'chile', costPerVehicle: 249, note: 'Obrigatório para cruzar ao Chile (~R$ 249 via corretora BR ou ~US$ 15 direto em seguradora chilena online).' },
      { id: 'sivetur', title: 'Declaração Aduaneira SIVETUR (Bolívia)', required: 'bolivia', cost: 0, note: 'CRÍTICO: fazer gratuitamente no posto da Aduana Boliviana ao entrar e dar baixa ao sair. Sem isso há risco de apreensão do veículo!' },
      { id: 'seguro_viagem', title: 'Seguro Viagem Saúde (Casal • 30 dias)', required: true, costCar: 900, costMoto: 1300, note: 'Cobre despesas médicas/hospitalares. No modo moto, selecione apólice com cobertura explícita para condução de motocicleta e esportes na neve.' },
    ],
  },
  {
    category: 'Itens Obrigatórios & Ferramentas',
    items: [
      { id: 'kit_carro', title: 'Kit Obrigatório Argentina/Mercosul (Carro)', mode: 'car', required: true, cost: 280, note: '2 triângulos, cambão/barra rígida de reboque, extintor válido, colete reflexivo, kit primeiros socorros e aditivo anticongelante no radiador.' },
      { id: 'correntes', title: 'Aluguel de Correntes para Neve (Bariloche)', mode: 'car', required: true, cost: 180, note: 'Obrigatório portar em agosto caso haja gelo/neve no Cerro Catedral ou passos andinos (pode alugar na chegada em Bariloche).' },
      { id: 'kit_moto', title: 'Kit Sobressalentes & Ferramentas (MT-03 + Mirage 250)', mode: 'motos', required: true, cost: 450, note: 'Cabos de embreagem/acelerador da Mirage 250, filtros de óleo extras, velas, reparo de pneu sem câmara + mini compressor 12V, spray de corrente, fusíveis.' },
      { id: 'adaptador', title: '2 Adaptadores Universais de Tomada + Filtro de Linha', required: true, cost: 90, note: 'Argentina usa 3 pinos chatos em "V" (Tipo I); Chile usa pino fino (Tipo L). Filtro de linha salva nos hotéis para carregar celulares, intercomunicador e power bank.' },
    ],
  },
];

export const MONEY_AND_LANGUAGE_TIPS = {
  cards: [
    { title: 'Cartão Global (Wise / Nomad / Inter Global)', desc: 'Melhor opção no Chile, Uruguai e Argentina. Carregue em Dólar e pague no débito sem IOF de cartão tradicional. Leve 2 cartões de bandeiras diferentes (Visa + Master).' },
    { title: 'Dinheiro Vivo (Espécie)', desc: 'Indispensável para pedágios na Argentina/Uruguai e postos de gasolina na Bolívia. Leve notas de Dólar NOVAS (série azul, sem rasgos ou carimbos) para trocar facilmente.' },
    { title: 'Aviso de Viagem & Bancos', desc: 'Ative o aviso viagem nos aplicativos antes de sair e mantenha o chip físico brasileiro em Dual SIM (dados desligados) caso precise receber SMS de confirmação bancária.' },
  ],
  language: [
    { title: 'Seu Fone Tradutor + Plano B Offline', desc: 'Fones tradutores geralmente dependem de internet ativa no celular. Baixe o pacote OFFLINE de Espanhol no Google Tradutor antes de sair do Brasil para aduanas e trechos sem sinal.' },
    { title: 'Apps Essenciais Offline', desc: 'Google Maps (mapas offline baixados por região), Organic Maps (backup sem internet) e iOverlander (relatos reais de viajantes sobre postos com gasolina, fronteiras e locais seguros para dormir no carro).' },
    { title: 'Frases-chave na Estrada', desc: '"Nafta Súper / Infinia" (gasolina na Argentina), "Bencina 95" (gasolina no Chile), "Lleno, por favor" (completar o tanque), "Más despacio, por favor" (mais devagar, por favor).' },
  ],
};
