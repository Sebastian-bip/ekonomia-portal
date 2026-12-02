<script setup lang="ts">
import { computed, ref, watch } from 'vue';

type SpecialMode = 'atypical' | 'bandwagon-snob' | 'engel';
type AtypicalSub = 'vertical' | 'horizontal' | 'upward';
type ParadoxType = 'giffen' | 'veblen' | 'speculative';
type EngelCategory = 'basic' | 'unitary' | 'luxury' | 'inferior' | 'all';

const props = withDefaults(
  defineProps<{
    preset?: string;
    title?: string;
    caption?: string;
    interactive?: boolean;
  }>(),
  {
    preset: 'atypical',
    interactive: true,
  },
);

function resolveMode(p?: string): SpecialMode {
  if (p === 'bandwagon-snob' || p === 'engel') return p;
  return 'atypical';
}

const mode = ref<SpecialMode>(resolveMode(props.preset));
const atypicalSub = ref<AtypicalSub>('upward');
const paradox = ref<ParadoxType>('giffen');

// Interactive sliders for Mode 1 (Atypical)
const testPriceAtypical = ref(72); // baseline p0 = 42
const testQtyHorizontal = ref(72); // baseline Q0 = 35

// Mode 2 (Bandwagon vs Snob): price drop from p0 = 80 down to p1 (default 40)
const socialView = ref<'both' | 'bandwagon' | 'snob'>('both');
const socialPrice = ref(40); // p0 = 80, slider 25..75

// Mode 3 (Engel curves & Engel's Law)
const engelCat = ref<EngelCategory>('all');
const incomeLevel = ref(58); // I in [15..95], threshold I1 = 45 for inferior good

watch(
  () => props.preset,
  (next) => {
    mode.value = resolveMode(next);
  },
);

const PARADOX_INFO: Record<
  ParadoxType,
  { badge: string; title: string; example: string; mechanism: string }
> = {
  giffen: {
    badge: 'Slajd 95 • Dobra podrzędne',
    title: 'Paradoks Giffena (efekt dochodowy > efekt substytucyjny)',
    example: 'Chleb lub ziemniaki w budżetach ubogiej ludności (badania R. Giffena w Irlandii).',
    mechanism:
      'Dobro podrzędne stanowi duży udział w wydatkach i nie ma tańszych substytutów. Wzrost ceny ziemniaków drastycznie obniża dochód realny rodziny — rezygnuje ona z droższego mięsa i kupuje jeszcze więcej ziemniaków (p ↑ ⇒ Q ↑).',
  },
  veblen: {
    badge: 'Slajd 96 • Dobra luksusowe / prestiżowe',
    title: 'Paradoks Veblena (konsumpcja na pokaz)',
    example: 'Dobra luksusowe: biżuteria, dzieła sztuki, limitowane zegarki i samochody.',
    mechanism:
      'Zamożni konsumenci traktują wysoką cenę jako wyznacznik prestiżu i statusu społecznego. Gdy cena spada, produkt staje się dobrem masowym — traci ekskluzywność i popyt wśród tej grupy maleje (p ↓ ⇒ Q ↓, a p ↑ ⇒ Q ↑).',
  },
  speculative: {
    badge: 'Slajd 97 • Oczekiwania cenowe (giełda)',
    title: 'Paradoks spekulacyjny (gra na hossę i gra na bessę)',
    example: 'Akcje na giełdzie papierów wartościowych, waluty, surowce, rynek nieruchomości.',
    mechanism:
      'Wzrost ceny wywołuje oczekiwanie dalszych zwyżek (gra na hossę) — inwestorzy kupują więcej, napędzając kolejny wzrost cen. Oczekiwany spadek cen (gra na bessę) skłania do wstrzymania zakupów (p ↓ ⇒ Q ↓).',
  },
};

const ENGEL_INFO: Record<
  Exclude<EngelCategory, 'all'>,
  { label: string; elasticity: string; examples: string; desc: string; color: string }
> = {
  basic: {
    label: 'Dobra podstawowe (żywność)',
    elasticity: '0 < Edd < 1',
    examples: 'Żywność, podstawowe artykuły higieniczne (Slajdy 136–137, 139)',
    desc: 'Popyt rośnie wolniej niż dochód (%ΔQ < %ΔI), dążąc do stanu nasycenia. Zgodnie z prawem Engla udział wydatków na żywność w budżecie domowym maleje wraz ze wzrostem dochodu!',
    color: 'var(--color-macro)',
  },
  unitary: {
    label: 'Odzież, obuwie, mieszkania',
    elasticity: 'Edd = 1 (kąt 45°)',
    examples: 'Odzież, obuwie, utrzymanie mieszkania (Slajdy 137, 140)',
    desc: 'Popyt rośnie w tym samym tempie co dochód (%ΔQ = %ΔI). Krzywa Engla jest prostą wychodzącą z początku układu pod kątem 45°, a udział w budżecie pozostaje stały.',
    color: 'var(--color-tip)',
  },
  luxury: {
    label: 'Dobra wyższego rzędu',
    elasticity: 'Edd > 1',
    examples: 'Sprzęt RTV, samochody, zagraniczna turystyka (Slajdy 137, 141)',
    desc: 'Popyt rośnie szybciej niż dochód (%ΔQ > %ΔI), często dopiero po przekroczeniu pewnego progu zamożności. Ich udział w wydatkach konsumenta rośnie.',
    color: 'var(--color-micro)',
  },
  inferior: {
    label: 'Dobra podrzędne (niższego rzędu)',
    elasticity: 'Edd < 0 (dla I > I₁)',
    examples: 'Tanie zamienniki żywnościowe, odzież używana (Slajd 138)',
    desc: 'Przy niskich dochodach (I < I₁) popyt rośnie (Edd > 0), lecz po przekroczeniu progu dochodu I₁ konsument zastępuje je dobrami lepszej jakości i popyt bezwzględnie maleje (Edd < 0).',
    color: 'var(--color-rose)',
  },
};

// Single-panel geometry (Modes 1 & 2)
const W = 600;
const H = 355;
const PAD = { l: 60, r: 30, t: 24, b: 48 };
const plotW = W - PAD.l - PAD.r;
const plotH = H - PAD.t - PAD.b;
const sx = (q: number) => PAD.l + (q / 100) * plotW;
const sy = (p: number) => PAD.t + plotH - (p / 100) * plotH;

