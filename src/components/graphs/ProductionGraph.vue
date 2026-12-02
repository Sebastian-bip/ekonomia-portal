<script setup lang="ts">
import { computed, ref } from 'vue';

interface ProdRow {
  np: number;
  pc: number;
  pp: number | null;
  pk: number | null;
}

/**
 * Exact short-run production table from Slide 30 (wykład nt przedsiębiorstwa.pptx):
 * Stałe czynniki: ziemia (Nz = const), kapitał (Nk = const)
 * Czynnik zmienny: praca — liczba pracowników Np = 0..8
 */
const PROD_DATA: ProdRow[] = [
  { np: 0, pc: 0, pp: null, pk: null },
  { np: 1, pc: 5, pp: 5, pk: 5 },
  { np: 2, pc: 12, pp: 6, pk: 7 },
  { np: 3, pc: 21, pp: 7, pk: 9 },
  { np: 4, pc: 32, pp: 8, pk: 11 }, // Punkt A (przegięcie Pc) i punkt a (max Pk = 11) — PRÓG!
  { np: 5, pc: 40, pp: 8, pk: 8 }, // Punkt b (max Pp = 8, przecięcie Pk = Pp)
  { np: 6, pc: 42, pp: 7, pk: 2 },
  { np: 7, pc: 42, pp: 6, pk: 0 }, // Punkt C (max Pc = 42) i punkt c (Pk = 0)
  { np: 8, pc: 40, pp: 5, pk: -2 }, // Strefa nieracjonalna: Pk < 0, spadek Pc
];

withDefaults(
  defineProps<{
    preset?: string;
    title?: string;
    caption?: string;
    interactive?: boolean;
  }>(),
  {
    preset: 'short-run',
    interactive: true,
  },
);

const selectedNp = ref(4);

const activeRow = computed(() => PROD_DATA[selectedNp.value] ?? PROD_DATA[4]);
const prevRow = computed(() => PROD_DATA[Math.max(0, selectedNp.value - 1)] ?? PROD_DATA[0]);

const stageInfo = computed(() => {
  const n = selectedNp.value;
  if (n < 4) {
    return {
      badgeClass: 'badge-macro',
      badge: 'Rosnące przychody krańcowe (Np = 1..3)',
      desc: 'Każdy kolejny pracownik zwiększa produkcję całkowitą o coraz większy przyrost (Pk rośnie: 5 → 7 → 9). Specjalizacja i podział pracy przy stałym kapitale Nk.',
    };
  }
  if (n === 4) {
    return {
      badgeClass: 'badge-trap',
      badge: 'Punkt A i a (Np = 4) • Próg prawa malejących przychodów!',
      desc: 'Produkt krańcowy osiąga maksimum (Pk = MP = 11), a krzywa Pc ma punkt przegięcia (A). Od zatrudnienia 5. pracownika zaczyna działać prawo malejących przychodów!',
    };
  }
  if (n === 5) {
    return {
      badgeClass: 'badge-micro',
      badge: 'Punkt b (Np = 5) • Maksimum produktu przeciętnego (Pp = Pk = 8)',
      desc: 'Krzywa produktu krańcowego Pk (MP) przecina krzywą produktu przeciętnego Pp (AP) dokładnie w jej maksimum (8 jedn. na pracownika). Pc rośnie wolniej (z 32 do 40).',
    };
  }
  if (n === 6) {
    return {
      badgeClass: 'badge-trap',
      badge: 'Malejące przychody dodatnie (Np = 6)',
      desc: 'Prawo malejących przychodów działa coraz silniej: 6. pracownik zwiększa produkcję całkowitą już tylko o Pk = 2 jedn. (z 40 do 42), a wydajność przeciętna spada do Pp = 7.',
    };
  }
  if (n === 7) {
    return {
      badgeClass: 'badge-trap',
      badge: 'Punkt C i c (Np = 7) • Maksimum produkcji całkowitej (Pc = 42, Pk = 0)',
      desc: 'Produkt całkowity osiąga maksimum (Pc = 42), a produkt krańcowy spada do zera (punkt c: Pk = MP = 0). Zatrudnienie kolejnej osoby obniży łączną produkcję!',
    };
  }
  return {
    badgeClass: 'badge-rose',
    badge: 'Strefa nieracjonalna (Np = 8 • Pk = −2 < 0)',
    desc: 'Zbyt wielu pracowników przy stałym zasobie maszyn (Nk = const) i ziemi (Nz = const) powoduje tłok organizacyjny: Pk = −2, a produkcja całkowita spada z 42 do 40!',
  };
});

