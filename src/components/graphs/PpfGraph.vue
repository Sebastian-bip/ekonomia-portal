<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { RotateCcw } from 'lucide-vue-next';

type PpfMode = 'bread-machines' | 'shifts' | 'linear-vs-concave';
type PointFilter = 'all' | 'efficient' | 'inefficient' | 'unattainable';

interface PpfVariant {
  id: string;
  machines: number; // X axis (w tys.)
  bread: number; // Y axis (w tys.)
}

/**
 * Exact lecture table from Slide 37 (wykład wstępny, dr E. Ratowska-Dziobiak):
 * Warianty A–J: Produkcja chleba (w tys.) 1400 -> 0, Produkcja maszyn (w tys.) 0 -> 500
 */
const BASE_VARIANTS: PpfVariant[] = [
  { id: 'A', machines: 0, bread: 1400 },
  { id: 'B', machines: 100, bread: 1350 },
  { id: 'C', machines: 140, bread: 1300 },
  { id: 'D', machines: 200, bread: 1200 },
  { id: 'E', machines: 250, bread: 1100 },
  { id: 'F', machines: 300, bread: 960 },
  { id: 'G', machines: 350, bread: 800 },
  { id: 'H', machines: 400, bread: 600 },
  { id: 'I', machines: 440, bread: 400 },
  { id: 'J', machines: 500, bread: 0 },
];

/** Slide 46 linear PPF variants (Dobra inwestycyjne 0..500 mld zł vs konsumpcyjne 500..0 mld zł) */
const LINEAR_SLIDE46_VARIANTS = [
  { id: 'A', inv: 0, cons: 500 },
  { id: 'B', inv: 100, cons: 400 },
  { id: 'C', inv: 200, cons: 300 },
  { id: 'D', inv: 300, cons: 200 },
  { id: 'E', inv: 400, cons: 100 },
  { id: 'F', inv: 500, cons: 0 },
];

const props = withDefaults(
  defineProps<{
    preset?: string;
    title?: string;
    caption?: string;
    interactive?: boolean;
  }>(),
  {
    preset: 'bread-machines',
    interactive: true,
  },
);

function resolveMode(p?: string): PpfMode {
  if (p === 'shifts' || p === 'linear-vs-concave') return p;
  return 'bread-machines';
}

const mode = ref<PpfMode>(resolveMode(props.preset));
const pointFilter = ref<PointFilter>('all');

// Opportunity cost transition: index of start variant (0..8) -> next or chosen variant
const fromIdx = ref(3); // Default D (200, 1200) -> F (300, 960) or E
const toIdx = ref(5); // F (300, 960)
const selectedSpecial = ref<'none' | 'K' | 'L'>('none');

// Shifts mode controls (multipliers in %, 100 = baseline)
const shiftMachinesPct = ref(props.preset === 'shifts' ? 120 : 100);
const shiftBreadPct = ref(props.preset === 'shifts' ? 120 : 100);

// Linear-vs-concave sub-view: 'overlay' (compare on Bread-Machines) | 'slide46' (exact Slide 46 table 500 mld zł)
const linearView = ref<'overlay' | 'slide46'>('overlay');

watch(
  () => props.preset,
  (next) => {
    mode.value = resolveMode(next);
    if (next === 'shifts') {
      shiftMachinesPct.value = 120;
      shiftBreadPct.value = 120;
    } else {
      shiftMachinesPct.value = 100;
      shiftBreadPct.value = 100;
    }
  },
);

function setMode(next: PpfMode): void {
  mode.value = next;
  if (next === 'shifts' && shiftMachinesPct.value === 100 && shiftBreadPct.value === 100) {
    shiftMachinesPct.value = 120;
    shiftBreadPct.value = 120;
  } else if (next !== 'shifts') {
    shiftMachinesPct.value = 100;
    shiftBreadPct.value = 100;
  }
}

function reset(): void {
  pointFilter.value = 'all';
  fromIdx.value = 3;
  toIdx.value = 5;
  selectedSpecial.value = 'none';
  shiftMachinesPct.value = mode.value === 'shifts' ? 120 : 100;
  shiftBreadPct.value = mode.value === 'shifts' ? 120 : 100;
  linearView.value = 'overlay';
}

function applyShiftScenario(mPct: number, bPct: number): void {
  shiftMachinesPct.value = mPct;
  shiftBreadPct.value = bPct;
}

function selectStepPair(start: number, end: number): void {
  fromIdx.value = start;
  toIdx.value = end;
  selectedSpecial.value = 'none';
}