// Upward demand curve Q(p) = 18 + 0.68 * p
const qAtUpwardP = (p: number) => 18 + 0.68 * p;

// Mode 2 (Bandwagon vs Snob) math:
// Anchor point E0 at p0 = 80, Q0 = 30.
// When price drops by dp = 80 - p:
// - Pure individual sum D_baz: Q = 30 + 0.62 * (80 - p)
// - Bandwagon (owczy pęd):     Q = 30 + 1.30 * (80 - p)  (flatter, strong expansion)
// - Snob (demonstracja):       Q = 30 + 0.28 * (80 - p)  (steeper, dampened expansion)
const socialCalc = computed(() => {
  const p0 = 80;
  const q0 = 30;
  const p1 = socialPrice.value;
  const dp = p0 - p1;
  const qBase = q0 + 0.62 * dp;
  const qBandwagon = q0 + 1.3 * dp;
  const qSnob = q0 + 0.28 * dp;
  return {
    p0,
    q0,
    p1,
    qBase,
    qBandwagon,
    qSnob,
    extraBandwagon: qBandwagon - qBase,
    dampSnob: qBase - qSnob,
  };
});

// Mode 3 (Engel curves + Engel's Law food share) side-by-side panel geometry
const PW = 290;
const PH = 265;
const PP = { l: 46, r: 20, t: 22, b: 42 };
const epw = PW - PP.l - PP.r;
const eph = PH - PP.t - PP.b;
const ex = (inc: number) => PP.l + (inc / 100) * epw;
const ey = (val: number) => PP.t + eph - (val / 100) * eph;

// Exact smooth functions Q(I) on I in [0..100]:
const engelBasicQ = (i: number) => 5.75 * Math.sqrt(i); // concave: 0 < Edd < 1 (at 95 -> 56)
const engelUnitaryQ = (i: number) => i; // exact 45-degree diagonal: Edd = 1
const engelLuxuryQ = (i: number) => (i <= 24 ? 0 : 0.0205 * (i - 24) * (i - 24)); // convex: Edd > 1 (at 90 -> 89)
const engelInferiorQ = (i: number) => {
  // Rises up to I1 = 42 (peak Q = 34), then falls for I > 42 (Edd < 0) — exact Slide 138!
  if (i <= 42) return 34 * (1 - Math.pow((42 - i) / 42, 2));
  return Math.max(10, 34 - 0.0076 * Math.pow(i - 42, 2));
};

// Food share in household budget (%) by Engel's Law (Slide 136):
// Falls smoothly from ~56% at I=15 to ~16% at I=95 while luxury share rises!
const foodBudgetShare = (i: number) => 64 / (1 + 0.031 * i);
const luxuryBudgetShare = (i: number) => Math.min(46, Math.max(3, 0.48 * i - 4));

function buildEngelPath(fn: (i: number) => number, iStart = 0, iEnd = 96): string {
  const pts: string[] = [];
  const steps = 60;
  for (let s = 0; s <= steps; s++) {
    const inc = iStart + (s / steps) * (iEnd - iStart);
    const val = fn(inc);
    if (val >= 0 && val <= 98) {
      pts.push(`${pts.length === 0 ? 'M' : 'L'} ${ex(inc).toFixed(1)} ${ey(val).toFixed(1)}`);
    }
  }
  return pts.join(' ');
}

const pathBasic = buildEngelPath(engelBasicQ, 0, 96);
const pathUnitary = buildEngelPath(engelUnitaryQ, 0, 94);
const pathLuxury = buildEngelPath(engelLuxuryQ, 24, 92);
const pathInferior = buildEngelPath(engelInferiorQ, 0, 96);
const pathFoodShare = buildEngelPath(foodBudgetShare, 8, 96);
const pathLuxuryShare = buildEngelPath(luxuryBudgetShare, 10, 96);

const engelReadout = computed(() => {
  const inc = incomeLevel.value;
  return {
    inc,
    qBasic: engelBasicQ(inc),
    qUnitary: engelUnitaryQ(inc),
    qLuxury: engelLuxuryQ(inc),
    qInferior: engelInferiorQ(inc),
    foodShare: foodBudgetShare(inc),
    luxuryShare: luxuryBudgetShare(inc),
  };
});

const defaultCaption = computed(() => {
  if (mode.value === 'bandwagon-snob') {
    return 'Slajd 89: Efekt naśladownictwa (owczego pędu) spłaszcza rynkową krzywą popytu (silniejsza reakcja ilości na spadek ceny), natomiast efekt demonstracji (snobizmu) ją usztywnia, bo masowa dostępność zniechęca snobów.';
  }
  if (mode.value === 'engel') {
    return 'Slajdy 136–141: Prawo Engla głosi, że wraz ze wzrostem dochodu konsumenta rosną kwotowe wydatki na żywność, ale ich procentowy udział w budżecie domowym systematycznie maleje.';
  }
  return 'Slajdy 90–97: Nietypowe krzywe popytu obejmują popyt sztywny (pionowa, Edp = 0), doskonale elastyczny (pozioma, |Edp| = ∞) oraz popyt o nachyleniu dodatnim (paradoksy Giffena, Veblena i spekulacyjny).';
});
</script>