// Unified 2-panel SVG geometry (pixel-aligned shared X axis Np = 0..8.4)
const W = 640;
const H = 535;
const PAD_L = 62;
const PAD_R = 30;
const plotW = W - PAD_L - PAD_R;

// Top panel: Pc (Q / TP), Y in [0..52]
const TOP_T = 26;
const TOP_H = 205;
const TOP_B = TOP_T + TOP_H; // 231
const topMax = 52;

// Bottom panel: Pp (AP) & Pk (MP), Y in [-3.5..13.5]
const BOT_T = 286;
const BOT_H = 196;
const BOT_B = BOT_T + BOT_H; // 482
const botMin = -3.5;
const botMax = 13.5;

const npMax = 8.4;
const xOf = (np: number) => PAD_L + (np / npMax) * plotW;
const yTop = (pc: number) => TOP_B - (pc / topMax) * TOP_H;
const yBot = (val: number) => BOT_B - ((val - botMin) / (botMax - botMin)) * BOT_H;

const pcPath = PROD_DATA.map(
  (r, idx) => `${idx === 0 ? 'M' : 'L'} ${xOf(r.np).toFixed(1)} ${yTop(r.pc).toFixed(1)}`,
).join(' ');

const ppPath = PROD_DATA.filter((r) => r.pp !== null)
  .map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${xOf(r.np).toFixed(1)} ${yBot(r.pp!).toFixed(1)}`)
  .join(' ');

const pkPath = PROD_DATA.filter((r) => r.pk !== null)
  .map((r, idx) => `${idx === 0 ? 'M' : 'L'} ${xOf(r.np).toFixed(1)} ${yBot(r.pk!).toFixed(1)}`)
  .join(' ');

const npTicks = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const topTicks = [0, 10, 20, 30, 40, 50];
const botTicks = [-2, 0, 2, 4, 6, 8, 10, 12];
</script>

<template>
  <figure class="graph-figure">
    <div class="graph-header">
      <figcaption class="graph-title">
        {{
          title ||
          'Krótkookresowa funkcja produkcji (Pc, Pp, Pk) i prawo malejących przychodów'
        }}
      </figcaption>
      <span class="badge badge-micro">Slajdy 26–33 • Tabela wykładowa</span>
    </div>

    <!-- Factor division strip (Slides 26–27) -->
    <div class="factors-strip" role="note" aria-label="Podział czynników produkcji w krótkim okresie">
      <span class="factor-pill is-fixed">
        <strong>Czynniki stałe:</strong> Ziemia (<span class="mono">Nz = const</span>), Kapitał (<span class="mono">Nk = const</span>)
      </span>
      <span class="factor-pill is-var">
        <strong>Czynnik zmienny:</strong> Praca (<span class="mono">Np / L = 0..8</span> pracowników)
      </span>
      <span class="factor-pill is-law">
        Prawo malejących przychodów działa <strong>tylko w krótkim okresie</strong> (od <span class="mono">Np = 4</span>)!
      </span>
    </div>

    <div class="graph-svg-wrap">
      <svg
        :viewBox="`0 0 ${W} ${H}`"
        class="econ-svg"
        role="img"
        :aria-label="`Dwuwarstwowy wykres krótkookresowej funkcji produkcji ze Slajdu 30. Dla Np = ${selectedNp}: produkt całkowity Pc = ${activeRow.pc}, produkt przeciętny Pp = ${activeRow.pp ?? '-'}, produkt krańcowy Pk = ${activeRow.pk ?? '-'}. Próg prawa malejących przychodów w Np = 4 (punkty A i a, max Pk = 11).`"
      >
        <!-- ================= SHADED ECONOMIC ZONES ACROSS BOTH PANELS ================= -->
        <!-- Zone of Diminishing Marginal Returns: Np from 4 to 7 -->
        <rect
          :x="xOf(4)"
          :y="TOP_T"
          :width="xOf(7) - xOf(4)"
          :height="TOP_H"
          fill="var(--color-trap)"
          fill-opacity="0.09"
        />
        <rect
          :x="xOf(4)"
          :y="BOT_T"
          :width="xOf(7) - xOf(4)"
          :height="BOT_H"
          fill="var(--color-trap)"
          fill-opacity="0.09"
        />

        <!-- Irrational zone (MP < 0): Np from 7 to 8.4 -->
        <rect
          :x="xOf(7)"
          :y="TOP_T"
          :width="xOf(8.4) - xOf(7)"
          :height="TOP_H"
          fill="var(--color-rose)"
          fill-opacity="0.11"
        />
        <rect
          :x="xOf(7)"
          :y="BOT_T"
          :width="xOf(8.4) - xOf(7)"
          :height="BOT_H"
          fill="var(--color-rose)"
          fill-opacity="0.11"
        />

        <!-- Zone headers in top panel -->
        <text
          :x="(xOf(4) + xOf(7)) / 2"
          :y="TOP_T + 14"
          text-anchor="middle"
          font-size="10.5"
          font-weight="700"
          fill="var(--color-trap)"
        >
          Prawo malejących przychodów (Pk maleje)
        </text>
        <text
          :x="(xOf(7) + xOf(8.4)) / 2"
          :y="TOP_T + 14"
          text-anchor="middle"
          font-size="10"
          font-weight="700"
          fill="var(--color-rose)"
        >
          Pk &lt; 0
        </text>

        <!-- ================= VERTICAL SYNCHRONIZATION PROJECTION LINES ================= -->
        <!-- Np = 4: A <-> a (inflection of Pc <-> max MP) -->
        <line
          :x1="xOf(4)"
          :y1="TOP_T"
          :x2="xOf(4)"
          :y2="BOT_B"
          stroke="var(--color-trap)"
          stroke-width="1.6"
          stroke-dasharray="5 4"
        />
        <!-- Np = 5: max AP = MP (b) -->
        <line
          :x1="xOf(5)"
          :y1="yTop(40)"
          :x2="xOf(5)"
          :y2="BOT_B"
          stroke="var(--color-tip)"
          stroke-width="1.3"
          stroke-dasharray="4 4"
        />
        <!-- Np = 7: C <-> c (max Pc <-> MP = 0) -->
        <line
          :x1="xOf(7)"
          :y1="TOP_T"
          :x2="xOf(7)"
          :y2="BOT_B"
          stroke="var(--color-rose)"
          stroke-width="1.6"
          stroke-dasharray="5 4"
        />

        <!-- Active selected worker cursor across both panels -->
        <line
          :x1="xOf(selectedNp)"
          :y1="TOP_T"
          :x2="xOf(selectedNp)"
          :y2="BOT_B"
          stroke="var(--ink-primary)"
          stroke-opacity="0.55"
          stroke-width="1.8"
        />

        <!-- ================= TOP PANEL: Pc (Q / TP) ================= -->
        <line
          v-for="np in npTicks"
          :key="'tgx-' + np"
          :x1="xOf(np)"
          :y1="TOP_T"
          :x2="xOf(np)"
          :y2="TOP_B"
          stroke="var(--border-subtle)"
          stroke-dasharray="3 4"
        />
        <line
          v-for="yt in topTicks"
          :key="'tgy-' + yt"
          :x1="PAD_L"
          :y1="yTop(yt)"
          :x2="PAD_L + plotW"
          :y2="yTop(yt)"
          stroke="var(--border-subtle)"
          stroke-dasharray="3 4"
        />

        <!-- Top Axes -->
        <line :x1="PAD_L" :y1="TOP_T" :x2="PAD_L" :y2="TOP_B" stroke="var(--ink-secondary)" stroke-width="2" />
        <line :x1="PAD_L" :y1="TOP_B" :x2="PAD_L + plotW" :y2="TOP_B" stroke="var(--ink-secondary)" stroke-width="2" />

        <text
          v-for="yt in topTicks"
          :key="'tty-' + yt"
          :x="PAD_L - 10"
          :y="yTop(yt) + 4"
          text-anchor="end"
          font-size="10.5"
          fill="var(--ink-muted)"
        >
          {{ yt }}
        </text>
        <text
          v-for="np in npTicks"
          :key="'ttx-' + np"
          :x="xOf(np)"
          :y="TOP_B + 16"
          text-anchor="middle"
          font-size="10.5"
          fill="var(--ink-muted)"
        >
          {{ np }}
        </text>
        <text
          :x="17"
          :y="TOP_T + TOP_H / 2"
          text-anchor="middle"
          font-size="12"
          font-weight="600"
          fill="var(--ink-primary)"
          :transform="`rotate(-90 17 ${TOP_T + TOP_H / 2})`"
        >
          Produkt całkowity Pc (Q)
        </text>

        <!-- Pc Curve & dots -->
        <path :d="pcPath" fill="none" stroke="var(--color-micro)" stroke-width="3.2" stroke-linejoin="round" />
        <circle
          v-for="r in PROD_DATA"
          :key="'pcd-' + r.np"
          :cx="xOf(r.np)"
          :cy="yTop(r.pc)"
          :r="r.np === selectedNp ? 6.5 : r.np === 4 || r.np === 7 ? 5.5 : 4"
          :fill="
            r.np === 4
              ? 'var(--color-trap)'
              : r.np === 7
                ? 'var(--color-rose)'
                : 'var(--color-micro)'
          "
          stroke="var(--bg-surface)"
          stroke-width="1.8"
          class="svg-dot"
          @click="r.np >= 1 ? (selectedNp = r.np) : undefined"
        />

        <!-- Key labels on Top Panel: A (4, 32), C (7, 42), Pc label -->
        <text
          :x="xOf(4) - 9"
          :y="yTop(32) - 6"
          text-anchor="end"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-trap)"
        >
          A (przegięcie: Pc = 32)
        </text>
        <text
          :x="xOf(6.65)"
          :y="yTop(42) - 10"
          text-anchor="middle"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-rose)"
        >
          C (max Pc = 42)
        </text>
        <text
          :x="xOf(2.1)"
          :y="yTop(15)"
          text-anchor="end"
          font-size="12"
          font-weight="700"
          fill="var(--color-micro)"
        >
          Pc (Q / TP)
        </text>

        <!-- ================= BOTTOM PANEL: Pp (AP) & Pk (MP) ================= -->
        <line
          v-for="np in npTicks"
          :key="'bgx-' + np"
          :x1="xOf(np)"
          :y1="BOT_T"
          :x2="xOf(np)"
          :y2="BOT_B"
          stroke="var(--border-subtle)"
          stroke-dasharray="3 4"
        />
        <line
          v-for="bt in botTicks"
          :key="'bgy-' + bt"
          :x1="PAD_L"
          :y1="yBot(bt)"
          :x2="PAD_L + plotW"
          :y2="yBot(bt)"
          :stroke="bt === 0 ? 'var(--ink-secondary)' : 'var(--border-subtle)'"
          :stroke-width="bt === 0 ? 1.8 : 1"
          :stroke-dasharray="bt === 0 ? 'none' : '3 4'"
        />

        <!-- Bottom Axes -->
        <line :x1="PAD_L" :y1="BOT_T" :x2="PAD_L" :y2="BOT_B" stroke="var(--ink-secondary)" stroke-width="2" />
        <line :x1="PAD_L" :y1="BOT_B" :x2="PAD_L + plotW" :y2="BOT_B" stroke="var(--ink-secondary)" stroke-width="1.5" />

        <text
          v-for="bt in botTicks"
          :key="'bty-' + bt"
          :x="PAD_L - 10"
          :y="yBot(bt) + 4"
          text-anchor="end"
          font-size="10.5"
          fill="var(--ink-muted)"
        >
          {{ bt }}
        </text>
        <text
          v-for="np in npTicks"
          :key="'btx-' + np"
          :x="xOf(np)"
          :y="BOT_B + 18"
          text-anchor="middle"
          font-size="11"
          :font-weight="np === selectedNp ? '700' : '400'"
          :fill="np === selectedNp ? 'var(--ink-primary)' : 'var(--ink-muted)'"
        >
          {{ np }}
        </text>
        <text
          :x="PAD_L + plotW / 2"
          :y="H - 10"
          text-anchor="middle"
          font-size="12.5"
          font-weight="600"
          fill="var(--ink-primary)"
        >
          Liczba pracowników — nakład czynnika zmiennego pracy Np (L)
        </text>
        <text
          :x="17"
          :y="BOT_T + BOT_H / 2"
          text-anchor="middle"
          font-size="12"
          font-weight="600"
          fill="var(--ink-primary)"
          :transform="`rotate(-90 17 ${BOT_T + BOT_H / 2})`"
        >
          Pp (AP) oraz Pk (MP)
        </text>

        <!-- Pp (AP) Curve & dots -->
        <path :d="ppPath" fill="none" stroke="var(--color-macro)" stroke-width="2.8" stroke-linejoin="round" />
        <circle
          v-for="r in PROD_DATA.slice(1)"
          :key="'ppd-' + r.np"
          :cx="xOf(r.np)"
          :cy="yBot(r.pp!)"
          :r="r.np === selectedNp ? 6 : r.np === 5 ? 5.5 : 3.8"
          fill="var(--color-macro)"
          stroke="var(--bg-surface)"
          stroke-width="1.6"
          class="svg-dot"
          @click="selectedNp = r.np"
        />

        <!-- Pk (MP) Curve & dots -->
        <path :d="pkPath" fill="none" stroke="var(--color-trap)" stroke-width="3" stroke-linejoin="round" />
        <circle
          v-for="r in PROD_DATA.slice(1)"
          :key="'pkd-' + r.np"
          :cx="xOf(r.np)"
          :cy="yBot(r.pk!)"
          :r="r.np === selectedNp ? 6.2 : r.np === 4 || r.np === 5 || r.np === 7 ? 5.5 : 4"
          :fill="r.np >= 7 ? 'var(--color-rose)' : 'var(--color-trap)'"
          stroke="var(--bg-surface)"
          stroke-width="1.6"
          class="svg-dot"
          @click="selectedNp = r.np"
        />

        <!-- Key labels on Bottom Panel: a (4, 11), b (5, 8), c (7, 0) -->
        <text
          :x="xOf(4) - 8"
          :y="yBot(11) - 7"
          text-anchor="end"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-trap)"
        >
          a (max Pk = 11 — próg!)
        </text>
        <text
          :x="xOf(5) + 9"
          :y="yBot(8) - 6"
          text-anchor="start"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-macro)"
        >
          b (max Pp = Pk = 8)
        </text>
        <text
          :x="xOf(8)"
          :y="yBot(5) - 9"
          text-anchor="middle"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-macro)"
        >
          Pp (AP)
        </text>
        <text
          :x="xOf(7) - 7"
          :y="yBot(0) - 8"
          text-anchor="end"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-rose)"
        >
          c (Pk = 0)
        </text>
        <text
          :x="xOf(8) - 6"
          :y="yBot(-2) + 15"
          text-anchor="end"
          font-size="11.5"
          font-weight="700"
          fill="var(--color-rose)"
        >
          Pk (MP = −2)
        </text>
      </svg>
    </div>

    <!-- Stage explanation & live calculation from Slide 30 -->
    <div class="stage-box">
      <div class="stage-head">
        <span class="badge" :class="stageInfo.badgeClass">{{ stageInfo.badge }}</span>
      </div>
      <p>{{ stageInfo.desc }}</p>
    </div>

    <div class="graph-readout">
      <span class="readout-item">
        Zatrudnienie: <strong>Np (L) = {{ activeRow.np }}</strong>
      </span>
      <span class="readout-item">
        Produkt całkowity: <strong>Pc (Q) = {{ activeRow.pc }}</strong>
      </span>
      <span class="readout-item">
        Produkt przeciętny:
        <strong>Pp (AP) = {{ activeRow.pc }}/{{ activeRow.np }} = {{ activeRow.pp }}</strong>
      </span>
      <span class="readout-item">
        Produkt krańcowy:
        <strong :class="activeRow.pk! < 0 ? 'val-rose' : activeRow.np === 4 ? 'val-trap' : ''">
          Pk (MP) = ({{ activeRow.pc }}−{{ prevRow.pc }})/1 = {{ activeRow.pk! > 0 ? `+${activeRow.pk}` : activeRow.pk }}
        </strong>
      </span>
    </div>

    <div v-if="interactive" class="graph-controls">
      <label class="control-field">
        <span class="control-label-row">
          <span>Wybierz liczbę pracowników Np (L = 1..8) z tabeli ze Slajdu 30</span>
          <span class="control-value">Np = {{ selectedNp }} prac.</span>
        </span>
        <input v-model.number="selectedNp" type="range" min="1" max="8" step="1" />
      </label>

      <div class="control-field">
        <span class="control-label-row">
          <span>Szybki skok do punktów kluczowych (Slajdy 31 i 33):</span>
        </span>
        <div class="pill-group">
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="selectedNp === 4"
            @click="selectedNp = 4"
          >
            A i a (Np = 4 • max Pk = 11)
          </button>
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="selectedNp === 5"
            @click="selectedNp = 5"
          >
            b (Np = 5 • max Pp = Pk = 8)
          </button>
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="selectedNp === 7"
            @click="selectedNp = 7"
          >
            C i c (Np = 7 • max Pc = 42, Pk = 0)
          </button>
          <button
            type="button"
            class="pill-btn chip-sm"
            :aria-pressed="selectedNp === 8"
            @click="selectedNp = 8"
          >
            Np = 8 (Pk = −2 &lt; 0)
          </button>
        </div>
      </div>
    </div>

    <p class="graph-caption">
      {{
        caption ||
        'Slajdy 30–33: Prawo malejących przychodów (malejącej produkcyjności krańcowej) zaczyna działać od punktu a (Np = 4, maksimum Pk = 11, punkt przegięcia A na krzywej Pc): dalsze zwiększanie nakładu pracy przy stałym kapitale daje coraz mniejsze przyrosty produkcji.'
      }}
    </p>
  </figure>
</template>

<style scoped>
.factors-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-block-end: 0.85rem;
}

.factor-pill {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding: 0.32rem 0.7rem;
  border-radius: var(--radius-sm);
  font-size: 0.8rem;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--ink-secondary);
}

.factor-pill.is-var {
  background: var(--color-micro-soft);
  border-color: var(--color-micro-border);
  color: var(--ink-primary);
}

.factor-pill.is-law {
  background: var(--color-trap-soft);
  border-color: var(--color-trap-border);
  color: var(--ink-primary);
}

.svg-dot {
  cursor: pointer;
}

.stage-box {
  margin-block-start: 0.8rem;
  padding: 0.8rem 1rem;
  border-radius: var(--radius-md);
  background: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
}

.stage-head {
  margin-block-end: 0.35rem;
}

.stage-box p {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.55;
}

.chip-sm {
  padding: 0.3rem 0.65rem;
  min-block-size: 2rem;
  font-size: 0.79rem;
}

.val-rose {
  color: var(--color-rose);
}

.val-trap {
  color: var(--color-trap);
}
</style>