// Point K (inefficient - inside area) and Point L (unattainable on base curve, reachable with +20% growth)
const pointK = { id: 'K', machines: 200, bread: 600 };
const pointL = { id: 'L', machines: 360, bread: 1020 };

/** Piecewise-linear interpolation of max bread at given machines for scaled PPF */
function maxBreadAtMachines(m: number, mScale = 1, bScale = 1): number {
  const maxM = 500 * mScale;
  if (m <= 0) return 1400 * bScale;
  if (m >= maxM) return 0;
  const baseM = m / mScale;
  for (let i = 0; i < BASE_VARIANTS.length - 1; i++) {
    const p1 = BASE_VARIANTS[i];
    const p2 = BASE_VARIANTS[i + 1];
    if (baseM >= p1.machines && baseM <= p2.machines) {
      const t = (baseM - p1.machines) / (p2.machines - p1.machines);
      return (p1.bread + t * (p2.bread - p1.bread)) * bScale;
    }
  }
  return 0;
}

const mScale = computed(() => (mode.value === 'shifts' ? shiftMachinesPct.value / 100 : 1));
const bScale = computed(() => (mode.value === 'shifts' ? shiftBreadPct.value / 100 : 1));
const hasShift = computed(
  () => Math.abs(mScale.value - 1) > 0.001 || Math.abs(bScale.value - 1) > 0.001,
);

const isPointLReachable = computed(() => {
  const maxB = maxBreadAtMachines(pointL.machines, mScale.value, bScale.value);
  return maxB >= pointL.bread - 0.5;
});

// Opportunity cost calculation between fromIdx and toIdx
const oppCost = computed(() => {
  const idx1 = Math.min(fromIdx.value, toIdx.value);
  const idx2 = Math.max(fromIdx.value, toIdx.value);
  const v1 = BASE_VARIANTS[idx1];
  const v2 = BASE_VARIANTS[idx2 === idx1 ? Math.min(9, idx1 + 1) : idx2];
  const dMachines = v2.machines - v1.machines;
  const dBreadLost = v1.bread - v2.bread;
  const perMachine = dMachines > 0 ? dBreadLost / dMachines : 0;
  // Compare with constant linear slope 1400 / 500 = 2.8
  return { v1, v2, dMachines, dBreadLost, perMachine };
});

// SVG coordinate system for Bread-Machines (0..640 machines, 0..1800 bread to fit +25% shifts cleanly)
const W = 640;
const H = 395;
const PAD = { l: 68, r: 30, t: 26, b: 52 };
const plotW = W - PAD.l - PAD.r;
const plotH = H - PAD.t - PAD.b;

const xMax = computed(() =>
  mode.value === 'linear-vs-concave' && linearView.value === 'slide46' ? 560 : 630,
);
const yMax = computed(() =>
  mode.value === 'linear-vs-concave' && linearView.value === 'slide46' ? 560 : 1750,
);

const xOf = (m: number) => PAD.l + (m / xMax.value) * plotW;
const yOf = (b: number) => PAD.t + plotH - (b / yMax.value) * plotH;

const xTicks = computed(() =>
  mode.value === 'linear-vs-concave' && linearView.value === 'slide46'
    ? [0, 100, 200, 300, 400, 500]
    : [0, 100, 200, 300, 400, 500, 600],
);
const yTicks = computed(() =>
  mode.value === 'linear-vs-concave' && linearView.value === 'slide46'
    ? [0, 100, 200, 300, 400, 500]
    : [0, 200, 400, 600, 800, 1000, 1200, 1400, 1600],
);

