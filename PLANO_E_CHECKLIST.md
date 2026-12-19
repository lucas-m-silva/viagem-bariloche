# 🗺️ Expedição Teresina → Bariloche (Planejamento & Checklist da Plataforma)

Resumo organizado e checklist completo de todos os requisitos solicitados para a plataforma interativa de planejamento da viagem **Teresina (PI) → Bariloche (Argentina)** com passagem por **Paraguai, Uruguai, Chile e Bolívia**.

---

## 1. Premissas da Viagem e Janela Climática
- [x] **Origem:** Teresina, Piauí (Brasil).
- [x] **Destino Principal:** San Carlos de Bariloche (Río Negro, Argentina).
- [x] **Período Alvo (Neve sem extremos):** **2ª quinzena de Agosto (15 a 31/ago)** até início de setembro — neve consolidada para esquiar no Cerro Catedral, menos risco de nevascas extremas/fechamento de pistas que julho, dias mais longos e hospedagem (casas/Airbnb) mais em conta.
- [x] **Férias / Horizonte:** **Trava rígida de no máximo 30 dias** (o sistema impede automaticamente exceder 30 dias ao ajustar km/dia ou paradas), sem ano fixo — projeção para 2027, 2028, 2029 ou 2030.
- [x] **Ritmo de Deslocamento:** Totalmente configurável (slider de **200 a 1.000 km/dia**, padrão 800 km/dia), calculando automaticamente quantos dias antes sair de Teresina para chegar na data desejada em Bariloche.

---

## 2. Veículos, Combustível e Manutenção
- [x] **Seletor Dinâmico de Veículo no Topo:**
  - **Carro:** VW Fox 2014/2015 1.6 8v (consumo padrão **11 km/L**, ajustável; tanque ~50 L; autonomia segura de abastecimento ~420 km).
  - **Duas Motos:**
    - **Yamaha MT-03 2018/2019 (preta com azul):** consumo padrão **20 km/L**, tanque 14 L, autonomia segura ~210 km.
    - **Kasinski Mirage 250:** consumo padrão **22 km/L**, tanque 14 L, autonomia segura ~220 km.
    - **Custo de aquisição da 2ª moto (opcional):** Toggle para incluir a compra da Mirage 250 (ajustável de R$ 8.000 a R$ 15.000) no orçamento do modo Moto.
- [x] **Preços Reais de Combustível (Dados ANP / Global Petrol Prices 2026, USD = R$ 5,68):**
  - **Brasil por Estado (ANP):** PI (R$ 6,46), TO (R$ 6,79), BA (R$ 6,46), GO (R$ 6,45), MG (R$ 6,36), SP (R$ 6,37), MS (R$ 6,41), PR (R$ 6,66), RS (R$ 6,29).
  - **Países Vizinhos:** Paraguai (~R$ 6,19/L), Uruguai (~R$ 12,15/L), Argentina (~R$ 7,55/L), Chile (~R$ 8,12/L), Bolívia (~R$ 7,10/L tarifa estrangeiro B-SISA / R$ 3,35/L subsidiada).
- [x] **Custos Separados:** Exibição detalhada do consumo e gasto de combustível **separado por veículo** (Fox | MT-03 | Mirage 250) e por trecho/país.
- [x] **Troca de Óleo na Estrada (com ponto exato no mapa e custo separado):**
  - **VW Fox:** Óleo original VW Maxi Performance 5W-40 (4 L × ~R$ 60) + filtro (~R$ 35) + mão de obra (~R$ 60) ≈ R$ 335 a cada 10.000 km.
  - **MT-03:** Motul 5100 10W-40 Semissintético importado (2,1 L com filtro × ~R$ 80, ajustável) + filtro (~R$ 45) + **mão de obra R$ 0 (você mesmo faz)** ≈ R$ 213 a cada 5.000 km.
  - **Mirage 250:** Motul 5100 10W-40 Semissintético (1,5 L com filtro × ~R$ 80, ajustável) + filtro (~R$ 35) + **mão de obra R$ 0 (você mesmo faz)** ≈ R$ 155 a cada 3.500 km.

