<script setup lang="ts">
import { computed, ref } from 'vue';

withDefaults(
  defineProps<{
    preset?: string;
    title?: string;
    caption?: string;
    interactive?: boolean;
  }>(),
  { preset: 'kd-vs-monopol', interactive: true },
);

/**
 * D: p = 30 - 0.1Q ; MR = 30 - 0.2Q ; MC = 0.1Q + 5 ; ATC = 64/Q-like U-shape: ATC = 0.005Q + 400/Q... 
 * Use ATC(Q) = 0.001*(Q-80)^2 + 12 + fc  (min at Q=80)  -- simple U shape, MC crosses ATC at Q=80.
 * Concretely MC(Q) = 8 + 0.1Q + 0 ; ATC(Q) = 8 + 0.05Q + 320/Q  => min at Q = sqrt(6400)=80, ATC=16, MC(80)=16. 
 */
const cMc = ref(0);
const showOtOe = ref(true);

const mc = (q: number) => 8 + cMc.value + 0.1 * q;
const atc = (q: number) => 8 + cMc.value + 0.05 * q + 320 / q;
const dFn = (q: number) => 30 - 0.1 * q;
const mrFn = (q: number) => 30 - 0.2 * q;

const m = computed(() => {
  const c0 = 8 + cMc.value;
  // Monopoly: 30 - 0.2Q = c0 + 0.1Q
  const qm = (30 - c0) / 0.3;
  const pm = dFn(qm);
  // Competitive: p = MC -> 30 - 0.1Q = c0 + 0.1Q (market demand meets MC)
  const qk = (30 - c0) / 0.2;
  const pk = dFn(qk);
  // Firm in perfect competition takes p = pk
  return {
    qm,
    pm,
    qk,
    pk,
    profitM: (pm - atc(qm)) * qm,
    profitK: (pk - atc(qk)) * qk,
    qOt: 80,
    atcOt: atc(80),
  };
});

const W = 330;
const H = 300;
const PAD = { l: 42, r: 14, t: 20, b: 38 };
const pw = W - PAD.l - PAD.r;
const ph = H - PAD.t - PAD.b;
const qMax = 300;
const pMax = 32;
const xOf = (q: number) => PAD.l + (q / qMax) * pw;
const yOf = (p: number) => PAD.t + ph - (p / pMax) * ph;

function path(fn: (q: number) => number, a: number, b: number): string {
  const pts: string[] = [];
  for (let i = 0; i <= 70; i++) {
    const q = a + ((b - a) * i) / 70;
    const v = fn(q);
    if (v >= 0 && v <= pMax) pts.push(`${pts.length ? 'L' : 'M'} ${xOf(q).toFixed(1)} ${yOf(v).toFixed(1)}`);
  }
  return pts.join(' ');
}

const mcP = computed(() => path(mc, 1, 300));
const atcP = computed(() => path(atc, 12, 300));
const dP = path(dFn, 0, 300);
const mrP = path(mrFn, 0, 150);
</script>