function buildPpfPath(ms: number, bs: number): string {
  return BASE_VARIANTS.map((pt, idx) => {
    const x = xOf(pt.machines * ms).toFixed(1);
    const y = yOf(pt.bread * bs).toFixed(1);
    return `${idx === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
}

function buildPpfArea(ms: number, bs: number): string {
  const curvePts = BASE_VARIANTS.map(
    (pt) => `${xOf(pt.machines * ms).toFixed(1)},${yOf(pt.bread * bs).toFixed(1)}`,
  ).join(' ');
  return `${xOf(0).toFixed(1)},${yOf(0).toFixed(1)} ${curvePts}`;
}

const baseCurvePath = computed(() => buildPpfPath(1, 1));
const activeCurvePath = computed(() => buildPpfPath(mScale.value, bScale.value));
const activeAreaPoints = computed(() => buildPpfArea(mScale.value, bScale.value));

// Label offset helper for A..J so none overlap the curve or axes
function labelOffset(id: string): { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' } {
  if (id === 'A') return { dx: 8, dy: -6, anchor: 'start' };
  if (id === 'J') return { dx: 8, dy: -6, anchor: 'start' };
  return { dx: 7, dy: -7, anchor: 'start' };
}

const STEP_PRESETS = [
  { label: 'A → B (początek)', from: 0, to: 1 },
  { label: 'D → F (środek)', from: 3, to: 5 },
  { label: 'G → H (stromiej)', from: 6, to: 7 },
  { label: 'I → J (koniec)', from: 8, to: 9 },
];

const defaultCaption = computed(() => {
  if (mode.value === 'shifts') {
    return 'Slajdy 44–45: Położenie krzywej transformacji zależy od wielkości dostępnych zasobów oraz efektywności ich wykorzystania (technologii, organizacji pracy, kwalifikacji). Wzrost gospodarczy przesuwa krzywą na zewnątrz, czyniąc wariant L osiągalnym.';
  }
  if (mode.value === 'linear-vs-concave') {
    return 'Slajdy 41 i 46: Krzywa transformacji jest wklęsła względem początku układu, gdy czynniki produkcji NIE są doskonałymi substytutami (rosnący koszt alternatywny). Gdyby czynniki były doskonałymi substytutami, miałaby postać linii prostej (stały koszt alternatywny).';
  }
  return 'Slajdy 37–43: Warianty A–J na krzywej są ekonomicznie efektywne (pełne wykorzystanie zasobów). Punkt K pod krzywą jest nieefektywny (marnotrawstwo / bezrobocie), a punkt L nad krzywą — nieosiągalny przy obecnych zasobach i technologii.';
});
</script>

<template>
  <figure class="graph-figure">
    <div class="graph-header">
      <figcaption class="graph-title">
        {{
          title ||
          'Krzywa transformacji (granica możliwości produkcyjnych — PPF): chleb i maszyny'
        }}
      </figcaption>
      <button v-if="interactive" type="button" class="btn-mini" @click="reset">
        <RotateCcw :size="13" aria-hidden="true" />
        Resetuj
      </button>
    </div>

    <!-- Primary mode tabs -->
    <div v-if="interactive" class="pill-bar" role="group" aria-label="Tryb wykresu krzywej transformacji">
      <button
        type="button"
        class="pill-btn"
        :aria-pressed="mode === 'bread-machines'"
        @click="setMode('bread-machines')"
      >
        Warianty A–J, K, L i koszt alternatywny
      </button>
      <button
        type="button"
        class="pill-btn"
        :aria-pressed="mode === 'shifts'"
        @click="setMode('shifts')"
      >
        Przesunięcia krzywej (zasoby i technologia)
      </button>
      <button
        type="button"
        class="pill-btn"
        :aria-pressed="mode === 'linear-vs-concave'"
        @click="setMode('linear-vs-concave')"
      >
        Wklęsła vs Liniowa (Slajd 46)
      </button>
    </div>

    <!-- Sub-controls for bread-machines mode: filter 3 types of points -->
    <div
      v-if="interactive && mode === 'bread-machines'"
      class="sub-pills"
      role="group"
      aria-label="Wyróżnij rodzaje wariantów produkcyjnych"
    >
      <button
        type="button"
        class="pill-btn chip-sm"
        :aria-pressed="pointFilter === 'all' && selectedSpecial === 'none'"
        @click="pointFilter = 'all'; selectedSpecial = 'none'"
      >
        Wszystkie punkty
      </button>
      <button
        type="button"
        class="pill-btn chip-sm"
        :aria-pressed="pointFilter === 'efficient'"
        @click="pointFilter = 'efficient'; selectedSpecial = 'none'"
      >
        Efektywne (A–J na krzywej)
      </button>
      <button
        type="button"
        class="pill-btn chip-sm"
        :aria-pressed="pointFilter === 'inefficient' || selectedSpecial === 'K'"
        @click="pointFilter = 'inefficient'; selectedSpecial = 'K'"
      >
        Nieefektywny (K pod krzywą)
      </button>
      <button
        type="button"
        class="pill-btn chip-sm"
        :aria-pressed="pointFilter === 'unattainable' || selectedSpecial === 'L'"
        @click="pointFilter = 'unattainable'; selectedSpecial = 'L'"
      >
        Nieosiągalny / nierealny (L nad krzywą)
      </button>
    </div>

    <!-- Sub-controls for linear-vs-concave -->
    <div
      v-if="interactive && mode === 'linear-vs-concave'"
      class="sub-pills"
      role="group"
      aria-label="Wybierz ujęcie porównania kształtu PPF"
    >
      <button
        type="button"
        class="pill-btn chip-sm"
        :aria-pressed="linearView === 'overlay'"
        @click="linearView = 'overlay'"
      >
        Porównanie na jednym wykresie (wklęsła vs liniowa)
      </button>
      <button
        type="button"
        class="pill-btn chip-sm"
        :aria-pressed="linearView === 'slide46'"
        @click="linearView = 'slide46'"
      >
        Zadanie ze Slajdu 46 (500 mld zł, warianty A–F)
      </button>
    </div>

    <div class="graph-svg-wrap">
      <svg
        :viewBox="`0 0 ${W} ${H}`"
        class="econ-svg"
        role="img"
        :aria-label="
          mode === 'linear-vs-concave' && linearView === 'slide46'
            ? 'Liniowa krzywa transformacji ze Slajdu 46: dobra inwestycyjne i konsumpcyjne od 0 do 500 mld zł przy stałym koszcie alternatywnym 1:1'
            : `Krzywa transformacji dla chleba (0–1400 tys.) i maszyn (0–500 tys.). Koszt alternatywny przejścia ${oppCost.v1.id} do ${oppCost.v2.id}: +${oppCost.dMachines} tys. maszyn kosztem ${oppCost.dBreadLost} tys. chleba.`
        "
      >
        <defs>
          <marker
            id="ppf-arrow-gain"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-macro)" />
          </marker>
          <marker
            id="ppf-arrow-loss"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-rose)" />
          </marker>
        </defs>

        <!-- Grid -->
        <line
          v-for="xt in xTicks"
          :key="'px-' + xt"
          :x1="xOf(xt)"
          :y1="PAD.t"
          :x2="xOf(xt)"
          :y2="PAD.t + plotH"
          stroke="var(--border-subtle)"
          stroke-dasharray="3 4"
        />
        <line
          v-for="yt in yTicks"
          :key="'py-' + yt"
          :x1="PAD.l"
          :y1="yOf(yt)"
          :x2="PAD.l + plotW"
          :y2="yOf(yt)"
          stroke="var(--border-subtle)"
          stroke-dasharray="3 4"
        />

        <!-- VIEW A: Standard Bread-Machines / Shifts / Overlay -->
        <template v-if="!(mode === 'linear-vs-concave' && linearView === 'slide46')">
          <!-- Feasible production set shading -->
          <polygon
            :points="activeAreaPoints"
            fill="var(--color-micro)"
            fill-opacity="0.07"
          />

          <!-- Base PPF dashed when shifted -->
          <path
            v-if="hasShift"
            :d="baseCurvePath"
            fill="none"
            stroke="var(--ink-muted)"
            stroke-opacity="0.55"
            stroke-width="2"
            stroke-dasharray="6 4"
          />
          <text
            v-if="hasShift"
            :x="xOf(295)"
            :y="yOf(960) + 18"
            text-anchor="end"
            font-size="11"
            font-weight="600"
            fill="var(--ink-muted)"
          >
            PPF₀ (bazowa)
          </text>

          <!-- Linear constant-cost reference line in 'linear-vs-concave' overlay -->
          <g v-if="mode === 'linear-vs-concave'">
            <line
              :x1="xOf(0)"
              :y1="yOf(1400)"
              :x2="xOf(500)"
              :y2="yOf(0)"
              stroke="var(--color-trap)"
              stroke-width="2.6"
              stroke-dasharray="7 5"
            />
            <text
              :x="xOf(245)"
              :y="yOf(714) + 20"
              text-anchor="end"
              font-size="11.5"
              font-weight="700"
              fill="var(--color-trap)"
            >
              Liniowa PPF (stały koszt: −2,8 tys. chleba / 1 tys. maszyn)
            </text>
          </g>

          <!-- Active Concave PPF curve -->
          <path
            :d="activeCurvePath"
            fill="none"
            stroke="var(--color-micro)"
            stroke-width="3.2"
            stroke-linejoin="round"
            stroke-linecap="round"
          />

          <!-- Opportunity cost step visualization (in bread-machines or overlay mode) -->
          <g v-if="mode !== 'shifts' && pointFilter !== 'inefficient' && pointFilter !== 'unattainable'">
            <!-- Dashed projections to axes -->
            <line
              :x1="PAD.l"
              :y1="yOf(oppCost.v1.bread)"
              :x2="xOf(oppCost.v1.machines)"
              :y2="yOf(oppCost.v1.bread)"
              stroke="var(--ink-muted)"
              stroke-opacity="0.45"
              stroke-dasharray="3 3"
            />
            <line
              :x1="PAD.l"
              :y1="yOf(oppCost.v2.bread)"
              :x2="xOf(oppCost.v2.machines)"
              :y2="yOf(oppCost.v2.bread)"
              stroke="var(--ink-muted)"
              stroke-opacity="0.45"
              stroke-dasharray="3 3"
            />

            <!-- Horizontal arrow: +ΔMaszyny (at v1.bread level or step corner) -->
            <line
              :x1="xOf(oppCost.v1.machines)"
              :y1="yOf(oppCost.v2.bread)"
              :x2="xOf(oppCost.v2.machines) - 4"
              :y2="yOf(oppCost.v2.bread)"
              stroke="var(--color-macro)"
              stroke-width="2.5"
              marker-end="url(#ppf-arrow-gain)"
            />
            <!-- Vertical arrow: -ΔChleb (utracona produkcja = koszt alternatywny) -->
            <line
              :x1="xOf(oppCost.v1.machines)"
              :y1="yOf(oppCost.v1.bread)"
              :x2="xOf(oppCost.v1.machines)"
              :y2="yOf(oppCost.v2.bread) - 4"
              stroke="var(--color-rose)"
              stroke-width="2.5"
              marker-end="url(#ppf-arrow-loss)"
            />

            <text
              :x="(xOf(oppCost.v1.machines) + xOf(oppCost.v2.machines)) / 2"
              :y="yOf(oppCost.v2.bread) + 15"
              text-anchor="middle"
              font-size="11"
              font-weight="700"
              fill="var(--color-macro)"
            >
              +{{ oppCost.dMachines }} tys. M
            </text>
            <text
              :x="Math.max(PAD.l + 8, xOf(oppCost.v1.machines) - 6)"
              :y="(yOf(oppCost.v1.bread) + yOf(oppCost.v2.bread)) / 2 + 4"
              :text-anchor="oppCost.v1.machines < 80 ? 'start' : 'end'"
              font-size="11"
              font-weight="700"
              fill="var(--color-rose)"
            >
              −{{ oppCost.dBreadLost }} tys. Ch
            </text>
          </g>

          <!-- Efficient points A–J along active PPF -->
          <g
            v-for="(pt, idx) in BASE_VARIANTS"
            :key="pt.id"
            :opacity="
              pointFilter === 'inefficient' || pointFilter === 'unattainable' ? 0.35 : 1
            "
            class="svg-point-group"
            @click="
              interactive && mode === 'bread-machines'
                ? (idx < 9 ? selectStepPair(idx, idx + 1) : selectStepPair(8, 9))
                : undefined
            "
          >
            <circle
              :cx="xOf(pt.machines * mScale)"
              :cy="yOf(pt.bread * bScale)"
              :r="
                mode !== 'shifts' &&
                (pt.id === oppCost.v1.id || pt.id === oppCost.v2.id)
                  ? 6.5
                  : 4.8
              "
              :fill="
                mode !== 'shifts' &&
                (pt.id === oppCost.v1.id || pt.id === oppCost.v2.id)
                  ? 'var(--color-macro)'
                  : 'var(--color-micro)'
              "
              stroke="var(--bg-surface)"
              stroke-width="1.8"
            />
            <text
              :x="xOf(pt.machines * mScale) + labelOffset(pt.id).dx"
              :y="yOf(pt.bread * bScale) + labelOffset(pt.id).dy"
              :text-anchor="labelOffset(pt.id).anchor"
              font-size="11.5"
              font-weight="700"
              fill="var(--ink-primary)"
            >
              {{ pt.id }}
            </text>
          </g>

          <!-- Inefficient Point K (inside area) -->
          <g
            :opacity="pointFilter === 'efficient' || pointFilter === 'unattainable' ? 0.35 : 1"
            class="svg-point-group"
            @click="interactive ? (selectedSpecial = 'K', pointFilter = 'inefficient') : undefined"
          >
            <circle
              :cx="xOf(pointK.machines)"
              :cy="yOf(pointK.bread)"
              :r="pointFilter === 'inefficient' || selectedSpecial === 'K' ? 7 : 5.8"
              fill="var(--color-trap)"
              stroke="var(--bg-surface)"
              stroke-width="2"
            />
            <text
              :x="xOf(pointK.machines) + 9"
              :y="yOf(pointK.bread) + 4"
              font-size="12"
              font-weight="700"
              fill="var(--color-trap)"
            >
              K (nieefektywny: 200; 600)
            </text>
          </g>

          <!-- Unattainable Point L (outside base PPF, becomes reachable on large shift!) -->
          <g
            :opacity="pointFilter === 'efficient' || pointFilter === 'inefficient' ? 0.35 : 1"
            class="svg-point-group"
            @click="interactive ? (selectedSpecial = 'L', pointFilter = 'unattainable') : undefined"
          >
            <circle
              :cx="xOf(pointL.machines)"
              :cy="yOf(pointL.bread)"
              :r="pointFilter === 'unattainable' || selectedSpecial === 'L' ? 7 : 5.8"
              :fill="isPointLReachable ? 'var(--color-macro)' : 'var(--color-rose)'"
              stroke="var(--bg-surface)"
              stroke-width="2"
            />
            <text
              :x="xOf(pointL.machines) + 9"
              :y="yOf(pointL.bread) - 6"
              font-size="12"
              font-weight="700"
              :fill="isPointLReachable ? 'var(--color-macro)' : 'var(--color-rose)'"
            >
              {{
                isPointLReachable
                  ? 'L (osiągalny po wzroście!)'
                  : 'L (nieosiągalny: 360; 1020)'
              }}
            </text>
          </g>
        </template>

        <!-- VIEW B: Exact Slide 46 Linear PPF (500 mld zł, A–F) -->
        <template v-else>
          <polygon
            :points="`${xOf(0)},${yOf(0)} ${xOf(0)},${yOf(500)} ${xOf(500)},${yOf(0)}`"
            fill="var(--color-macro)"
            fill-opacity="0.08"
          />
          <line
            :x1="xOf(0)"
            :y1="yOf(500)"
            :x2="xOf(500)"
            :y2="yOf(0)"
            stroke="var(--color-macro)"
            stroke-width="3.2"
          />
          <g v-for="pt in LINEAR_SLIDE46_VARIANTS" :key="'s46-' + pt.id">
            <circle
              :cx="xOf(pt.inv)"
              :cy="yOf(pt.cons)"
              r="5.5"
              fill="var(--color-macro)"
              stroke="var(--bg-surface)"
              stroke-width="1.8"
            />
            <text
              :x="xOf(pt.inv) + 8"
              :y="yOf(pt.cons) - 7"
              font-size="11.5"
              font-weight="700"
              fill="var(--ink-primary)"
            >
              {{ pt.id }} ({{ pt.inv }}; {{ pt.cons }})
            </text>
          </g>
          <!-- Two inefficient points (Slide 46 task) -->
          <circle :cx="xOf(100)" :cy="yOf(200)" r="5.5" fill="var(--color-trap)" stroke="var(--bg-surface)" stroke-width="1.8" />
          <text :x="xOf(100) + 8" :y="yOf(200) + 4" font-size="11" font-weight="700" fill="var(--color-trap)">
            K₁ (100; 200 — nieefektywny)
          </text>
          <circle :cx="xOf(200)" :cy="yOf(100)" r="5.5" fill="var(--color-trap)" stroke="var(--bg-surface)" stroke-width="1.8" />
          <text :x="xOf(200) + 8" :y="yOf(100) + 4" font-size="11" font-weight="700" fill="var(--color-trap)">
            K₂ (200; 100 — nieefektywny)
          </text>
          <!-- Two unattainable points (Slide 46 task) -->
          <circle :cx="xOf(350)" :cy="yOf(300)" r="5.5" fill="var(--color-rose)" stroke="var(--bg-surface)" stroke-width="1.8" />
          <text :x="xOf(350) + 8" :y="yOf(300) - 6" font-size="11" font-weight="700" fill="var(--color-rose)">
            L₁ (350; 300 — nierealny)
          </text>
          <circle :cx="xOf(420)" :cy="yOf(200)" r="5.5" fill="var(--color-rose)" stroke="var(--bg-surface)" stroke-width="1.8" />
          <text :x="xOf(420) + 8" :y="yOf(200) - 6" font-size="11" font-weight="700" fill="var(--color-rose)">
            L₂ (420; 200 — nierealny)
          </text>
        </template>

        <!-- Axes & labels -->
        <line :x1="PAD.l" :y1="PAD.t" :x2="PAD.l" :y2="PAD.t + plotH" stroke="var(--ink-secondary)" stroke-width="2" />
        <line :x1="PAD.l" :y1="PAD.t + plotH" :x2="PAD.l + plotW" :y2="PAD.t + plotH" stroke="var(--ink-secondary)" stroke-width="2" />

        <text
          v-for="xt in xTicks"
          :key="'tx-' + xt"
          :x="xOf(xt)"
          :y="PAD.t + plotH + 18"
          text-anchor="middle"
          font-size="11"
          fill="var(--ink-muted)"
        >
          {{ xt }}
        </text>
        <text
          v-for="yt in yTicks"
          :key="'ty-' + yt"
          :x="PAD.l - 10"
          :y="yOf(yt) + 4"
          text-anchor="end"
          font-size="11"
          fill="var(--ink-muted)"
        >
          {{ yt }}
        </text>
        <text
          :x="PAD.l + plotW / 2"
          :y="H - 10"
          text-anchor="middle"
          font-size="12.5"
          font-weight="600"
          fill="var(--ink-primary)"
        >
          {{
            mode === 'linear-vs-concave' && linearView === 'slide46'
              ? 'Dobra inwestycyjne (w mld zł)'
              : 'Produkcja maszyn — dobro inwestycyjne (w tys. szt.)'
          }}
        </text>
        <text
          :x="18"
          :y="PAD.t + plotH / 2"
          text-anchor="middle"
          font-size="12.5"
          font-weight="600"
          fill="var(--ink-primary)"
          :transform="`rotate(-90 18 ${PAD.t + plotH / 2})`"
        >
          {{
            mode === 'linear-vs-concave' && linearView === 'slide46'
              ? 'Dobra konsumpcyjne (w mld zł)'
              : 'Produkcja chleba — dobro konsumpcyjne (w tys. szt.)'
          }}
        </text>
      </svg>
    </div>

    <!-- Readout bar -->
    <div class="graph-readout">
      <template v-if="mode === 'shifts'">
        <span class="readout-item">
          Maks. maszyn: <strong>{{ Math.round(500 * mScale) }} tys.</strong> ({{ shiftMachinesPct }}%)
        </span>
        <span class="readout-item">
          Maks. chleba: <strong>{{ Math.round(1400 * bScale) }} tys.</strong> ({{ shiftBreadPct }}%)
        </span>
        <span class="readout-item">
          Status punktu L (360; 1020):
          <span class="badge" :class="isPointLReachable ? 'badge-macro' : 'badge-rose'">
            {{ isPointLReachable ? 'Osiągalny przy nowych możliwościach!' : 'Nadal nieosiągalny (nad krzywą)' }}
          </span>
        </span>
      </template>

      <template v-else-if="mode === 'linear-vs-concave' && linearView === 'slide46'">
        <span class="readout-item">Równanie prostej: <strong>K + I = 500 mld zł</strong></span>
        <span class="readout-item">Koszt alternatywny: <strong>stały (1 mld zł konsumpcyjnych za 1 mld zł inwestycyjnych)</strong></span>
        <span class="readout-item">Przyczyna kształtu: <strong>doskonała substytucyjność czynników produkcji</strong></span>
      </template>

      <template v-else-if="selectedSpecial === 'K' || pointFilter === 'inefficient'">
        <span class="readout-item">
          Wariant <strong>K (200 tys. maszyn, 600 tys. chleba)</strong>:
          <span class="badge badge-trap">Ekonomicznie nieefektywny</span>
        </span>
        <span class="readout-item">
          Niewykorzystany potencjał: przy 200 tys. maszyn można wytworzyć aż <strong>1200 tys. chleba (D)</strong> (+600 tys. bez utraty maszyn!)
        </span>
      </template>

      <template v-else-if="selectedSpecial === 'L' || pointFilter === 'unattainable'">
        <span class="readout-item">
          Wariant <strong>L (360 tys. maszyn, 1020 tys. chleba)</strong>:
          <span class="badge badge-rose">Nierealny / nieosiągalny obecnie</span>
        </span>
        <span class="readout-item">
          Jak go osiągnąć? Przełącz na zakładkę <strong>„Przesunięcia krzywej”</strong> — wymaga wzrostu zasobów lub postępu technicznego.
        </span>
      </template>

      <template v-else>
        <span class="readout-item">
          Przejście: <strong>{{ oppCost.v1.id }} ({{ oppCost.v1.machines }}; {{ oppCost.v1.bread }}) → {{ oppCost.v2.id }} ({{ oppCost.v2.machines }}; {{ oppCost.v2.bread }})</strong>
        </span>
        <span class="readout-item">
          Przyrost maszyn: <strong class="val-macro">+{{ oppCost.dMachines }} tys.</strong>
        </span>
        <span class="readout-item">
          Koszt alternatywny (utracony chleb): <strong class="val-rose">−{{ oppCost.dBreadLost }} tys.</strong>
          (<strong>{{ oppCost.perMachine.toFixed(2) }} tys. chleba / 1 tys. maszyn</strong>)
        </span>
      </template>
    </div>

    <!-- Interactive controls -->
    <div v-if="interactive && mode === 'bread-machines'" class="graph-controls">
      <div class="control-field">
        <span class="control-label-row">
          <span>Porównaj rosnący koszt alternatywny wzdłuż wklęsłej krzywej (kliknij punkt lub odcinek):</span>
        </span>
        <div class="pill-group">
          <button
            v-for="sp in STEP_PRESETS"
            :key="sp.label"
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="fromIdx === sp.from && toIdx === sp.to && selectedSpecial === 'none'"
            @click="selectStepPair(sp.from, sp.to)"
          >
            {{ sp.label }}
          </button>
        </div>
      </div>

      <label class="control-field">
        <span class="control-label-row">
          <span>Wariant początkowy na krzywej</span>
          <span class="control-value">{{ BASE_VARIANTS[fromIdx].id }} ({{ BASE_VARIANTS[fromIdx].machines }}; {{ BASE_VARIANTS[fromIdx].bread }})</span>
        </span>
        <input
          v-model.number="fromIdx"
          type="range"
          min="0"
          max="8"
          step="1"
          @input="if (toIdx <= fromIdx) toIdx = fromIdx + 1; selectedSpecial = 'none'; pointFilter = 'all'"
        />
      </label>
    </div>

    <div v-else-if="interactive && mode === 'shifts'" class="graph-controls">
      <div class="control-field full-span">
        <span class="control-label-row">
          <span>Szybkie scenariusze przesunięcia krzywej transformacji (Slajdy 44–45):</span>
        </span>
        <div class="pill-group">
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="shiftMachinesPct === 120 && shiftBreadPct === 120"
            @click="applyShiftScenario(120, 120)"
          >
            Wzrost symetryczny +20% (L staje się osiągalny!)
          </button>
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="shiftMachinesPct === 125 && shiftBreadPct === 100"
            @click="applyShiftScenario(125, 100)"
          >
            Asymetryczny: postęp tylko w maszynach (+25% X)
          </button>
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="shiftMachinesPct === 100 && shiftBreadPct === 120"
            @click="applyShiftScenario(100, 120)"
          >
            Asymetryczny: postęp w wypieku chleba (+20% Y)
          </button>
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="shiftMachinesPct === 85 && shiftBreadPct === 85"
            @click="applyShiftScenario(85, 85)"
          >
            Kurczenie się zasobów (−15%)
          </button>
        </div>
      </div>

      <label class="control-field">
        <span class="control-label-row">
          <span>Potencjał w produkcji maszyn (oś X)</span>
          <span class="control-value">{{ shiftMachinesPct }}%</span>
        </span>
        <input v-model.number="shiftMachinesPct" type="range" min="80" max="125" step="5" />
      </label>

      <label class="control-field">
        <span class="control-label-row">
          <span>Potencjał w produkcji chleba (oś Y)</span>
          <span class="control-value">{{ shiftBreadPct }}%</span>
        </span>
        <input v-model.number="shiftBreadPct" type="range" min="80" max="125" step="5" />
      </label>
    </div>

    <p class="graph-caption">{{ caption || defaultCaption }}</p>
  </figure>
</template>

<style scoped>
.btn-mini {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.65rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--ink-secondary);
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
}

.btn-mini:hover {
  color: var(--ink-primary);
  border-color: var(--border-strong);
}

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
  margin-block-end: 0.8rem;
}

.chip-sm {
  padding: 0.3rem 0.7rem;
  min-block-size: 2rem;
  font-size: 0.8rem;
}

.svg-point-group {
  cursor: pointer;
}

.val-macro {
  color: var(--color-macro);
}

.val-rose {
  color: var(--color-rose);
}

.full-span {
  grid-column: 1 / -1;
}
</style>