<template>
  <figure class="graph-figure">
    <div class="graph-header">
      <figcaption class="graph-title">
        {{
          title ||
          (mode === 'atypical'
            ? 'Nietypowe funkcje popytu i paradoksy popytu (Giffena, Veblena, spekulacyjny)'
            : mode === 'bandwagon-snob'
              ? 'Efekt naśladownictwa (owczego pędu) vs efekt demonstracji (snobizmu)'
              : 'Prawo Engla i krzywe Engla (zależność popytu i struktury wydatków od dochodu)')
        }}
      </figcaption>
    </div>

    <!-- Primary mode tabs -->
    <div v-if="interactive" class="pill-bar" role="group" aria-label="Zagadnienia szczególne popytu">
      <button
        type="button"
        class="pill-btn"
        :aria-pressed="mode === 'atypical'"
        @click="mode = 'atypical'"
      >
        Nietypowe funkcje popytu (Slajdy 90–97)
      </button>
      <button
        type="button"
        class="pill-btn"
        :aria-pressed="mode === 'bandwagon-snob'"
        @click="mode = 'bandwagon-snob'"
      >
        Owczy pęd vs Snobizm (Slajd 89)
      </button>
      <button
        type="button"
        class="pill-btn"
        :aria-pressed="mode === 'engel'"
        @click="mode = 'engel'"
      >
        Prawo Engla i Krzywe Engla (Slajdy 136–141)
      </button>
    </div>

    <!-- ================= MODE 1: ATYPICAL DEMAND FUNCTIONS ================= -->
    <template v-if="mode === 'atypical'">
      <div class="sub-pills" role="group" aria-label="Rodzaj nietypowej krzywej popytu">
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="atypicalSub === 'vertical'"
          @click="atypicalSub = 'vertical'"
        >
          1. Pionowa (Edp = 0 — sztywny)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="atypicalSub === 'horizontal'"
          @click="atypicalSub = 'horizontal'"
        >
          2. Pozioma (|Edp| = ∞ — doskonale elastyczny)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="atypicalSub === 'upward'"
          @click="atypicalSub = 'upward'"
        >
          3. Dodatnie nachylenie (p ↑ ⇒ Q ↑ — 3 paradoksy)
        </button>
      </div>

      <!-- 3 paradox selector when upward-sloping -->
      <div
        v-if="atypicalSub === 'upward'"
        class="sub-pills paradox-pills"
        role="group"
        aria-label="Wybierz paradoks popytu ze slajdów"
      >
        <button
          type="button"
          class="pill-btn chip-sm is-macro"
          :aria-pressed="paradox === 'giffen'"
          @click="paradox = 'giffen'"
        >
          Paradoks Giffena (dobra podrzędne)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm is-macro"
          :aria-pressed="paradox === 'veblen'"
          @click="paradox = 'veblen'"
        >
          Paradoks Veblena (luksus / prestiż)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm is-macro"
          :aria-pressed="paradox === 'speculative'"
          @click="paradox = 'speculative'"
        >
          Paradoks spekulacyjny (hossa / bessa)
        </button>
      </div>

      <div class="graph-svg-wrap">
        <svg
          :viewBox="`0 0 ${W} ${H}`"
          class="econ-svg"
          role="img"
          :aria-label="
            atypicalSub === 'vertical'
              ? `Pionowa funkcja popytu Edp = 0: ilość Q0 = 50 pozostaje stała mimo zmiany ceny z p0 = 42 do p1 = ${testPriceAtypical}`
              : atypicalSub === 'horizontal'
                ? `Pozioma funkcja popytu |Edp| = nieskończoność: przy cenie p1 = 52 wielkość popytu zmienia się z Q0 = 35 do Q1 = ${testQtyHorizontal}`
                : `Dodatnio nachylona funkcja popytu (${PARADOX_INFO[paradox].title}): wzrost ceny z p0 = 32 do p1 = ${testPriceAtypical} zwiększa popyt`
          "
        >
          <!-- Grid -->
          <line v-for="g in [20, 40, 60, 80]" :key="'agx-' + g" :x1="sx(g)" :y1="PAD.t" :x2="sx(g)" :y2="PAD.t + plotH" stroke="var(--border-subtle)" stroke-dasharray="3 4" />
          <line v-for="g in [20, 40, 60, 80]" :key="'agy-' + g" :x1="PAD.l" :y1="sy(g)" :x2="PAD.l + plotW" :y2="sy(g)" stroke="var(--border-subtle)" stroke-dasharray="3 4" />

          <!-- Axes -->
          <line :x1="PAD.l" :y1="PAD.t" :x2="PAD.l" :y2="PAD.t + plotH" stroke="var(--ink-secondary)" stroke-width="2" />
          <line :x1="PAD.l" :y1="PAD.t + plotH" :x2="PAD.l + plotW" :y2="PAD.t + plotH" stroke="var(--ink-secondary)" stroke-width="2" />
          <text :x="PAD.l - 10" :y="PAD.t + plotH + 16" text-anchor="end" font-size="11" fill="var(--ink-muted)">0</text>
          <text :x="PAD.l + plotW / 2" :y="H - 10" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink-primary)">
            Popyt / Ilość dobra (Q)
          </text>
          <text :x="18" :y="PAD.t + plotH / 2" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink-primary)" :transform="`rotate(-90 18 ${PAD.t + plotH / 2})`">
            Cena dobra (p)
          </text>

          <!-- CASE 1: VERTICAL (Edp = 0, Slide 91) -->
          <template v-if="atypicalSub === 'vertical'">
            <line :x1="sx(50)" :y1="sy(10)" :x2="sx(50)" :y2="sy(92)" stroke="var(--color-rose)" stroke-width="3.5" />
            <text :x="sx(50) + 10" :y="sy(88)" font-size="13" font-weight="700" fill="var(--color-rose)">
              D (Edp = 0 — popyt sztywny)
            </text>

            <!-- p0 = 42 -->
            <line :x1="PAD.l" :y1="sy(42)" :x2="sx(50)" :y2="sy(42)" stroke="var(--ink-muted)" stroke-dasharray="4 3" />
            <circle :cx="sx(50)" :cy="sy(42)" r="5.5" fill="var(--ink-muted)" stroke="var(--bg-surface)" stroke-width="1.8" />
            <text :x="PAD.l - 8" :y="sy(42) + 4" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink-muted)">p₀</text>

            <!-- p1 interactive -->
            <line :x1="PAD.l" :y1="sy(testPriceAtypical)" :x2="sx(50)" :y2="sy(testPriceAtypical)" stroke="var(--color-rose)" stroke-dasharray="5 3" stroke-width="1.8" />
            <circle :cx="sx(50)" :cy="sy(testPriceAtypical)" r="6.5" fill="var(--color-rose)" stroke="var(--bg-surface)" stroke-width="2" />
            <text :x="PAD.l - 8" :y="sy(testPriceAtypical) + 4" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--color-rose)">p₁</text>
            <text :x="sx(50) + 10" :y="sy(testPriceAtypical) + 4" font-size="11.5" font-weight="700" fill="var(--ink-primary)">
              Q₀ = const (brak reakcji na cenę)
            </text>

            <text :x="sx(50)" :y="PAD.t + plotH + 18" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink-primary)">Q₀</text>
          </template>

          <!-- CASE 2: HORIZONTAL (|Edp| = ∞, Slide 92) -->
          <template v-else-if="atypicalSub === 'horizontal'">
            <line :x1="PAD.l" :y1="sy(52)" :x2="sx(94)" :y2="sy(52)" stroke="var(--color-macro)" stroke-width="3.5" />
            <text :x="sx(92)" :y="sy(52) - 10" text-anchor="end" font-size="13" font-weight="700" fill="var(--color-macro)">
              D (|Edp| = ∞ — popyt doskonale elastyczny)
            </text>
            <text :x="PAD.l - 8" :y="sy(52) + 4" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-macro)">p₁</text>

            <!-- Q0 = 35 -->
            <line :x1="sx(35)" :y1="sy(52)" :x2="sx(35)" :y2="PAD.t + plotH" stroke="var(--ink-muted)" stroke-dasharray="4 3" />
            <circle :cx="sx(35)" :cy="sy(52)" r="5.5" fill="var(--ink-muted)" stroke="var(--bg-surface)" stroke-width="1.8" />
            <text :x="sx(35)" :y="PAD.t + plotH + 18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink-muted)">Q₀</text>

            <!-- Q1 interactive -->
            <line :x1="sx(testQtyHorizontal)" :y1="sy(52)" :x2="sx(testQtyHorizontal)" :y2="PAD.t + plotH" stroke="var(--color-macro)" stroke-dasharray="5 3" stroke-width="1.8" />
            <circle :cx="sx(testQtyHorizontal)" :cy="sy(52)" r="6.5" fill="var(--color-macro)" stroke="var(--bg-surface)" stroke-width="2" />
            <text :x="sx(testQtyHorizontal)" :y="PAD.t + plotH + 18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-macro)">Q₁</text>

            <text :x="sx(50)" :y="sy(74)" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--color-rose)">
              Powyżej ceny rynkowej p₁: popyt spada natychmiast do Q = 0!
            </text>
          </template>

          <!-- CASE 3: UPWARD SLOPING (p ↑ => Q ↑, Slides 93–97) -->
          <template v-else>
            <!-- Reference normal Marshallian demand (faint dashed) -->
            <line :x1="sx(20)" :y1="sy(85)" :x2="sx(85)" :y2="sy(20)" stroke="var(--ink-muted)" stroke-opacity="0.32" stroke-width="1.6" stroke-dasharray="5 5" />
            <text :x="sx(83)" :y="sy(16)" text-anchor="end" font-size="10.5" fill="var(--ink-muted)">
              Zwykłe prawo popytu (dla porównania)
            </text>

            <!-- Upward sloping D: Q = 18 + 0.68 p for p in [12..90] -->
            <line
              :x1="sx(qAtUpwardP(12))"
              :y1="sy(12)"
              :x2="sx(qAtUpwardP(90))"
              :y2="sy(90)"
              stroke="var(--color-micro)"
              stroke-width="3.5"
            />
            <text :x="sx(qAtUpwardP(88)) - 8" :y="sy(88) - 8" text-anchor="end" font-size="12.5" font-weight="700" fill="var(--color-micro)">
              D (nachylenie dodatnie: p ↑ ⇒ Q ↑)
            </text>

            <!-- Base point (Q0, p0 = 32) -->
            <line :x1="PAD.l" :y1="sy(32)" :x2="sx(qAtUpwardP(32))" :y2="sy(32)" stroke="var(--ink-muted)" stroke-dasharray="4 3" />
            <line :x1="sx(qAtUpwardP(32))" :y1="sy(32)" :x2="sx(qAtUpwardP(32))" :y2="PAD.t + plotH" stroke="var(--ink-muted)" stroke-dasharray="4 3" />
            <circle :cx="sx(qAtUpwardP(32))" :cy="sy(32)" r="5.5" fill="var(--ink-muted)" stroke="var(--bg-surface)" stroke-width="1.8" />
            <text :x="PAD.l - 8" :y="sy(32) + 4" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink-muted)">p₀</text>
            <text :x="sx(qAtUpwardP(32))" :y="PAD.t + plotH + 18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink-muted)">Q₀</text>

            <!-- Active point (Q1, p1 = testPriceAtypical) -->
            <line :x1="PAD.l" :y1="sy(testPriceAtypical)" :x2="sx(qAtUpwardP(testPriceAtypical))" :y2="sy(testPriceAtypical)" stroke="var(--color-micro)" stroke-dasharray="4 3" stroke-width="1.6" />
            <line :x1="sx(qAtUpwardP(testPriceAtypical))" :y1="sy(testPriceAtypical)" :x2="sx(qAtUpwardP(testPriceAtypical))" :y2="PAD.t + plotH" stroke="var(--color-micro)" stroke-dasharray="4 3" stroke-width="1.6" />
            <circle :cx="sx(qAtUpwardP(testPriceAtypical))" :cy="sy(testPriceAtypical)" r="6.5" fill="var(--color-micro)" stroke="var(--bg-surface)" stroke-width="2" />
            <text :x="PAD.l - 8" :y="sy(testPriceAtypical) + 4" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--color-micro)">p₁</text>
            <text :x="sx(qAtUpwardP(testPriceAtypical))" :y="PAD.t + plotH + 18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--color-micro)">Q₁</text>
          </template>
        </svg>
      </div>

      <!-- Explanation box for selected atypical curve / paradox -->
      <div class="explain-card">
        <template v-if="atypicalSub === 'vertical'">
          <div class="explain-head">
            <span class="badge badge-rose">Slajd 91 i 117 • Edp = 0</span>
            <strong>Popyt doskonale nieelastyczny (sztywny)</strong>
          </div>
          <p>
            Wielkość popytu <strong>nie reaguje na zmianę ceny</strong> (<span class="mono">Q₀ = const</span> niezależnie od tego, czy cena wynosi <span class="mono">p₀</span> czy <span class="mono">p₁</span>). Dotyczy dóbr niezbędnych do życia i pozbawionych substytutów — np. <strong>leków ratujących życie (insulina)</strong>.
          </p>
        </template>

        <template v-else-if="atypicalSub === 'horizontal'">
          <div class="explain-head">
            <span class="badge badge-macro">Slajd 92 i 125 • |Edp| = ∞</span>
            <strong>Popyt doskonale elastyczny</strong>
          </div>
          <p>
            Charakterystyczny dla <strong>rynku doskonale konkurencyjnego</strong> (np. owoce, warzywa, zboże od pojedynczego rolnika). Przy danej cenie rynkowej <span class="mono">p₁</span> nabywcy kupują różne ilości (<span class="mono">Q₀ → Q₁</span>), ale najmniejsze podniesienie ceny powyżej <span class="mono">p₁</span> powoduje utratę wszystkich klientów.
          </p>
        </template>

        <template v-else>
          <div class="explain-head">
            <span class="badge badge-micro">{{ PARADOX_INFO[paradox].badge }}</span>
            <strong>{{ PARADOX_INFO[paradox].title }}</strong>
          </div>
          <p><strong>Przykład z wykładu:</strong> {{ PARADOX_INFO[paradox].example }}</p>
          <p>{{ PARADOX_INFO[paradox].mechanism }}</p>
        </template>
      </div>

      <div v-if="interactive" class="graph-controls">
        <label v-if="atypicalSub !== 'horizontal'" class="control-field">
          <span class="control-label-row">
            <span>Poziom ceny po zmianie (p₁ względem p₀)</span>
            <span class="control-value">p₁ = {{ testPriceAtypical }} j.p.</span>
          </span>
          <input v-model.number="testPriceAtypical" type="range" min="18" max="86" step="2" />
        </label>
        <label v-else class="control-field">
          <span class="control-label-row">
            <span>Wielkość popytu przy stałej cenie p₁ (Q₁)</span>
            <span class="control-value">Q₁ = {{ testQtyHorizontal }} jedn.</span>
          </span>
          <input v-model.number="testQtyHorizontal" type="range" min="15" max="88" step="1" />
        </label>
      </div>
    </template>

    <!-- ================= MODE 2: BANDWAGON VS SNOB EFFECT ================= -->
    <template v-else-if="mode === 'bandwagon-snob'">
      <div class="sub-pills" role="group" aria-label="Wybierz efekt zewnętrzny konsumpcji">
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="socialView === 'both'"
          @click="socialView = 'both'"
        >
          Porównaj oba efekty naraz
        </button>
        <button
          type="button"
          class="pill-btn chip-sm is-macro"
          :aria-pressed="socialView === 'bandwagon'"
          @click="socialView = 'bandwagon'"
        >
          Efekt naśladownictwa (owczego pędu)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="socialView === 'snob'"
          @click="socialView = 'snob'"
        >
          Efekt demonstracji (snobizmu)
        </button>
      </div>

      <div class="graph-svg-wrap">
        <svg
          :viewBox="`0 0 ${W} ${H}`"
          class="econ-svg"
          role="img"
          :aria-label="`Porównanie efektu owczego pędu i snobizmu: przy spadku ceny z p0=${socialCalc.p0} do p1=${socialCalc.p1} zwykły popyt rośnie z 30 do ${socialCalc.qBase.toFixed(0)}, przy owczym pędzie do ${socialCalc.qBandwagon.toFixed(0)}, a przy snobizmie tylko do ${socialCalc.qSnob.toFixed(0)}`"
        >
          <line v-for="g in [20, 40, 60, 80]" :key="'sgx-' + g" :x1="sx(g)" :y1="PAD.t" :x2="sx(g)" :y2="PAD.t + plotH" stroke="var(--border-subtle)" stroke-dasharray="3 4" />
          <line v-for="g in [20, 40, 60, 80]" :key="'sgy-' + g" :x1="PAD.l" :y1="sy(g)" :x2="PAD.l + plotW" :y2="sy(g)" stroke="var(--border-subtle)" stroke-dasharray="3 4" />

          <!-- Axes -->
          <line :x1="PAD.l" :y1="PAD.t" :x2="PAD.l" :y2="PAD.t + plotH" stroke="var(--ink-secondary)" stroke-width="2" />
          <line :x1="PAD.l" :y1="PAD.t + plotH" :x2="PAD.l + plotW" :y2="PAD.t + plotH" stroke="var(--ink-secondary)" stroke-width="2" />
          <text :x="PAD.l + plotW / 2" :y="H - 10" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink-primary)">
            Popyt rynkowy (Q)
          </text>
          <text :x="18" :y="PAD.t + plotH / 2" text-anchor="middle" font-size="12.5" font-weight="600" fill="var(--ink-primary)" :transform="`rotate(-90 18 ${PAD.t + plotH / 2})`">
            Cena dobra (p)
          </text>

          <!-- Baseline pure price-effect curve D_baz (dashed): passes through (30, 80) and (73.4, 10) -->
          <line
            :x1="sx(23.8)"
            :y1="sy(90)"
            :x2="sx(70.3)"
            :y2="sy(15)"
            stroke="var(--ink-muted)"
            stroke-width="2.2"
            stroke-dasharray="6 4"
          />
          <text :x="sx(69)" :y="sy(13)" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink-muted)">
            D_baz (bez efektu mody/snobizmu)
          </text>

          <!-- Bandwagon curve D_owczy (flatter!): passes through (30, 80) and (95, 30) -->
          <g v-if="socialView !== 'snob'">
            <line
              :x1="sx(19.6)"
              :y1="sy(88)"
              :x2="sx(95)"
              :y2="sy(30)"
              stroke="var(--color-macro)"
              stroke-width="3.4"
            />
            <text :x="sx(94)" :y="sy(30) - 9" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-macro)">
              D_owczy (efekt naśladownictwa — spłaszcza D)
            </text>
          </g>

          <!-- Snob curve D_snob (steeper!): passes through (30, 80) and (48.2, 15) -->
          <g v-if="socialView !== 'bandwagon'">
            <line
              :x1="sx(27.2)"
              :y1="sy(90)"
              :x2="sx(48.2)"
              :y2="sy(15)"
              stroke="var(--color-rose)"
              stroke-width="3.4"
            />
            <text :x="sx(47)" :y="sy(15) - 6" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-rose)">
              D_snob (snobizm — usztywnia D)
            </text>
          </g>

          <!-- Starting anchor E0 (30, 80) -->
          <line :x1="PAD.l" :y1="sy(80)" :x2="sx(30)" :y2="sy(80)" stroke="var(--ink-muted)" stroke-dasharray="3 3" />
          <line :x1="sx(30)" :y1="sy(80)" :x2="sx(30)" :y2="PAD.t + plotH" stroke="var(--ink-muted)" stroke-dasharray="3 3" />
          <circle :cx="sx(30)" :cy="sy(80)" r="5.5" fill="var(--ink-primary)" stroke="var(--bg-surface)" stroke-width="1.8" />
          <text :x="PAD.l - 8" :y="sy(80) + 4" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--ink-primary)">p₀</text>
          <text :x="sx(30)" :y="PAD.t + plotH + 18" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ink-primary)">Q₀</text>

          <!-- Active price line p1 -->
          <line
            :x1="PAD.l"
            :y1="sy(socialCalc.p1)"
            :x2="sx(Math.min(96, socialView === 'snob' ? socialCalc.qBase : socialCalc.qBandwagon))"
            :y2="sy(socialCalc.p1)"
            stroke="var(--color-micro)"
            stroke-dasharray="4 3"
          />
          <text :x="PAD.l - 8" :y="sy(socialCalc.p1) + 4" text-anchor="end" font-size="11.5" font-weight="700" fill="var(--color-micro)">p₁</text>

          <!-- Base reaction point -->
          <circle :cx="sx(socialCalc.qBase)" :cy="sy(socialCalc.p1)" r="5" fill="var(--ink-muted)" stroke="var(--bg-surface)" stroke-width="1.6" />

          <!-- Bandwagon point & bonus highlight -->
          <g v-if="socialView !== 'snob'">
            <line
              :x1="sx(socialCalc.qBase)"
              :y1="sy(socialCalc.p1)"
              :x2="sx(Math.min(96, socialCalc.qBandwagon))"
              :y2="sy(socialCalc.p1)"
              stroke="var(--color-macro)"
              stroke-width="4"
            />
            <circle :cx="sx(Math.min(96, socialCalc.qBandwagon))" :cy="sy(socialCalc.p1)" r="6" fill="var(--color-macro)" stroke="var(--bg-surface)" stroke-width="2" />
            <line :x1="sx(Math.min(96, socialCalc.qBandwagon))" :y1="sy(socialCalc.p1)" :x2="sx(Math.min(96, socialCalc.qBandwagon))" :y2="PAD.t + plotH" stroke="var(--color-macro)" stroke-dasharray="3 3" />
            <text
              v-if="socialCalc.qBandwagon > 40"
              :x="sx(Math.min(96, socialCalc.qBandwagon))"
              :y="PAD.t + plotH + 18"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--color-macro)"
            >
              Q_owczy
            </text>
          </g>

          <!-- Snob point & dampening highlight -->
          <g v-if="socialView !== 'bandwagon'">
            <line
              :x1="sx(socialCalc.qSnob)"
              :y1="sy(socialCalc.p1)"
              :x2="sx(socialCalc.qBase)"
              :y2="sy(socialCalc.p1)"
              stroke="var(--color-rose)"
              stroke-width="4"
            />
            <circle :cx="sx(socialCalc.qSnob)" :cy="sy(socialCalc.p1)" r="6" fill="var(--color-rose)" stroke="var(--bg-surface)" stroke-width="2" />
            <line :x1="sx(socialCalc.qSnob)" :y1="sy(socialCalc.p1)" :x2="sx(socialCalc.qSnob)" :y2="PAD.t + plotH" stroke="var(--color-rose)" stroke-dasharray="3 3" />
            <text
              v-if="socialCalc.qSnob > 38"
              :x="sx(socialCalc.qSnob)"
              :y="PAD.t + plotH + 18"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--color-rose)"
            >
              Q_snob
            </text>
          </g>
        </svg>
      </div>

      <div class="graph-readout">
        <span class="readout-item">Spadek ceny: <strong>p₀ = 80 → p₁ = {{ socialCalc.p1 }}</strong></span>
        <span class="readout-item">Zwykła reakcja cenowa: <strong>Q_baz = {{ socialCalc.qBase.toFixed(0) }}</strong></span>
        <span v-if="socialView !== 'snob'" class="readout-item">
          Owczy pęd (moda): <strong class="val-macro">Q = {{ socialCalc.qBandwagon.toFixed(0) }} (+{{ socialCalc.extraBandwagon.toFixed(0) }} z naśladownictwa)</strong>
        </span>
        <span v-if="socialView !== 'bandwagon'" class="readout-item">
          Snobizm (utrata unikalności): <strong class="val-rose">Q = {{ socialCalc.qSnob.toFixed(0) }} (−{{ socialCalc.dampSnob.toFixed(0) }} odpływ snobów)</strong>
        </span>
      </div>

      <div v-if="interactive" class="graph-controls">
        <label class="control-field">
          <span class="control-label-row">
            <span>Obniżka ceny rynkowej dobra (p₁ &lt; p₀ = 80)</span>
            <span class="control-value">p₁ = {{ socialCalc.p1 }} zł</span>
          </span>
          <input v-model.number="socialPrice" type="range" min="30" max="72" step="2" />
        </label>
      </div>
    </template>

    <!-- ================= MODE 3: ENGEL'S LAW & ENGEL CURVES ================= -->
    <template v-else>
      <div class="sub-pills" role="group" aria-label="Wybierz krzywą Engla według rodzaju dobra">
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="engelCat === 'all'"
          @click="engelCat = 'all'"
        >
          Wszystkie 4 krzywe Engla
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="engelCat === 'basic'"
          @click="engelCat = 'basic'"
        >
          1. Podstawowe (0 &lt; Edd &lt; 1 — żywność)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="engelCat === 'unitary'"
          @click="engelCat = 'unitary'"
        >
          2. Edd = 1 (45° — odzież, mieszkania)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="engelCat === 'luxury'"
          @click="engelCat = 'luxury'"
        >
          3. Wyższego rzędu (Edd &gt; 1 — RTV, auta)
        </button>
        <button
          type="button"
          class="pill-btn chip-sm"
          :aria-pressed="engelCat === 'inferior'"
          @click="engelCat = 'inferior'"
        >
          4. Podrzędne (Edd &lt; 0 powyżej I₁)
        </button>
      </div>

      <div class="compare-grid">
        <!-- Left Panel: Krzywe Engla Q(I) (Slides 138–141) -->
        <div class="panel-card">
          <div class="panel-heading">
            <strong>A. Krzywe Engla — popyt Q względem dochodu I</strong>
            <span class="badge badge-micro">Slajdy 138–141</span>
          </div>
          <svg
            :viewBox="`0 0 ${PW} ${PH}`"
            class="econ-svg"
            role="img"
            aria-label="Cztery krzywe Engla pokazujące zależność wielkości popytu Q od dochodu I dla dóbr podstawowych, jednostkowych, wyższego rzędu i podrzędnych"
          >
            <line v-for="g in [25, 50, 75]" :key="'elx-' + g" :x1="ex(g)" :y1="PP.t" :x2="ex(g)" :y2="PP.t + eph" stroke="var(--border-subtle)" stroke-dasharray="3 4" />
            <line v-for="g in [25, 50, 75]" :key="'ely-' + g" :x1="PP.l" :y1="ey(g)" :x2="PP.l + epw" :y2="ey(g)" stroke="var(--border-subtle)" stroke-dasharray="3 4" />

            <!-- Axes: I (income) & Q (quantity) -->
            <line :x1="PP.l" :y1="PP.t" :x2="PP.l" :y2="PP.t + eph" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <line :x1="PP.l" :y1="PP.t + eph" :x2="PP.l + epw" :y2="PP.t + eph" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <text :x="PP.l - 6" :y="PP.t + eph + 13" text-anchor="end" font-size="10" fill="var(--ink-muted)">0</text>
            <text :x="PP.l + epw / 2" :y="PH - 8" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink-primary)">
              Dochód konsumenta (I)
            </text>
            <text :x="14" :y="PP.t + eph / 2" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink-primary)" :transform="`rotate(-90 14 ${PP.t + eph / 2})`">
              Popyt / Ilość (Q)
            </text>

            <!-- Threshold I1 = 42 for inferior good (Slide 138) -->
            <g v-if="engelCat === 'inferior' || engelCat === 'all'">
              <line :x1="ex(42)" :y1="ey(34)" :x2="ex(42)" :y2="PP.t + eph" stroke="var(--color-rose)" stroke-opacity="0.55" stroke-dasharray="3 3" />
              <text :x="ex(42)" :y="PP.t + eph + 14" text-anchor="middle" font-size="10" font-weight="700" fill="var(--color-rose)">I₁</text>
            </g>

            <!-- 1. Basic (0 < E < 1) -->
            <path
              :d="pathBasic"
              fill="none"
              stroke="var(--color-macro)"
              :stroke-width="engelCat === 'basic' ? 3.2 : 2.2"
              :stroke-opacity="engelCat === 'all' || engelCat === 'basic' ? 1 : 0.2"
            />
            <text
              v-if="engelCat === 'all' || engelCat === 'basic'"
              :x="ex(96)"
              :y="ey(engelBasicQ(95)) - 6"
              text-anchor="end"
              font-size="9.5"
              font-weight="700"
              fill="var(--color-macro)"
            >
              0 &lt; E &lt; 1 (żywność)
            </text>

            <!-- 2. Unitary (E = 1, 45°) -->
            <path
              :d="pathUnitary"
              fill="none"
              stroke="var(--color-tip)"
              :stroke-width="engelCat === 'unitary' ? 3.2 : 2"
              stroke-dasharray="5 3"
              :stroke-opacity="engelCat === 'all' || engelCat === 'unitary' ? 1 : 0.2"
            />
            <text
              v-if="engelCat === 'all' || engelCat === 'unitary'"
              :x="ex(68)"
              :y="ey(engelUnitaryQ(68)) - 8"
              text-anchor="end"
              font-size="9.5"
              font-weight="700"
              fill="var(--color-tip)"
            >
              E = 1 (45°)
            </text>

            <!-- 3. Luxury (E > 1) -->
            <path
              :d="pathLuxury"
              fill="none"
              stroke="var(--color-micro)"
              :stroke-width="engelCat === 'luxury' ? 3.2 : 2.3"
              :stroke-opacity="engelCat === 'all' || engelCat === 'luxury' ? 1 : 0.2"
            />
            <text
              v-if="engelCat === 'all' || engelCat === 'luxury'"
              :x="ex(89)"
              :y="ey(engelLuxuryQ(90)) - 4"
              text-anchor="end"
              font-size="9.5"
              font-weight="700"
              fill="var(--color-micro)"
            >
              E &gt; 1 (luksus)
            </text>

            <!-- 4. Inferior (E < 0 for I > I1) -->
            <path
              :d="pathInferior"
              fill="none"
              stroke="var(--color-rose)"
              :stroke-width="engelCat === 'inferior' ? 3.2 : 2.3"
              :stroke-opacity="engelCat === 'all' || engelCat === 'inferior' ? 1 : 0.2"
            />
            <text
              v-if="engelCat === 'all' || engelCat === 'inferior'"
              :x="ex(96)"
              :y="ey(engelInferiorQ(95)) - 6"
              text-anchor="end"
              font-size="9.5"
              font-weight="700"
              fill="var(--color-rose)"
            >
              E &lt; 0 (podrzędne)
            </text>

            <!-- Active income vertical cursor -->
            <line :x1="ex(incomeLevel)" :y1="PP.t" :x2="ex(incomeLevel)" :y2="PP.t + eph" stroke="var(--ink-primary)" stroke-opacity="0.45" stroke-dasharray="3 3" />
            <circle v-if="engelCat === 'all' || engelCat === 'basic'" :cx="ex(incomeLevel)" :cy="ey(engelReadout.qBasic)" r="4" fill="var(--color-macro)" />
            <circle v-if="engelCat === 'all' || engelCat === 'unitary'" :cx="ex(incomeLevel)" :cy="ey(engelReadout.qUnitary)" r="4" fill="var(--color-tip)" />
            <circle v-if="(engelCat === 'all' || engelCat === 'luxury') && engelReadout.qLuxury <= 98" :cx="ex(incomeLevel)" :cy="ey(engelReadout.qLuxury)" r="4" fill="var(--color-micro)" />
            <circle v-if="engelCat === 'all' || engelCat === 'inferior'" :cx="ex(incomeLevel)" :cy="ey(engelReadout.qInferior)" r="4" fill="var(--color-rose)" />
          </svg>
        </div>

        <!-- Right Panel: Prawo Engla — udział wydatków na żywność w budżecie (%) -->
        <div class="panel-card">
          <div class="panel-heading">
            <strong>B. Prawo Engla — udział żywności w budżecie (%)</strong>
            <span class="badge badge-macro">Slajd 136</span>
          </div>
          <svg
            :viewBox="`0 0 ${PW} ${PH}`"
            class="econ-svg"
            role="img"
            :aria-label="`Prawo Engla: przy dochodzie I = ${incomeLevel} udział wydatków na żywność w budżecie spada do ${engelReadout.foodShare.toFixed(0)}%`"
          >
            <line v-for="g in [25, 50, 75]" :key="'erx-' + g" :x1="ex(g)" :y1="PP.t" :x2="ex(g)" :y2="PP.t + eph" stroke="var(--border-subtle)" stroke-dasharray="3 4" />
            <line v-for="g in [20, 40, 60]" :key="'ery-' + g" :x1="PP.l" :y1="ey(g)" :x2="PP.l + epw" :y2="ey(g)" stroke="var(--border-subtle)" stroke-dasharray="3 4" />

            <line :x1="PP.l" :y1="PP.t" :x2="PP.l" :y2="PP.t + eph" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <line :x1="PP.l" :y1="PP.t + eph" :x2="PP.l + epw" :y2="PP.t + eph" stroke="var(--ink-secondary)" stroke-width="1.8" />
            <text v-for="g in [20, 40, 60]" :key="'ert-' + g" :x="PP.l - 6" :y="ey(g) + 3" text-anchor="end" font-size="9.5" fill="var(--ink-muted)">{{ g }}%</text>
            <text :x="PP.l + epw / 2" :y="PH - 8" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ink-primary)">
              Dochód konsumenta (I)
            </text>
            <text :x="13" :y="PP.t + eph / 2" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ink-primary)" :transform="`rotate(-90 13 ${PP.t + eph / 2})`">
              Udział w budżecie (%)
            </text>

            <!-- Falling share of food in budget (Engel's Law!) -->
            <path :d="pathFoodShare" fill="none" stroke="var(--color-macro)" stroke-width="3.2" />
            <text :x="ex(22)" :y="ey(foodBudgetShare(22)) - 8" text-anchor="start" font-size="10" font-weight="700" fill="var(--color-macro)">
              Żywność (% budżetu ↓)
            </text>

            <!-- Rising share of luxury goods -->
            <path :d="pathLuxuryShare" fill="none" stroke="var(--color-micro)" stroke-width="2.2" stroke-dasharray="5 3" />
            <text :x="ex(95)" :y="ey(luxuryBudgetShare(94)) - 8" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--color-micro)">
              Dobra wyższego rzędu (% ↑)
            </text>

            <!-- Active cursor -->
            <line :x1="ex(incomeLevel)" :y1="PP.t" :x2="ex(incomeLevel)" :y2="PP.t + eph" stroke="var(--ink-primary)" stroke-opacity="0.45" stroke-dasharray="3 3" />
            <circle :cx="ex(incomeLevel)" :cy="ey(engelReadout.foodShare)" r="5.5" fill="var(--color-macro)" stroke="var(--bg-canvas)" stroke-width="1.8" />
            <text
              :x="incomeLevel > 66 ? ex(incomeLevel) - 8 : ex(incomeLevel) + 8"
              :y="ey(engelReadout.foodShare) + 15"
              :text-anchor="incomeLevel > 66 ? 'end' : 'start'"
              font-size="10.5"
              font-weight="700"
              fill="var(--color-macro)"
            >
              {{ engelReadout.foodShare.toFixed(0) }}% budżetu
            </text>
          </svg>
        </div>
      </div>

      <!-- Detail card when a single Engel curve is selected -->
      <div v-if="engelCat !== 'all'" class="explain-card">
        <div class="explain-head">
          <span class="badge badge-micro">{{ ENGEL_INFO[engelCat].elasticity }}</span>
          <strong>{{ ENGEL_INFO[engelCat].label }} — {{ ENGEL_INFO[engelCat].examples }}</strong>
        </div>
        <p>{{ ENGEL_INFO[engelCat].desc }}</p>
      </div>

      <div class="graph-readout">
        <span class="readout-item">Poziom dochodu I: <strong>{{ incomeLevel }} j.p.</strong></span>
        <span class="readout-item">
          Udział żywności w budżecie (Prawo Engla):
          <strong class="val-macro">{{ engelReadout.foodShare.toFixed(1) }}%</strong> (maleje przy wzroście I!)
        </span>
        <span class="readout-item">
          Udział dóbr wyższego rzędu: <strong>{{ engelReadout.luxuryShare.toFixed(1) }}%</strong>
        </span>
      </div>

      <div v-if="interactive" class="graph-controls">
        <label class="control-field">
          <span class="control-label-row">
            <span>Dochód konsumenta (I) — sprawdź zmianę popytu Q i udziału żywności</span>
            <span class="control-value">I = {{ incomeLevel }} j.p.</span>
          </span>
          <input v-model.number="incomeLevel" type="range" min="15" max="92" step="1" />
        </label>
      </div>
    </template>

    <p class="graph-caption">{{ caption || defaultCaption }}</p>
  </figure>
</template>

<style scoped>
.pill-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-block-end: 0.65rem;
}

.sub-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-block-end: 0.7rem;
}

.paradox-pills {
  padding-block-start: 0.1rem;
}

.chip-sm {
  padding: 0.3rem 0.7rem;
  min-block-size: 2rem;
  font-size: 0.8rem;
}

.compare-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15.5rem, 1fr));
  gap: 0.9rem;
}

.panel-card {
  padding: 0.8rem;
  border-radius: var(--radius-md);
  background: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
}

.panel-card :deep(svg.econ-svg text) {
  stroke: var(--bg-canvas);
}

.panel-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.35rem;
  margin-block-end: 0.45rem;
  font-size: 0.84rem;
}

.explain-card {
  margin-block-start: 0.85rem;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  background: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
  border-inline-start: 4px solid var(--color-micro);
  font-size: 0.88rem;
}

.explain-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-block-end: 0.35rem;
}

.explain-card p {
  margin: 0.25rem 0 0;
  font-size: 0.86rem;
  line-height: 1.55;
}

.val-macro {
  color: var(--color-macro);
}

.val-rose {
  color: var(--color-rose);
}
</style>