<template>
  <figure class="graph-figure">
    <div class="graph-header">
      <figcaption class="graph-title">
        {{ title || 'Konkurencja doskonała vs Monopol: OT (min ATC) i OE (MC = MR)' }}
      </figcaption>
      <span class="badge badge-rose">Qm &lt; Qkd, pm &gt; pkd (Slajd 79)</span>
    </div>

    <div class="panels">
      <!-- Competition -->
      <div>
        <p class="panel-title" style="color: var(--color-macro)">Konkurencja doskonała (|Edp| = ∞)</p>
        <svg :viewBox="`0 0 ${W} ${H}`" class="econ-svg" role="img" aria-label="Konkurencja doskonała: p = AR = MR, OE na przecięciu MC = p">
          <line :x1="PAD.l" :y1="PAD.t" :x2="PAD.l" :y2="PAD.t + ph" stroke="var(--ink-secondary)" stroke-width="2" />
          <line :x1="PAD.l" :y1="PAD.t + ph" :x2="PAD.l + pw" :y2="PAD.t + ph" stroke="var(--ink-secondary)" stroke-width="2" />
          <text :x="PAD.l + pw / 2" :y="H - 8" text-anchor="middle" font-size="11" fill="var(--ink-primary)">Q</text>
          <text :x="12" :y="PAD.t + 6" font-size="11" fill="var(--ink-primary)">p</text>
          <path :d="atcP" fill="none" stroke="var(--color-micro)" stroke-width="2.5" />
          <path :d="mcP" fill="none" stroke="var(--color-rose)" stroke-width="2.5" />
          <line :x1="PAD.l" :y1="yOf(m.pk)" :x2="PAD.l + pw" :y2="yOf(m.pk)" stroke="var(--color-macro)" stroke-width="2.5" />
          <text :x="PAD.l + 6" :y="yOf(m.pk) - 6" font-size="10.5" font-weight="700" fill="var(--color-macro)">p = AR = MR</text>
          <text :x="xOf(262)" :y="yOf(mc(262)) - 4" font-size="10.5" font-weight="700" fill="var(--color-rose)">MC (Kk)</text>
          <text :x="xOf(250)" :y="yOf(atc(250)) + 14" font-size="10.5" font-weight="700" fill="var(--color-micro)">ATC (Kp)</text>
          <!-- profit rectangle -->
          <rect
            :x="xOf(0)"
            :y="yOf(Math.max(m.pk, atc(m.qk)))"
            :width="xOf(m.qk) - xOf(0)"
            :height="Math.abs(yOf(m.pk) - yOf(atc(m.qk)))"
            :fill="m.profitK >= 0 ? 'var(--color-macro)' : 'var(--color-trap)'"
            fill-opacity="0.2"
          />
          <line :x1="xOf(m.qk)" :y1="yOf(m.pk)" :x2="xOf(m.qk)" :y2="PAD.t + ph" stroke="var(--ink-primary)" stroke-dasharray="3 3" />
          <circle :cx="xOf(m.qk)" :cy="yOf(m.pk)" r="5.5" fill="var(--ink-primary)" />
          <text :x="xOf(m.qk) + 6" :y="yOf(m.pk) - 8" font-size="10.5" font-weight="700" fill="var(--ink-primary)">OE (Qkd)</text>
          <g v-if="showOtOe">
            <circle :cx="xOf(m.qOt)" :cy="yOf(m.atcOt)" r="5.5" fill="var(--color-tip)" stroke="var(--bg-surface)" stroke-width="1.5" />
            <text :x="xOf(m.qOt) - 4" :y="yOf(m.atcOt) + 18" font-size="10.5" font-weight="700" fill="var(--color-tip)">OT (min ATC)</text>
          </g>
        </svg>
      </div>

      <!-- Monopoly -->
      <div>
        <p class="panel-title" style="color: var(--color-rose)">Monopol (D opadające, MR niżej)</p>
        <svg :viewBox="`0 0 ${W} ${H}`" class="econ-svg" role="img" aria-label="Monopol: MR = MC wyznacza Qm, rzut na D wyznacza pm">
          <line :x1="PAD.l" :y1="PAD.t" :x2="PAD.l" :y2="PAD.t + ph" stroke="var(--ink-secondary)" stroke-width="2" />
          <line :x1="PAD.l" :y1="PAD.t + ph" :x2="PAD.l + pw" :y2="PAD.t + ph" stroke="var(--ink-secondary)" stroke-width="2" />
          <text :x="PAD.l + pw / 2" :y="H - 8" text-anchor="middle" font-size="11" fill="var(--ink-primary)">Q</text>
          <text :x="12" :y="PAD.t + 6" font-size="11" fill="var(--ink-primary)">p</text>
          <path :d="dP" fill="none" stroke="var(--color-micro)" stroke-width="2.8" />
          <path :d="mrP" fill="none" stroke="var(--color-tip)" stroke-width="2.4" stroke-dasharray="6 4" />
          <path :d="atcP" fill="none" stroke="var(--ink-muted)" stroke-width="2" />
          <path :d="mcP" fill="none" stroke="var(--color-rose)" stroke-width="2.5" />
          <text :x="xOf(255)" :y="yOf(dFn(255)) - 6" font-size="10.5" font-weight="700" fill="var(--color-micro)">D (p = AR)</text>
          <text :x="xOf(120)" :y="yOf(mrFn(120)) + 14" font-size="10.5" font-weight="700" fill="var(--color-tip)">MR (Uk)</text>
          <text :x="xOf(262)" :y="yOf(mc(262)) - 4" font-size="10.5" font-weight="700" fill="var(--color-rose)">MC (Kk)</text>
          <rect
            :x="xOf(0)"
            :y="yOf(Math.max(m.pm, atc(m.qm)))"
            :width="xOf(m.qm) - xOf(0)"
            :height="Math.abs(yOf(m.pm) - yOf(atc(m.qm)))"
            :fill="m.profitM >= 0 ? 'var(--color-macro)' : 'var(--color-trap)'"
            fill-opacity="0.2"
          />
          <!-- step 1: MR=MC -> Qm ; step 2: up to D -> pm -->
          <line :x1="xOf(m.qm)" :y1="PAD.t + ph" :x2="xOf(m.qm)" :y2="yOf(m.pm)" stroke="var(--ink-primary)" stroke-dasharray="3 3" />
          <line :x1="PAD.l" :y1="yOf(m.pm)" :x2="xOf(m.qm)" :y2="yOf(m.pm)" stroke="var(--ink-primary)" stroke-dasharray="3 3" />
          <circle :cx="xOf(m.qm)" :cy="yOf(mc(m.qm))" r="5" fill="var(--color-tip)" />
          <text :x="xOf(m.qm) + 6" :y="yOf(mc(m.qm)) + 14" font-size="10.5" font-weight="700" fill="var(--color-tip)">① OE: MR = MC → Qm</text>
          <circle :cx="xOf(m.qm)" :cy="yOf(m.pm)" r="5.5" fill="var(--ink-primary)" />
          <text :x="xOf(m.qm) + 6" :y="yOf(m.pm) - 8" font-size="10.5" font-weight="700" fill="var(--ink-primary)">② cena pm z D</text>
          <line :x1="xOf(m.qk)" :y1="yOf(m.pk)" :x2="xOf(m.qk)" :y2="PAD.t + ph" stroke="var(--color-macro)" stroke-dasharray="2 4" />
          <circle :cx="xOf(m.qk)" :cy="yOf(m.pk)" r="4" fill="var(--color-macro)" />
          <text :x="xOf(m.qk) + 5" :y="yOf(m.pk) - 6" font-size="10" font-weight="700" fill="var(--color-macro)">Qkd, pkd</text>
          <g v-if="showOtOe">
            <circle :cx="xOf(m.qOt)" :cy="yOf(m.atcOt)" r="5.5" fill="var(--color-tip)" stroke="var(--bg-surface)" stroke-width="1.5" />
            <text :x="xOf(m.qOt) - 4" :y="yOf(m.atcOt) + 18" font-size="10.5" font-weight="700" fill="var(--color-tip)">OT (min ATC)</text>
          </g>
        </svg>
      </div>
    </div>

    <div class="graph-readout">
      <span class="readout-item">Konkurencja: <strong>Qkd = {{ m.qk.toFixed(0) }}, pkd = {{ m.pk.toFixed(1) }}, zysk = {{ m.profitK.toFixed(0) }}</strong></span>
      <span class="readout-item">Monopol: <strong>Qm = {{ m.qm.toFixed(0) }}, pm = {{ m.pm.toFixed(1) }}, zysk = {{ m.profitM.toFixed(0) }}</strong></span>
      <span class="readout-item">OT: Q = {{ m.qOt }} (min ATC = {{ m.atcOt.toFixed(1) }}) vs OE monopolu: Q = {{ m.qm.toFixed(0) }} → różnica {{ (m.qOt - m.qm).toFixed(0) }}</span>
      <span class="readout-item">Qm &lt; Qkd: <strong>{{ m.qm < m.qk ? 'tak' : 'nie' }}</strong>, pm &gt; pkd: <strong>{{ m.pm > m.pk ? 'tak' : 'nie' }}</strong></span>
    </div>

    <div v-if="interactive" class="graph-controls">
      <button type="button" class="pill-btn" :aria-pressed="showOtOe" @click="showOtOe = !showOtOe">Pokaż OT (min ATC)</button>
      <label class="control-field">
        <span class="control-label-row">
          <span>Poziom kosztów krańcowych (przesunięcie MC i ATC)</span>
          <span class="control-value">{{ cMc }}</span>
        </span>
        <input v-model.number="cMc" type="range" min="-4" max="8" step="1" />
      </label>
    </div>

    <p class="graph-caption">
      {{ caption || 'OT: min ATC, gdzie MC = ATC (Kk = Kp). OE: MC = MR (Kk = Uk). Monopol: krok 1 – MR = MC wyznacza Qm; krok 2 – rzut na D daje wyższą cenę pm.' }}
    </p>
  </figure>
</template>

<style scoped>
.panels {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.panel-title {
  margin: 0 0 0.25rem;
  font-weight: 700;
  font-size: 0.88rem;
}
@media (max-width: 720px) {
  .panels {
    grid-template-columns: 1fr;
  }
}
</style>
