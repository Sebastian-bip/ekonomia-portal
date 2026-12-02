<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import katex from 'katex';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Layers,
  RotateCcw,
  Shuffle,
} from 'lucide-vue-next';
import { bareFormulaTrainerItems } from '@/data';
import type { BareFormulaTrainerItem, GuidelineNumber } from '@/types/economics';

const MASTERED_STORAGE_KEY = 'ekonomia-mastered-formulas-10-12';

function readMasteredFromStorage(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MASTERED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function writeMasteredToStorage(ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MASTERED_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const sharedMasteredIds = ref<string[]>(readMasteredFromStorage());
let storageListenerBound = false;

if (typeof window !== 'undefined' && !storageListenerBound) {
  storageListenerBound = true;
  window.addEventListener('storage', (event) => {
    if (event.key === MASTERED_STORAGE_KEY) {
      sharedMasteredIds.value = readMasteredFromStorage();
    }
  });
}

type NotationMode = 'en' | 'pl' | 'both';
type TrainerViewMode = 'card' | 'sheet';

const props = withDefaults(
  defineProps<{
    initialGuideline?: 'all' | GuidelineNumber;
  }>(),
  {
    initialGuideline: 'all',
  },
);

const notationMode = ref<NotationMode>('both');
const viewMode = ref<TrainerViewMode>('card');
const guidelineFilter = ref<'all' | GuidelineNumber>(props.initialGuideline);
const onlyUnmastered = ref(false);
const shuffleSeed = ref(0);
const currentIndex = ref(0);

const revealedCards = ref<Record<string, boolean>>({});
const revealedSymbols = ref<Record<string, boolean>>({});
const userGuesses = ref<Record<string, string>>({});

const availableGuidelines: Array<{ num: GuidelineNumber; short: string }> = [
  { num: 3, short: 'Pkt 3 (Racjonalność)' },
  { num: 4, short: 'Pkt 4 (PPF / KA)' },
  { num: 5, short: 'Pkt 5 (Rynek / Ceny)' },
  { num: 6, short: 'Pkt 6 (Popyt / Elast.)' },
  { num: 7, short: 'Pkt 7 (Podaż / Esp)' },
  { num: 8, short: 'Pkt 8 (Konsument)' },
  { num: 9, short: 'Pkt 9 (Firma / Koszty)' },
];

watch(
  () => props.initialGuideline,
  (next) => {
    if (next === 'all' || availableGuidelines.some((g) => g.num === next)) {
      guidelineFilter.value = next;
      currentIndex.value = 0;
    }
  },
);

function isMastered(id: string): boolean {
  return sharedMasteredIds.value.includes(id);
}

function toggleMastered(id: string): void {
  const set = new Set(sharedMasteredIds.value);
  if (set.has(id)) {
    set.delete(id);
  } else {
    set.add(id);
  }
  const next = Array.from(set);
  sharedMasteredIds.value = next;
  writeMasteredToStorage(next);
}

function resetMastered(): void {
  sharedMasteredIds.value = [];
  writeMasteredToStorage([]);
}

const totalCount = computed(() => bareFormulaTrainerItems.length);
const masteredCount = computed(
  () => bareFormulaTrainerItems.filter((item) => isMastered(item.id)).length,
);
const masteredPercent = computed(() =>
  totalCount.value > 0 ? Math.round((masteredCount.value / totalCount.value) * 100) : 0,
);

const filteredItems = computed<BareFormulaTrainerItem[]>(() => {
  const base = bareFormulaTrainerItems.filter((item) => {
    if (guidelineFilter.value !== 'all' && item.guidelineNumber !== guidelineFilter.value) {
      return false;
    }
    if (onlyUnmastered.value && isMastered(item.id)) {
      return false;
    }
    return true;
  });

  if (shuffleSeed.value === 0) return base;

  const copy = [...base];
  let s = shuffleSeed.value;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
});

watch([guidelineFilter, onlyUnmastered], () => {
  currentIndex.value = 0;
});

const currentItem = computed<BareFormulaTrainerItem | null>(() => {
  const list = filteredItems.value;
  if (list.length === 0) return null;
  const safeIdx = ((currentIndex.value % list.length) + list.length) % list.length;
  return list[safeIdx];
});

function prevCard(): void {
  if (filteredItems.value.length === 0) return;
  currentIndex.value =
    (currentIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length;
}

function nextCard(): void {
  if (filteredItems.value.length === 0) return;
  currentIndex.value = (currentIndex.value + 1) % filteredItems.value.length;
}

function shuffleDeck(): void {
  shuffleSeed.value += 1;
  currentIndex.value = 0;
}

function symbolKey(itemId: string, symIdx: number): string {
  return `${itemId}::${symIdx}`;
}

function isCardRevealed(itemId: string): boolean {
  return Boolean(revealedCards.value[itemId]);
}

function isSymbolRevealed(itemId: string, symIdx: number): boolean {
  return isCardRevealed(itemId) || Boolean(revealedSymbols.value[symbolKey(itemId, symIdx)]);
}

function toggleSymbol(itemId: string, symIdx: number): void {
  const key = symbolKey(itemId, symIdx);
  revealedSymbols.value = {
    ...revealedSymbols.value,
    [key]: !revealedSymbols.value[key],
  };
}

function toggleCardReveal(itemId: string): void {
  const next = !revealedCards.value[itemId];
  revealedCards.value = {
    ...revealedCards.value,
    [itemId]: next,
  };
  if (!next) {
    // Also hide individual symbol peeks when resetting card to bare mode
    const cleaned = { ...revealedSymbols.value };
    for (const k of Object.keys(cleaned)) {
      if (k.startsWith(`${itemId}::`)) {
        delete cleaned[k];
      }
    }
    revealedSymbols.value = cleaned;
  }
}

function revealAllInSheet(): void {
  const next: Record<string, boolean> = { ...revealedCards.value };
  for (const item of filteredItems.value) {
    next[item.id] = true;
  }
  revealedCards.value = next;
}

function hideAllInSheet(): void {
  revealedCards.value = {};
  revealedSymbols.value = {};
}

function renderLatex(latex: string, displayMode = true): string {
  try {
    return katex.renderToString(latex, {
      displayMode,
      throwOnError: false,
      strict: 'ignore',
    });
  } catch {
    return latex;
  }
}
</script>

<template>
  <section class="trainer-root" aria-label="Trener gołych wzorów bez rozpisywania symboli — Arkusz 10.12">
    <!-- Top Progress & Exam Rule Banner -->
    <div class="trainer-banner card">
      <div class="banner-head">
        <div class="banner-title-group">
          <span class="badge badge-trap">Zasada wykładowczyni na 10.12</span>
          <h2 class="banner-heading">Trener „gołych” wzorów — Arkusz 10.12 bez legendy symboli</h2>
          <p class="banner-desc">
            Na kolokwium podstawowe wzory (elastyczności, konsument, produkcja, koszty, utargi) będą udostępnione
            <strong>bez rozpisywania symboli</strong>. Przećwicz rozpoznawanie każdego wzoru zarówno w symbolice
            anglosaskiej (Mankiw), jak i polskiej ze slajdów wykładowych (Milewski).
          </p>
        </div>

        <div class="progress-box">
          <div class="progress-meta">
            <span>Opanowane na 10.12:</span>
            <strong class="mono">{{ masteredCount }} / {{ totalCount }} ({{ masteredPercent }}%)</strong>
          </div>
          <div
            class="progress-track"
            role="progressbar"
            :aria-valuenow="masteredCount"
            :aria-valuemin="0"
            :aria-valuemax="totalCount"
            aria-label="Postęp opanowania wzorów na kolokwium 10.12"
          >
            <div class="progress-fill" :style="{ inlineSize: `${masteredPercent}%` }" />
          </div>
          <button
            v-if="masteredCount > 0"
            type="button"
            class="btn btn-ghost reset-mastered-btn"
            @click="resetMastered"
          >
            <RotateCcw :size="14" aria-hidden="true" />
            <span>Wyzeruj postęp</span>
          </button>
        </div>
      </div>

      <!-- Mode + Notation Switchers -->
      <div class="trainer-controls-grid">
        <div class="control-block">
          <span class="control-kicker">Tryb treningu:</span>
          <div class="pill-group" role="group" aria-label="Wybierz tryb widoku trenera">
            <button
              type="button"
              class="pill-btn"
              :aria-pressed="viewMode === 'card'"
              @click="viewMode = 'card'"
            >
              <Layers :size="15" aria-hidden="true" />
              <span>Fiszka pojedyncza</span>
            </button>
            <button
              type="button"
              class="pill-btn"
              :aria-pressed="viewMode === 'sheet'"
              @click="viewMode = 'sheet'"
            >
              <FileSpreadsheet :size="15" aria-hidden="true" />
              <span>Symulacja arkusza 10.12 ({{ filteredItems.length }})</span>
            </button>
          </div>
        </div>

        <div class="control-block">
          <span class="control-kicker">Notacja symboli na karcie:</span>
          <div class="pill-group" role="group" aria-label="Wybierz notację symboli matematycznych">
            <button
              type="button"
              class="pill-btn"
              :aria-pressed="notationMode === 'en'"
              @click="notationMode = 'en'"
            >
              Notacja anglosaska (ATC, MC)
            </button>
            <button
              type="button"
              class="pill-btn"
              :aria-pressed="notationMode === 'pl'"
              @click="notationMode = 'pl'"
            >
              Notacja polska ze slajdów (Kp, Kk, Użk, Dk)
            </button>
            <button
              type="button"
              class="pill-btn"
              :aria-pressed="notationMode === 'both'"
              @click="notationMode = 'both'"
            >
              Obie naraz
            </button>
          </div>
        </div>
      </div>

      <!-- Guideline Filter Pills + Only Unmastered Switch -->
      <div class="filter-bar">
        <div class="pill-group" role="group" aria-label="Filtruj wzory po punkcie wytycznych 10.12">
          <button
            type="button"
            class="pill-btn"
            :aria-pressed="guidelineFilter === 'all'"
            @click="guidelineFilter = 'all'"
          >
            Wszystkie ({{ totalCount }})
          </button>
          <button
            v-for="g in availableGuidelines"
            :key="g.num"
            type="button"
            class="pill-btn"
            :aria-pressed="guidelineFilter === g.num"
            @click="guidelineFilter = g.num"
          >
            {{ g.short }}
          </button>
        </div>

        <label class="switch-label">
          <input
            v-model="onlyUnmastered"
            type="checkbox"
            v-bind="{ switch: '' }"
            class="ui-switch is-trap"
          />
          <span>Tylko nieopanowane</span>
        </label>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredItems.length === 0" class="empty-state card">
      <CheckCircle2 :size="28" class="empty-icon" aria-hidden="true" />
      <h3>Wszystkie wzory w tym filtrze są już oznaczone jako opanowane!</h3>
      <p>Wyłącz filtr „Tylko nieopanowane” lub wybierz inny punkt wytycznych, aby powtórzyć całość.</p>
      <button type="button" class="btn btn-primary" @click="onlyUnmastered = false; guidelineFilter = 'all'">
        Pokaż wszystkie wzory (10.12)
      </button>
    </div>

    <!-- =================================================================== -->
    <!-- MODE 1: SINGLE INTERACTIVE CARD                                     -->
    <!-- =================================================================== -->
    <div v-else-if="viewMode === 'card' && currentItem" class="single-card-stage">
      <div class="stage-toolbar card">
        <div class="stage-counter">
          <span class="badge badge-neutral">Pkt {{ currentItem.guidelineNumber }} wytycznych</span>
          <span class="mono">
            Wzór {{ (currentIndex % filteredItems.length) + 1 }} z {{ filteredItems.length }}
          </span>
        </div>

        <div class="stage-nav-btns">
          <button type="button" class="btn" @click="shuffleDeck">
            <Shuffle :size="15" aria-hidden="true" />
            <span>Tasuj kolejność</span>
          </button>
          <button type="button" class="btn" @click="prevCard">
            <ChevronLeft :size="16" aria-hidden="true" />
            <span>Poprzedni</span>
          </button>
          <button type="button" class="btn btn-primary" @click="nextCard">
            <span>Następny</span>
            <ChevronRight :size="16" aria-hidden="true" />
          </button>
        </div>
      </div>

      <article class="bare-card card" :class="{ 'is-mastered': isMastered(currentItem.id) }">
        <div class="bare-card-top">
          <span class="sheet-kicker">
            {{ isCardRevealed(currentItem.id) ? currentItem.category : 'ARKUSZ 10.12 — WZÓR BEZ OPISU SYMBOLI' }}
          </span>
          <button
            type="button"
            class="btn mastered-btn"
            :class="{ 'btn-macro': isMastered(currentItem.id) }"
            :aria-pressed="isMastered(currentItem.id)"
            @click="toggleMastered(currentItem.id)"
          >
            <CheckCircle2 :size="16" aria-hidden="true" />
            <span>{{ isMastered(currentItem.id) ? 'Umiem na 10.12 ✓' : 'Oznacz: Umiem na 10.12' }}</span>
          </button>
        </div>

        <!-- BARE FORMULA DISPLAY (NO NAME UNTIL REVEALED) -->
        <div class="bare-math-box">
          <template v-if="notationMode === 'en'">
            <div
              class="math-scroll"
              tabindex="0"
              aria-label="Goły wzór w notacji anglosaskiej"
              v-html="renderLatex(currentItem.bareLatex, true)"
            />
          </template>

          <template v-else-if="notationMode === 'pl'">
            <div
              class="math-scroll"
              tabindex="0"
              aria-label="Goły wzór w notacji polskiej ze slajdów"
              v-html="renderLatex(currentItem.alternativeBareLatex ?? currentItem.bareLatex, true)"
            />
          </template>

          <template v-else>
            <div class="dual-notation-stack">
              <div class="notation-row">
                <span class="notation-tag mono">EN</span>
                <div
                  class="math-scroll"
                  tabindex="0"
                  aria-label="Goły wzór w notacji anglosaskiej"
                  v-html="renderLatex(currentItem.bareLatex, true)"
                />
              </div>
              <div v-if="currentItem.alternativeBareLatex" class="notation-row">
                <span class="notation-tag mono is-pl">PL</span>
                <div
                  class="math-scroll"
                  tabindex="0"
                  aria-label="Goły wzór w notacji polskiej ze slajdów"
                  v-html="renderLatex(currentItem.alternativeBareLatex, true)"
                />
              </div>
            </div>
          </template>
        </div>

        <!-- Step A: Student's own guess / mental recall -->
        <div class="guess-section">
          <label :for="`guess-${currentItem.id}`" class="guess-prompt">
            {{ currentItem.promptQuestion }}
          </label>
          <input
            :id="`guess-${currentItem.id}`"
            v-model="userGuesses[currentItem.id]"
            type="text"
            class="guess-input"
            placeholder="Wpisz dla siebie nazwę wzoru i znaczenie symboli (lub odpowiedz w myślach)…"
          />
        </div>

        <!-- Step B: Clickable Symbol Pills (reveal one by one!) -->
        <div class="symbols-section">
          <p class="symbols-heading">
            Kliknij pigułkę konkretnego symbolu, aby sprawdzić jego znaczenie pojedynczo:
          </p>
          <div class="symbol-pills-grid">
            <button
              v-for="(sym, sIdx) in currentItem.symbols"
              :key="sIdx"
              type="button"
              class="symbol-pill"
              :class="{ 'is-open': isSymbolRevealed(currentItem.id, sIdx) }"
              :aria-pressed="isSymbolRevealed(currentItem.id, sIdx)"
              @click="toggleSymbol(currentItem.id, sIdx)"
            >
              <span class="sym-math" v-html="renderLatex(sym.symbol, false)" />
              <span v-if="isSymbolRevealed(currentItem.id, sIdx)" class="sym-meaning">
                — {{ sym.meaning }}
              </span>
              <span v-else class="sym-hidden-badge">odsłoń ?</span>
            </button>
          </div>
        </div>

        <!-- Step B2: Reveal Full Card Action -->
        <div class="card-reveal-actions">
          <button
            type="button"
            class="btn btn-primary reveal-full-btn"
            :aria-expanded="isCardRevealed(currentItem.id)"
            @click="toggleCardReveal(currentItem.id)"
          >
            <EyeOff v-if="isCardRevealed(currentItem.id)" :size="16" aria-hidden="true" />
            <Eye v-else :size="16" aria-hidden="true" />
            <span>
              {{
                isCardRevealed(currentItem.id)
                  ? 'Ukryj odpowiedź (wróć do gołego wzoru)'
                  : 'Odsłoń nazwę, symbole i progi interpretacji'
              }}
            </span>
          </button>
        </div>

        <!-- Full Answer Panel -->
        <div v-if="isCardRevealed(currentItem.id)" class="revealed-panel">
          <div class="revealed-header">
            <span class="badge badge-micro">{{ currentItem.category }}</span>
            <h3>{{ currentItem.formulaName }}</h3>
          </div>

          <div
            v-if="currentItem.thresholdsOrInterpretation && currentItem.thresholdsOrInterpretation.length > 0"
            class="thresholds-box"
          >
            <h4>Progi i interpretacja ekonomiczna na kolokwium:</h4>
            <ul>
              <li v-for="(line, lIdx) in currentItem.thresholdsOrInterpretation" :key="lIdx">
                {{ line }}
              </li>
            </ul>
          </div>

          <p v-if="currentItem.examTrap" class="trap-callout">
            <AlertTriangle :size="16" aria-hidden="true" />
            <span><strong>Pułapka na 10.12:</strong> {{ currentItem.examTrap }}</span>
          </p>
        </div>
      </article>
    </div>

    <!-- =================================================================== -->
    <!-- MODE 2: EXAM SHEET SIMULATION (ALL FORMULAS GRID)                   -->
    <!-- =================================================================== -->
    <div v-else class="sheet-stage">
      <div class="sheet-toolbar card">
        <div>
          <strong>Symulacja kartki ze wzorami na kolokwium 10.12</strong>
          <p class="sheet-sub">
            Przejdź wzrokiem po całym arkuszu dokładnie tak, jak dostaniesz go na sali — sprawdź, czy przy każdym
            wzorze znasz wszystkie indeksy i progi interpretacji.
          </p>
        </div>
        <div class="sheet-bulk-btns">
          <button type="button" class="btn" @click="revealAllInSheet">
            <Eye :size="15" aria-hidden="true" />
            <span>Odsłoń wszystkie</span>
          </button>
          <button type="button" class="btn" @click="hideAllInSheet">
            <EyeOff :size="15" aria-hidden="true" />
            <span>Czysty arkusz (ukryj opisy)</span>
          </button>
        </div>
      </div>

      <div class="sheet-grid">
        <article
          v-for="(item, idx) in filteredItems"
          :key="item.id"
          class="sheet-item card"
          :class="{ 'is-mastered': isMastered(item.id) }"
        >
          <div class="sheet-item-head">
            <span class="mono sheet-num">#{{ idx + 1 }} • Pkt {{ item.guidelineNumber }}</span>
            <div class="sheet-item-actions">
              <button
                type="button"
                class="mini-btn"
                :aria-pressed="isCardRevealed(item.id)"
                @click="toggleCardReveal(item.id)"
              >
                <EyeOff v-if="isCardRevealed(item.id)" :size="14" aria-hidden="true" />
                <Eye v-else :size="14" aria-hidden="true" />
                <span>{{ isCardRevealed(item.id) ? 'Ukryj' : 'Sprawdź' }}</span>
              </button>
              <button
                type="button"
                class="mini-btn"
                :class="{ 'is-done': isMastered(item.id) }"
                :aria-pressed="isMastered(item.id)"
                @click="toggleMastered(item.id)"
              >
                <CheckCircle2 :size="14" aria-hidden="true" />
                <span>{{ isMastered(item.id) ? 'Umiem ✓' : 'Umiem' }}</span>
              </button>
            </div>
          </div>

          <!-- Bare Formula -->
          <div class="bare-math-box is-compact">
            <template v-if="notationMode === 'en'">
              <div class="math-scroll" tabindex="0" v-html="renderLatex(item.bareLatex, true)" />
            </template>
            <template v-else-if="notationMode === 'pl'">
              <div
                class="math-scroll"
                tabindex="0"
                v-html="renderLatex(item.alternativeBareLatex ?? item.bareLatex, true)"
              />
            </template>
            <template v-else>
              <div class="dual-notation-stack">
                <div class="notation-row">
                  <span class="notation-tag mono">EN</span>
                  <div class="math-scroll" tabindex="0" v-html="renderLatex(item.bareLatex, true)" />
                </div>
                <div v-if="item.alternativeBareLatex" class="notation-row">
                  <span class="notation-tag mono is-pl">PL</span>
                  <div class="math-scroll" tabindex="0" v-html="renderLatex(item.alternativeBareLatex, true)" />
                </div>
              </div>
            </template>
          </div>

          <!-- Clickable Symbol Pills -->
          <div class="symbol-pills-grid is-compact">
            <button
              v-for="(sym, sIdx) in item.symbols"
              :key="sIdx"
              type="button"
              class="symbol-pill"
              :class="{ 'is-open': isSymbolRevealed(item.id, sIdx) }"
              :aria-pressed="isSymbolRevealed(item.id, sIdx)"
              @click="toggleSymbol(item.id, sIdx)"
            >
              <span class="sym-math" v-html="renderLatex(sym.symbol, false)" />
              <span v-if="isSymbolRevealed(item.id, sIdx)" class="sym-meaning">
                — {{ sym.meaning }}
              </span>
              <span v-else class="sym-hidden-badge">?</span>
            </button>
          </div>

          <!-- Revealed Details -->
          <div v-if="isCardRevealed(item.id)" class="revealed-panel is-compact">
            <h3 class="sheet-formula-name">{{ item.formulaName }}</h3>
            <ul
              v-if="item.thresholdsOrInterpretation && item.thresholdsOrInterpretation.length > 0"
              class="compact-thresholds"
            >
              <li v-for="(line, lIdx) in item.thresholdsOrInterpretation" :key="lIdx">{{ line }}</li>
            </ul>
            <p v-if="item.examTrap" class="trap-callout">
              <AlertTriangle :size="15" aria-hidden="true" />
              <span><strong>Pułapka:</strong> {{ item.examTrap }}</span>
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trainer-root {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.trainer-banner {
  padding: 1.25rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
  border-inline-start: 4px solid var(--color-trap);
}

.banner-head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem 1.5rem;
}

.banner-title-group {
  flex: 1 1 24rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.banner-heading {
  font-size: clamp(1.2rem, 1.05rem + 0.6vw, 1.5rem);
}

.banner-desc {
  margin: 0;
  font-size: 0.92rem;
  max-inline-size: 66ch;
}

.progress-box {
  flex: 0 1 18rem;
  min-inline-size: min(16rem, 100%);
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.progress-meta {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.85rem;
}

.progress-track {
  inline-size: 100%;
  block-size: 0.55rem;
  border-radius: 999px;
  background: var(--bg-subtle);
  overflow: hidden;
}

.progress-fill {
  block-size: 100%;
  border-radius: 999px;
  background: var(--color-macro);
  transition: inline-size 0.25s ease;
}

.reset-mastered-btn {
  align-self: flex-start;
  padding: 0.2rem 0.5rem;
  min-block-size: 1.85rem;
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.trainer-controls-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem 1.5rem;
  padding-block-start: 0.85rem;
  border-block-start: 1px solid var(--border-subtle);
}

.control-block {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.control-kicker {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: var(--ink-muted);
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem 1.25rem;
  padding-block-start: 0.85rem;
  border-block-start: 1px solid var(--border-subtle);
}

.empty-state {
  padding: 2.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
}

.empty-icon {
  color: var(--color-success);
}

.empty-state p {
  margin: 0;
  max-inline-size: 52ch;
}

/* Single Card Mode */
.single-card-stage {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stage-toolbar {
  padding: 0.8rem 1.1rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.stage-counter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  font-size: 0.9rem;
}

.stage-nav-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.bare-card {
  padding: 1.35rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
  border-inline-start: 4px solid var(--color-micro);
}

.bare-card.is-mastered,
.sheet-item.is-mastered {
  border-inline-start-color: var(--color-macro);
}

.bare-card-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
}

.sheet-kicker {
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-trap);
}

.bare-math-box {
  padding: 1.15rem 1rem;
  border-radius: var(--radius-md);
  background: var(--bg-canvas);
  border: 1.5px dashed var(--border-strong);
}

.bare-math-box.is-compact {
  padding: 0.75rem 0.85rem;
}

.math-scroll {
  flex: 1 1 auto;
  min-inline-size: 0;
  overflow-x: auto;
  overflow-y: hidden;
  padding-block: 0.75rem;
  line-height: 1.5;
  color: var(--ink-primary);
}

.math-scroll :deep(.katex-display) {
  margin: 0.25rem 0;
  overflow-y: visible;
}

.dual-notation-stack {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
}

.notation-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.notation-row + .notation-row {
  padding-block-start: 0.7rem;
  border-block-start: 1px dashed var(--border-subtle);
}

.notation-tag {
  flex-shrink: 0;
  padding: 0.15rem 0.45rem;
  border-radius: 0.35rem;
  font-size: 0.74rem;
  font-weight: 700;
  background: var(--color-micro-soft);
  color: var(--color-micro);
  border: 1px solid var(--color-micro-border);
}

.notation-tag.is-pl {
  background: var(--color-trap-soft);
  color: var(--color-trap);
  border-color: var(--color-trap-border);
}

.guess-section {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.guess-prompt {
  font-weight: 600;
  font-size: 0.94rem;
  color: var(--ink-primary);
}

.guess-input {
  inline-size: 100%;
  padding: 0.55rem 0.85rem;
  min-block-size: 2.6rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-canvas);
  color: var(--ink-primary);
  font-size: 0.92rem;
}

.symbols-section {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.symbols-heading {
  margin: 0;
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--ink-muted);
}

.symbol-pills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.symbol-pill {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.75rem;
  min-block-size: 2.25rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-elevated);
  color: var(--ink-primary);
  font-size: 0.85rem;
  text-align: start;
  cursor: pointer;
}

.symbol-pill:hover {
  border-color: var(--color-micro);
}

.symbol-pill.is-open {
  background: var(--color-micro-soft);
  border-color: var(--color-micro-border);
}

.sym-math {
  font-weight: 600;
  color: var(--color-micro);
}

.sym-meaning {
  color: var(--ink-primary);
}

.sym-hidden-badge {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-trap);
}

.card-reveal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
}

.reveal-full-btn {
  inline-size: 100%;
}

.revealed-panel {
  padding: 1.1rem 1.2rem;
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.revealed-panel.is-compact {
  padding: 0.85rem 1rem;
  gap: 0.65rem;
}

.revealed-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
}

.thresholds-box h4 {
  font-family: var(--font-sans);
  font-size: 0.88rem;
  font-weight: 700;
  margin-block-end: 0.45rem;
  color: var(--ink-primary);
}

.thresholds-box ul,
.compact-thresholds {
  margin: 0;
  padding-inline-start: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.9rem;
  color: var(--ink-secondary);
}

.trap-callout {
  margin: 0;
  padding: 0.7rem 0.9rem;
  border-radius: var(--radius-sm);
  background: var(--color-trap-soft);
  border: 1px solid var(--color-trap-border);
  color: var(--color-trap);
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  font-size: 0.88rem;
}

/* Sheet Simulation Mode */
.sheet-stage {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.sheet-toolbar {
  padding: 1rem 1.2rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
}

.sheet-sub {
  margin: 0.2rem 0 0;
  font-size: 0.86rem;
}

.sheet-bulk-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.sheet-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(24rem, 100%), 1fr));
  gap: 1rem;
}

.sheet-item {
  padding: 1.05rem 1.15rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  border-inline-start: 3.5px solid var(--color-trap);
}

.sheet-item-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.sheet-num {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--ink-muted);
}

.sheet-item-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.mini-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  min-block-size: 2rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--ink-secondary);
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
}

.mini-btn:hover {
  background: var(--bg-elevated);
  color: var(--ink-primary);
}

.mini-btn.is-done {
  background: var(--color-macro-soft);
  border-color: var(--color-macro-border);
  color: var(--color-macro);
}

.sheet-formula-name {
  font-size: 1.02rem;
}
</style>