---

## 3. Cenários de Rota & Destinos Culturais
- [x] **3 Cenários de Rota Selecionáveis:**
  1. **Expedição Completa (6 Países):** Teresina → Paraguai → Uruguai → Argentina (Bariloche) → Chile → Volta pela Bolívia → Brasil (~14.800 km).
  2. **Cone Sul Clássico (5 Países, sem Bolívia):** Teresina → Paraguai → Uruguai → Argentina (Bariloche) → Chile → Volta direta (~12.800 km).
  3. **Rota Direta (Bariloche + Chile opcional):** Ida e volta direta Teresina ↔ Argentina ↔ Bariloche (~12.000 km).
- [x] **Cidades Principais Curadas (Históricas, Culturais e no Eixo da Rota, com Dias Configuráveis):**
  - **Paraguai:** Encarnación & Ruínas Jesuíticas de Santísima Trinidad (UNESCO) — história, costanera, chipa, sopa paraguaya, vorí vorí.
  - **Uruguai:** Colônia do Sacramento (UNESCO) — bairro histórico colonial, pôr do sol no Rio da Prata, chivito, parrilla, doce de leite (já alinhada com a balsa/ponte para Buenos Aires).
  - **Argentina:** San Carlos de Bariloche — Cerro Catedral (esqui/neve), Circuito Chico, 7 Lagos, cordeiro patagônico, fondue, chocolate artesanal, condor andino/zorro.
  - **Chile:** Puerto Varas & Frutillar (via Passo Cardenal Samoré) — Vulcão Osorno, Lago Llanquihue, arquitetura alemã, salmão, curanto, kuchen, pudú/cisnes.
  - **Bolívia:** Salar de Uyuni (passeio 4x4 para não corroer o veículo) & Sucre (Cidade Branca colonial) — salteñas, pique macho, flamingos andinos e lhamas.
- [x] **Fotos Reais / Locais:** Fotos de todos os veículos (MT-03 preta e azul, Mirage 250, Fox 14/15) e de cada destino principal (paisagens, comida típica e fauna local).

---

## 4. Mapa Interativo em HD (Requisitos Críticos)
- [x] **Tiles do Google Maps em HD** (`scale=2`, com opção de alternar Mapa Rodoviário HD e Híbrido Satélite HD).
- [x] **Zoom Travado com Segurança:**
  - **Zoom Máximo** sem quebrar tiles (`maxZoom: 18` / `maxNativeZoom: 18`).
  - **Zoom Mínimo & Limites (`noWrap: true`, `minZoom: 4`, `maxBounds`)** para **nunca duplicar o mapa / nunca aparecer vários "Brasis"**.
- [x] **Camadas Dinâmicas por Veículo e Parâmetros:**
  - Rota completa traçada sobre rodovias reais.
  - **Paradas de Abastecimento** específicas para **Carro (~420 km)** ou **Motos (~210 km)**.
  - **Paradas de Pernoite (Dormir)** recalculadas dinamicamente pelo slider de **km/dia**.
  - **Pontos de Troca de Óleo** marcados exatamente no trecho correspondente (Fox vs MT-03 vs Mirage 250).
  - **Cidades Turísticas Principais** clicáveis (abrem painel rico com fotos, o que fazer, culinária e fauna).
  - **Camada de Cobertura Starlink** exibindo os 6 países cobertos (incluindo Bolívia, ativa desde fev/2026) e alerta sobre regra de 60 dias fora do país de origem.

---

## 5. Alimentação, Hospedagem & Economia Criativa
- [x] **Alimentação Flexível (Carro E Moto):**
  - Refeição econômica na estrada (PF/cantina ajustável, padrão R$ 25/pessoa → R$ 50/casal).
  - Refeição típica/especial nas cidades principais (valor mais alto ajustável, padrão R$ 110/casal).
  - **Opção "Cozinhar na Estrada (Fogareiro Portátil)"** ativa tanto no **Carro** quanto nas **Motos** (escolher: nunca cozinhar / cozinhar só almoço / cozinhar X refeições na estrada, mostrando economia imediata e opcional do kit fogareiro).
- [x] **Hospedagem Flexível + Dormir no Carro:**
  - Paradas de trânsito: Hotel econômico / pousada (~R$ 110–130/noite casal, ajustável).
  - Cidades principais: Casas / Airbnb / Cabañas ou hotéis econômicos com valores médios reais por cidade (editáveis).
  - **No modo Carro:** Controle deslizante de **"Quantas noites dormir dentro do Fox (bancos rebatidos)"** nas paradas de trânsito (0 até o total de noites de estrada), calculando a economia em tempo real.

---

## 6. Conectividade, Documentação, Ferramentas & Idioma
- [x] **Simulador de Conectividade (combinável ou exclusivo):**
  - **Starlink Mini:** Valor da antena (padrão R$ 1.199, editável para promoções R$ 499–799) + Plano mensal (**Viagem Ilimitado R$ 619/mês** ou **Viagem 100 GB R$ 339/mês**) + suporte removível no baú/carro + mapa de cobertura.
  - **eSIM Internacional América Latina (30 dias):** Airalo/Saily (~R$ 240/linha) ou Holafly Ilimitado (~R$ 568/linha).
  - **Pós-pago Brasil:** Claro Passaporte Américas (R$ 9,99/mês anual ou diária) / TIM Black (incluso) / Vivo Travel + **Roaming Grátis no Chile**.
- [x] **Documentação, Seguros & Fronteiras (com custos reais e checklist interativo):**
  - RG (< 10 anos) ou CIN / Passaporte, CNH física, CRLV impresso, Procuração com Apostila de Haia (se financiado/terceiros).
  - **Carta Verde** (~R$ 214 por veículo para 30 dias — 2× nas motos), **SOAPEX Chile** (~R$ 249 por veículo ou ~US$ 15 direto), **Seguro Viagem** (com alerta de cobertura obrigatória para moto/neve), **CIVP Febre Amarela** (obrigatório imprimir), **SIVETUR Bolívia** (obrigatório na Aduana!).
  - Itens obrigatórios no carro (2 triângulos, cambão rígido, extintor, colete, kit 1º socorros) e kit de ferramentas/peças sobressalentes para MT-03 e Mirage 250.
  - Cartões internacionais (Wise/Nomad) + dinheiro vivo (notas novas de dólar/bolivianos) + dicas de idioma (fone tradutor + Google Tradutor offline + adaptador universal).

---

## 7. Reserva de Segurança, Inflação & Plano de Poupança
- [x] **Margem de Reserva de Segurança:**
  - Sugestão fundamentada (**18% de reserva**, baseada na prática de contingência de 15%–20% para expedições terrestres internacionais: volatilidade cambial USD/BRL, imprevistos mecânicos/pneus em >12.000 km, sobretaxa B-SISA na Bolívia e desvios climáticos de inverno).
  - Slider livre de **0% a 50%** para ajuste do usuário.
- [x] **Reajuste por Inflação & Poupança Mensal:**
  - Toggle para ativar/desativar projeção de inflação anual (IPCA configurável, padrão 4,5%/ano).
  - Seletor do **ano-alvo** (2027, 2028, 2029, 2030) mirando **Agosto (temporada ideal de neve)**.
  - Cálculo automático de **quanto guardar por mês** a partir de hoje (Dez/2026), comparando **guardado sem juros** vs **aplicado no Tesouro Selic / CDI (~0,8%/mês líquido)**.

---

## 8. Design, Qualidade & Verificação no Navegador
- [x] **Tema Claro Moderno e Animado:** Visual editorial claro, cartões bem estruturados, micro-animações suaves, responsivo e fácil de usar.
- [x] **Verificação Real no Navegador:** Validado no Chrome — 5/5 abas aprovadas, 0 erros de console, 18/18 fotos locais carregadas, 12/12 tiles Google Maps HD e Satélite HD validados, `minZoom: 4` travado sem duplicar o Brasil, trava de 30 dias e mão de obra R$ 0 nas motos confirmadas.
