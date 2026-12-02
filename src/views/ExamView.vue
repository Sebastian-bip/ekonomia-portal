<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import {
  AlertTriangle,
  ArrowLeft,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  FileCheck2,
  FileSpreadsheet,
  FileText,
  Layers,
  PenLine,
  RotateCcw,
  Shuffle,
} from 'lucide-vue-next';
import { examData } from '@/data';
import type { GuidelineNumber, Track } from '@/types/economics';
import { useStudyState } from '@/composables/useStudyState';
import CalloutBox from '@/components/CalloutBox.vue';
import MathFormula from '@/components/MathFormula.vue';
import BareFormulaTrainer from '@/components/BareFormulaTrainer.vue';

type ExamTabId = 'overview' | 'open' | 'trainer' | 'abcd' | 'sentences' | 'flashcards' | 'calculations';
type ScopeFilter = '1012' | 'all' | Track;

const route = useRoute();
const { examSheetMode } = useStudyState();

function resolveTabFromQuery(raw: unknown): ExamTabId {
  if (raw === 'otwarte' || raw === 'open') return 'open';
  if (raw === 'trener' || raw === 'trainer') return 'trainer';
  if (raw === 'abcd') return 'abcd';
  if (raw === 'zdania' || raw === 'sentences') return 'sentences';
  if (raw === 'fiszki' || raw === 'flashcards') return 'flashcards';
  if (raw === 'zadania' || raw === 'calculations') return 'calculations';
  return 'overview';
}

const activeTab = ref<ExamTabId>(resolveTabFromQuery(route.query.tab));
const scopeFilter = ref<ScopeFilter>('1012');
const guidelineFilter = ref<'all' | GuidelineNumber>('all');
const guidelineNumbers: GuidelineNumber[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

watch(
  () => route.query.tab,
  (nextTab) => {
    if (typeof nextTab === 'string') {
      activeTab.value = resolveTabFromQuery(nextTab);
    }
  },
);

const tabRefs = ref<Record<string, HTMLButtonElement | null>>({});

function setTabRef(id: string, el: unknown): void {
  tabRefs.value[id] = el instanceof HTMLButtonElement ? el : null;
}

function selectTab(id: ExamTabId, scroll = true): void {
  activeTab.value = id;
  if (scroll) {
    tabRefs.value[id]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
}

function filterByScope<T extends { track: Track; is1012Scope?: boolean; guidelineNumber?: GuidelineNumber }>(
  items: T[],
): T[] {
  if (scopeFilter.value === 'all') return items;
  if (scopeFilter.value === 'micro' || scopeFilter.value === 'macro') {
    return items.filter((item) => item.track === scopeFilter.value);
  }
  const hasExplicit1012 = items.some((item) => item.is1012Scope === true);
  const inScope = hasExplicit1012
    ? items.filter((item) => item.is1012Scope === true)
    : items.filter((item) => item.track === 'micro');

  if (guidelineFilter.value === 'all') return inScope;
  return inScope.filter((item) => item.guidelineNumber === guidelineFilter.value);
}

// Filtered sets by 10.12 scope / Micro / Macro
const filteredOpenQuestions = computed(() => {
  const list = examData.openQuestions1012 ?? [];
  if (scopeFilter.value === 'macro') {
    return list.filter((q) => q.track === 'macro');
  }
  if (scopeFilter.value === '1012' && guidelineFilter.value !== 'all') {
    return list.filter((q) => q.guidelineNumber === guidelineFilter.value);
  }
  return list;
});

const filteredAbcd = computed(() => filterByScope(examData.abcdQuestions));
const filteredSentences = computed(() => filterByScope(examData.sentenceCompletions));
const filteredFlashcards = computed(() => filterByScope(examData.flashcards));
const filteredCalculations = computed(() => filterByScope(examData.calculationProblems));

const tabs = computed<Array<{ id: ExamTabId; label: string; icon: unknown; count?: number; isHighlight?: boolean }>>(
  () => [
    { id: 'overview', label: 'Struktura & Porady', icon: ClipboardList },
    {
      id: 'open',
      label: 'Pytania otwarte (10.12)',
      icon: FileText,
      count: filteredOpenQuestions.value.length,
      isHighlight: true,
    },
    {
      id: 'trainer',
      label: 'Trener wzorów bez symboli (10.12)',
      icon: FileSpreadsheet,
      isHighlight: true,
    },
    { id: 'abcd', label: 'Test ABCD', icon: FileCheck2, count: filteredAbcd.value.length },
    { id: 'sentences', label: 'Dokończ zdanie', icon: PenLine, count: filteredSentences.value.length },
    { id: 'flashcards', label: 'Fiszki i Definicje', icon: Layers, count: filteredFlashcards.value.length },
    { id: 'calculations', label: 'Zadania obliczeniowe', icon: Calculator, count: filteredCalculations.value.length },
  ],
);

function onTabKeydown(event: KeyboardEvent, index: number): void {
  const list = tabs.value;
  let nextIdx: number | null = null;
  if (event.key === 'ArrowRight') nextIdx = (index + 1) % list.length;
  else if (event.key === 'ArrowLeft') nextIdx = (index - 1 + list.length) % list.length;
  else if (event.key === 'Home') nextIdx = 0;
  else if (event.key === 'End') nextIdx = list.length - 1;

  if (nextIdx !== null) {
    event.preventDefault();
    const target = list[nextIdx];
    selectTab(target.id);
    tabRefs.value[target.id]?.focus();
  }
}

function setScope(next: ScopeFilter): void {
  scopeFilter.value = next;
  if (next !== '1012') {
    guidelineFilter.value = 'all';
  }
  currentCardIndex.value = 0;
}

// Open questions (10.12) state
const openDrafts = ref<Record<string, string>>({});
const openRevealed = ref<Record<string, boolean>>({});
const openCheckpoints = ref<Record<string, boolean>>({});

function toggleOpenReveal(id: string): void {
  openRevealed.value = {
    ...openRevealed.value,
    [id]: !openRevealed.value[id],
  };
}

function checkpointKey(qId: string, idx: number): string {
  return `${qId}::${idx}`;
}

function toggleCheckpoint(qId: string, idx: number): void {
  const key = checkpointKey(qId, idx);
  openCheckpoints.value = {
    ...openCheckpoints.value,
    [key]: !openCheckpoints.value[key],
  };
}

function checkedCountFor(qId: string, total: number): number {
  let count = 0;
  for (let i = 0; i < total; i++) {
    if (openCheckpoints.value[checkpointKey(qId, i)]) count += 1;
  }
  return count;
}

// ABCD Quiz state
const abcdAnswers = ref<Record<string, number>>({});
const abcdAnsweredCount = computed(
  () => filteredAbcd.value.filter((q) => abcdAnswers.value[q.id] !== undefined).length,
);
const abcdCorrectCount = computed(
  () => filteredAbcd.value.filter((q) => abcdAnswers.value[q.id] === q.correctIndex).length,
);

function pickAbcd(qId: string, idx: number): void {
  abcdAnswers.value = { ...abcdAnswers.value, [qId]: idx };
}
function resetAbcd(): void {
  abcdAnswers.value = {};
}

// Sentence completions state
const userSentenceInputs = ref<Record<string, string>>({});
const revealedSentences = ref<Record<string, boolean>>({});
function toggleSentenceReveal(id: string): void {
  revealedSentences.value = {
    ...revealedSentences.value,
    [id]: !revealedSentences.value[id],
  };
}

// Flashcards state
const cardOrderSeed = ref(0);
const currentCardIndex = ref(0);
const cardFlipped = ref(false);
const showAllCardsGrid = ref(false);
const knownCardIds = ref<Record<string, boolean>>({});

const activeCards = computed(() => {
  const list = [...filteredFlashcards.value];
  if (cardOrderSeed.value === 0) return list;
  // Deterministic Fisher-Yates shuffle keyed off seed
  let s = cardOrderSeed.value;
  for (let i = list.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
});

const currentCard = computed(() => {
  const list = activeCards.value;
  if (list.length === 0) return null;
  return list[currentCardIndex.value % list.length];
});

const knownCount = computed(
  () => filteredFlashcards.value.filter((c) => knownCardIds.value[c.id]).length,
);

function nextCard(): void {
  if (activeCards.value.length === 0) return;
  cardFlipped.value = false;
  currentCardIndex.value = (currentCardIndex.value + 1) % activeCards.value.length;
}

function prevCard(): void {
  if (activeCards.value.length === 0) return;
  cardFlipped.value = false;
  currentCardIndex.value =
    (currentCardIndex.value - 1 + activeCards.value.length) % activeCards.value.length;
}

function shuffleCards(): void {
  cardOrderSeed.value += 1;
  currentCardIndex.value = 0;
  cardFlipped.value = false;
}

function toggleCardKnown(id: string): void {
  knownCardIds.value = { ...knownCardIds.value, [id]: !knownCardIds.value[id] };
}
</script>

<template>
  <div class="exam-page">
    <header class="page-header">
      <div class="header-top-row">
        <RouterLink to="/kolokwium-10-12" class="back-1012-link">
          <ArrowLeft :size="15" aria-hidden="true" />
          <span>Wróć do planu kolokwium 10.12 (9 wytycznych)</span>
        </RouterLink>
        <span class="badge badge-trap">Przygotowanie do kolokwium 10.12</span>
      </div>

      <h1>{{ examData.overview.title }}</h1>
      <p class="page-lead">{{ examData.overview.subtitle }}</p>

      <!-- Priority 10.12 Scope & Track Global Filter -->
      <div class="scope-filter-box card">
        <div class="track-filter" role="group" aria-label="Filtruj pytania według zakresu">
          <button
            type="button"
            class="pill-btn is-priority"
            :aria-pressed="scopeFilter === '1012'"
            @click="setScope('1012')"
          >
            Tylko zakres testu 10.12 (9 punktów)
          </button>
          <button
            type="button"
            class="pill-btn"
            :aria-pressed="scopeFilter === 'all'"
            @click="setScope('all')"
          >
            Wszystkie (Mikro + Makro)
          </button>
          <button
            type="button"
            class="pill-btn"
            :aria-pressed="scopeFilter === 'micro'"
            @click="setScope('micro')"
          >
            Tylko Mikroekonomia
          </button>
          <button
            type="button"
            class="pill-btn is-macro"
            :aria-pressed="scopeFilter === 'macro'"
            @click="setScope('macro')"
          >
            Tylko Makroekonomia
          </button>
        </div>

        <div
          v-if="scopeFilter === '1012'"
          class="guideline-filter-bar"
          role="group"
          aria-label="Filtruj po konkretnym punkcie wytycznych 10.12"
        >
          <span class="filter-label">Wytyczne 10.12:</span>
          <button
            type="button"
            class="pill-btn pill-sm"
            :aria-pressed="guidelineFilter === 'all'"
            @click="guidelineFilter = 'all'; currentCardIndex = 0"
          >
            Wszystkie (1–9)
          </button>
          <button
            v-for="num in guidelineNumbers"
            :key="num"
            type="button"
            class="pill-btn pill-sm"
            :aria-pressed="guidelineFilter === num"
            @click="guidelineFilter = num; currentCardIndex = 0"
          >
            Pkt {{ num }}
          </button>
        </div>
      </div>
    </header>

    <!-- Single-row Accessible Tablist (modern-web-guidance: tabs) -->
    <div class="tabs-shell">
      <div
        class="tabs-bar"
        role="tablist"
        focusgroup="tablist nomemory"
        aria-label="Tryby nauki do kolokwium"
      >
        <button
          v-for="(tab, idx) in tabs"
          :id="`exam-tab-${tab.id}`"
          :key="tab.id"
          :ref="(el) => setTabRef(tab.id, el)"
          type="button"
          role="tab"
          class="tab-btn"
          :class="{ 'is-1012-tab': tab.isHighlight }"
          :aria-selected="activeTab === tab.id"
          :tabindex="activeTab === tab.id ? 0 : -1"
          :focusgroupstart="activeTab === tab.id ? '' : undefined"
          @click="selectTab(tab.id)"
          @keydown="onTabKeydown($event, idx)"
        >
          <component :is="tab.icon" :size="16" aria-hidden="true" />
          <span>{{ tab.label }}</span>
          <span v-if="tab.count !== undefined" class="tab-count mono">{{ tab.count }}</span>
        </button>
      </div>

      <!-- TAB 1: OVERVIEW -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-overview"
        :hidden="activeTab === 'overview' ? undefined : 'until-found'"
        @beforematch="selectTab('overview', false)"
      >
        <div class="tab-panel-inner">
          <CalloutBox
            :variant="examData.overview.seniorTipCallout.variant"
            :title="examData.overview.seniorTipCallout.title"
            :content="examData.overview.seniorTipCallout.content"
            :points="examData.overview.seniorTipCallout.points"
          />

          <h2 class="section-heading">Struktura kolokwium — czego się spodziewać</h2>
          <div class="structure-grid">
            <div v-for="(item, idx) in examData.overview.structureCards" :key="idx" class="structure-card card">
              <span v-if="item.badge" class="badge badge-micro">{{ item.badge }}</span>
              <h3>{{ item.title }}</h3>
              <p>{{ item.description }}</p>
              <ul v-if="item.points && item.points.length > 0">
                <li v-for="(pt, pIdx) in item.points" :key="pIdx">{{ pt }}</li>
              </ul>
            </div>
          </div>

          <section class="strategy-card card">
            <h2>Plan powtórki krok po kroku</h2>
            <ol class="strategy-list">
              <li v-for="(step, idx) in examData.overview.studyStrategySteps" :key="idx">
                {{ step }}
              </li>
            </ol>
          </section>
        </div>
      </div>

      <!-- TAB 2: OPEN QUESTIONS (10.12) -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-open"
        :hidden="activeTab === 'open' ? undefined : 'until-found'"
        @beforematch="selectTab('open', false)"
      >
        <div class="tab-panel-inner">
          <div class="panel-toolbar card">
            <div class="score-summary">
              <span>Pytania otwarte pod format kolokwium 10.12:</span>
              <strong class="mono">{{ filteredOpenQuestions.length }} pytań</strong>
            </div>
            <RouterLink to="/kolokwium-10-12" class="btn btn-ghost">
              Zobacz pełne 9 wytycznych →
            </RouterLink>
          </div>

          <p v-if="filteredOpenQuestions.length === 0" class="empty-msg card">
            Brak pytań otwartych dla wybranego filtra. Zmień zakres na „Tylko zakres testu 10.12” lub „Wszystkie”.
          </p>

          <div v-else class="stack-list">
            <article
              v-for="(q, idx) in filteredOpenQuestions"
              :key="q.id"
              class="open-q-card card"
            >
              <div class="card-meta">
                <span class="mono question-num">Pytanie otwarte {{ idx + 1 }}</span>
                <span class="badge badge-trap">Pkt {{ q.guidelineNumber }} (10.12)</span>
                <RouterLink :to="`/temat/${q.topicSlug}`" class="topic-inline-link">
                  Temat wykładu →
                </RouterLink>
              </div>

              <p class="quiz-question">{{ q.question }}</p>

              <p v-if="q.hint" class="hint-line">
                <strong>Podpowiedź:</strong> {{ q.hint }}
              </p>

              <label :for="`open-draft-${q.id}`" class="sr-only">
                Twoja odpowiedź do pytania {{ idx + 1 }}
              </label>
              <textarea
                :id="`open-draft-${q.id}`"
                v-model="openDrafts[q.id]"
                rows="4"
                class="open-textarea"
                placeholder="Napisz własną odpowiedź swoimi słowami (jak na kartce na kolokwium 10.12)…"
              />

              <div v-if="q.checkpoints.length > 0" class="checkpoints-box">
                <div class="checkpoints-head">
                  <span class="checkpoints-title">Samoocena — czy zawarłeś to w odpowiedzi?</span>
                  <span class="mono checkpoints-counter">
                    {{ checkedCountFor(q.id, q.checkpoints.length) }} / {{ q.checkpoints.length }}
                  </span>
                </div>
                <ul class="checkpoints-list">
                  <li v-for="(cp, cIdx) in q.checkpoints" :key="cIdx">
                    <label class="checkpoint-label">
                      <input
                        type="checkbox"
                        :checked="Boolean(openCheckpoints[checkpointKey(q.id, cIdx)])"
                        @change="toggleCheckpoint(q.id, cIdx)"
                      />
                      <span>{{ cp }}</span>
                    </label>
                  </li>
                </ul>
              </div>

              <div class="open-actions">
                <button
                  type="button"
                  class="btn btn-primary"
                  :aria-expanded="Boolean(openRevealed[q.id])"
                  @click="toggleOpenReveal(q.id)"
                >
                  <EyeOff v-if="openRevealed[q.id]" :size="15" aria-hidden="true" />
                  <Eye v-else :size="15" aria-hidden="true" />
                  <span>
                    {{
                      openRevealed[q.id]
                        ? 'Ukryj wzorcową odpowiedź'
                        : 'Odsłoń wzorcową odpowiedź na max pkt'
                    }}
                  </span>
                </button>
              </div>

              <div v-if="openRevealed[q.id]" class="model-answer-box">
                <h4>Wzorcowa odpowiedź na maksimum punktów:</h4>
                <p class="model-answer-text">{{ q.modelAnswer }}</p>

                <MathFormula
                  v-if="q.formulaLatex"
                  :latex="q.formulaLatex"
                  :bare-mode="examSheetMode"
                  :show-copy="false"
                />

                <p v-if="q.examTrap" class="open-trap-note">
                  <AlertTriangle :size="15" aria-hidden="true" />
                  <span><strong>Pułapka na kolokwium 10.12:</strong> {{ q.examTrap }}</span>
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>

      <!-- TAB 3: BARE FORMULA TRAINER (10.12) -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-trainer"
        :hidden="activeTab === 'trainer' ? undefined : 'until-found'"
        @beforematch="selectTab('trainer', false)"
      >
        <div class="tab-panel-inner">
          <BareFormulaTrainer :initial-guideline="guidelineFilter" />
        </div>
      </div>

      <!-- TAB 2: ABCD QUIZ -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-abcd"
        :hidden="activeTab === 'abcd' ? undefined : 'until-found'"
        @beforematch="selectTab('abcd', false)"
      >
        <div class="tab-panel-inner">
          <div class="panel-toolbar card">
            <div class="score-summary">
              <span>Wynik testu:</span>
              <strong class="mono">{{ abcdCorrectCount }} / {{ abcdAnsweredCount }} poprawnych</strong>
              <span class="score-total">(wszystkich pytań: {{ filteredAbcd.length }})</span>
            </div>
            <button type="button" class="btn" @click="resetAbcd">
              <RotateCcw :size="15" aria-hidden="true" />
              Resetuj odpowiedzi
            </button>
          </div>

          <div class="stack-list">
            <article v-for="(q, qIdx) in filteredAbcd" :key="q.id" class="quiz-card card">
              <div class="card-meta">
                <span class="mono question-num">Pytanie {{ qIdx + 1 }}</span>
                <span class="badge" :class="q.track === 'macro' ? 'badge-macro' : 'badge-micro'">
                  {{ q.track === 'macro' ? 'Makroekonomia' : 'Mikroekonomia' }}
                </span>
                <span v-if="q.sourceNote" class="badge badge-neutral">{{ q.sourceNote }}</span>
              </div>

              <p class="quiz-question">{{ q.question }}</p>

              <div class="options-grid" role="group" :aria-label="`Opcje do pytania ${qIdx + 1}`">
                <button
                  v-for="(opt, oIdx) in q.options"
                  :key="oIdx"
                  type="button"
                  class="option-btn"
                  :class="{
                    'is-correct': abcdAnswers[q.id] !== undefined && oIdx === q.correctIndex,
                    'is-wrong': abcdAnswers[q.id] === oIdx && oIdx !== q.correctIndex,
                  }"
                  @click="pickAbcd(q.id, oIdx)"
                >
                  <span class="opt-key mono">{{ String.fromCharCode(65 + oIdx) }}</span>
                  <span>{{ opt }}</span>
                </button>
              </div>

              <div
                v-if="abcdAnswers[q.id] !== undefined"
                class="explanation-box"
                :class="abcdAnswers[q.id] === q.correctIndex ? 'is-ok' : 'is-err'"
              >
                <p>
                  <strong>
                    {{ abcdAnswers[q.id] === q.correctIndex ? 'Poprawna odpowiedź!' : 'Błędna odpowiedź.' }}
                  </strong>
                  {{ q.explanation }}
                </p>
                <p v-if="q.trapNote" class="trap-inline">
                  <strong>Pułapka:</strong> {{ q.trapNote }}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>

      <!-- TAB 3: SENTENCE COMPLETIONS -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-sentences"
        :hidden="activeTab === 'sentences' ? undefined : 'until-found'"
        @beforematch="selectTab('sentences', false)"
      >
        <div class="tab-panel-inner">
          <div class="stack-list">
            <article v-for="(item, idx) in filteredSentences" :key="item.id" class="sentence-card card">
              <div class="card-meta">
                <span class="mono question-num">Zdanie {{ idx + 1 }}</span>
                <span class="badge" :class="item.track === 'macro' ? 'badge-macro' : 'badge-micro'">
                  {{ item.track === 'macro' ? 'Makroekonomia' : 'Mikroekonomia' }}
                </span>
              </div>

              <p class="sentence-prompt">
                {{ item.promptBefore }}
                <span class="blank-slot" :class="{ 'is-revealed': revealedSentences[item.id] }">
                  {{ revealedSentences[item.id] ? item.blankAnswer : '______________________' }}
                </span>
                {{ item.promptAfter ?? '' }}
              </p>

              <div class="sentence-controls">
                <input
                  v-model="userSentenceInputs[item.id]"
                  type="text"
                  class="sentence-input"
                  placeholder="Wpisz własną odpowiedź do sprawdzenia…"
                  :aria-label="`Twoja odpowiedź do zdania ${idx + 1}`"
                />
                <button
                  type="button"
                  class="btn btn-primary"
                  @click="toggleSentenceReveal(item.id)"
                >
                  <Eye :size="15" aria-hidden="true" />
                  <span>{{ revealedSentences[item.id] ? 'Ukryj wzorzec' : 'Sprawdź odpowiedź' }}</span>
                </button>
              </div>

              <p v-if="item.hint && !revealedSentences[item.id]" class="hint-line">
                Podpowiedź: {{ item.hint }}
              </p>

              <div v-if="revealedSentences[item.id]" class="explanation-box is-ok">
                <p><strong>Wzorcowe uzupełnienie:</strong> {{ item.blankAnswer }}</p>
                <p>{{ item.fullExplanation }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>

      <!-- TAB 4: FLASHCARDS -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-flashcards"
        :hidden="activeTab === 'flashcards' ? undefined : 'until-found'"
        @beforematch="selectTab('flashcards', false)"
      >
        <div class="tab-panel-inner">
          <div class="panel-toolbar card">
            <div class="score-summary">
              <span>Opanowane fiszki:</span>
              <strong class="mono">{{ knownCount }} / {{ filteredFlashcards.length }}</strong>
            </div>
            <div class="toolbar-btns">
              <button type="button" class="btn" @click="shuffleCards">
                <Shuffle :size="15" aria-hidden="true" />
                Tasuj
              </button>
              <button
                type="button"
                class="btn"
                :aria-pressed="showAllCardsGrid"
                @click="showAllCardsGrid = !showAllCardsGrid"
              >
                {{ showAllCardsGrid ? 'Tryb pojedynczej karty' : 'Pokaż wszystkie jako listę' }}
              </button>
            </div>
          </div>

          <div v-if="!showAllCardsGrid && currentCard" class="flashcard-stage">
            <button
              type="button"
              class="flashcard-box card"
              :aria-pressed="cardFlipped"
              @click="cardFlipped = !cardFlipped"
            >
              <div class="fc-top">
                <span class="badge" :class="currentCard.track === 'macro' ? 'badge-macro' : 'badge-micro'">
                  {{ currentCard.category }}
                </span>
                <span class="mono fc-counter">
                  {{ (currentCardIndex % activeCards.length) + 1 }} / {{ activeCards.length }}
                </span>
              </div>

              <div v-if="!cardFlipped" class="fc-face">
                <p class="fc-hint">Pojęcie (kliknij kartę, aby odwrócić)</p>
                <h2 class="fc-term">{{ currentCard.term }}</h2>
              </div>

              <div v-else class="fc-face">
                <p class="fc-hint">Definicja</p>
                <p class="fc-def">{{ currentCard.definition }}</p>
                <MathFormula
                  v-if="currentCard.formulaLatex"
                  :latex="currentCard.formulaLatex"
                  :show-copy="false"
                />
                <p v-if="currentCard.example" class="fc-example">
                  <strong>Przykład:</strong> {{ currentCard.example }}
                </p>
              </div>
            </button>

            <div class="fc-actions">
              <button type="button" class="btn" @click="prevCard">← Poprzednia</button>
              <button
                type="button"
                class="btn"
                :class="knownCardIds[currentCard.id] ? 'btn-macro' : ''"
                @click="toggleCardKnown(currentCard.id)"
              >
                <CheckCircle2 :size="16" aria-hidden="true" />
                <span>{{ knownCardIds[currentCard.id] ? 'Już umiem ✓' : 'Oznacz jako opanowaną' }}</span>
              </button>
              <button type="button" class="btn btn-primary" @click="nextCard">Następna →</button>
            </div>
          </div>

          <div v-else class="flashcards-grid">
            <article v-for="card in activeCards" :key="card.id" class="fc-list-card card">
              <div class="fc-top">
                <span class="badge" :class="card.track === 'macro' ? 'badge-macro' : 'badge-micro'">
                  {{ card.category }}
                </span>
              </div>
              <h3>{{ card.term }}</h3>
              <p>{{ card.definition }}</p>
              <MathFormula v-if="card.formulaLatex" :latex="card.formulaLatex" :show-copy="false" />
              <p v-if="card.example" class="fc-example"><strong>Przykład:</strong> {{ card.example }}</p>
            </article>
          </div>
        </div>
      </div>

      <!-- TAB 5: CALCULATION PROBLEMS -->
      <div
        role="tabpanel"
        aria-labelledby="exam-tab-calculations"
        :hidden="activeTab === 'calculations' ? undefined : 'until-found'"
        @beforematch="selectTab('calculations', false)"
      >
        <div class="tab-panel-inner">
          <div class="stack-list">
            <article v-for="(prob, idx) in filteredCalculations" :key="prob.id" class="calc-card card">
              <div class="card-meta">
                <span class="mono question-num">Zadanie {{ idx + 1 }}</span>
                <span class="badge" :class="prob.track === 'macro' ? 'badge-macro' : 'badge-micro'">
                  {{ prob.track === 'macro' ? 'Makroekonomia' : 'Mikroekonomia' }}
                </span>
                <span class="badge badge-neutral">Poziom: {{ prob.difficulty }}</span>
              </div>

              <h3>{{ prob.title }}</h3>
              <p class="calc-statement">{{ prob.statement }}</p>

              <ul v-if="prob.given && prob.given.length > 0" class="given-list">
                <li v-for="(g, gIdx) in prob.given" :key="gIdx" class="mono">{{ g }}</li>
              </ul>

              <details class="study-details">
                <summary>Podpowiedź</summary>
                <div class="study-details-body">
                  <p class="hint-body">{{ prob.hint }}</p>
                </div>
              </details>

              <details class="study-details">
                <summary>Pełne rozwiązanie krok po kroku</summary>
                <div class="study-details-body">
                  <ol class="calc-steps">
                    <li v-for="step in prob.steps" :key="step.stepNumber">
                      <strong>Krok {{ step.stepNumber }}: {{ step.title }}</strong>
                      <p>{{ step.explanation }}</p>
                      <MathFormula v-if="step.latex" :latex="step.latex" :show-copy="false" />
                      <p v-if="step.result" class="mono"><strong>{{ step.result }}</strong></p>
                    </li>
                  </ol>
                  <p class="calc-final"><strong>Odpowiedź:</strong> {{ prob.finalAnswer }}</p>
                </div>
              </details>
            </article>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.exam-page {
  max-inline-size: 62rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.page-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
}

.header-top-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  inline-size: 100%;
}

.back-1012-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--color-micro);
  text-decoration: none;
}

.back-1012-link:hover {
  text-decoration: underline;
}

.page-lead {
  margin: 0;
  max-inline-size: 68ch;
}

.scope-filter-box {
  inline-size: 100%;
  padding: 0.9rem 1.05rem;
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  margin-block-start: 0.35rem;
  border-inline-start: 3.5px solid var(--color-trap);
}

.track-filter {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pill-btn.is-priority[aria-pressed='true'] {
  background: var(--color-trap);
  border-color: var(--color-trap);
  color: var(--bg-canvas);
}

.guideline-filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  padding-block-start: 0.65rem;
  border-block-start: 1px dashed var(--border-subtle);
}

.filter-label {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--ink-muted);
  margin-inline-end: 0.25rem;
}

.pill-sm {
  padding: 0.25rem 0.6rem;
  min-block-size: 1.95rem;
  font-size: 0.8rem;
}

.tab-btn.is-1012-tab:not([aria-selected='true']) {
  color: var(--color-trap);
}

.tab-count {
  font-size: 0.74rem;
  padding: 0.05rem 0.4rem;
  border-radius: 999px;
  background: var(--bg-elevated);
  color: var(--ink-muted);
}

.tab-btn[aria-selected='true'] .tab-count {
  background: var(--color-micro-soft);
  color: var(--color-micro);
}

/* Note: padding/spacing placed strictly on .tab-panel-inner, never on hidden="until-found" panel (modern-web-guidance: tabs) */
.tab-panel-inner {
  padding-block-start: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.section-heading {
  margin-block-start: 0.5rem;
}

.structure-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(15.5rem, 1fr));
  gap: 1rem;
}

.structure-card {
  padding: 1.15rem 1.25rem;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
}

.structure-card p {
  margin: 0;
  font-size: 0.9rem;
}

.structure-card ul {
  margin: 0.2rem 0 0;
  padding-inline-start: 1.15rem;
  font-size: 0.86rem;
  color: var(--ink-muted);
}

.strategy-card {
  padding: 1.25rem 1.4rem;
}

.strategy-card h2 {
  font-size: 1.2rem;
  margin-block-end: 0.7rem;
}

.strategy-list {
  margin: 0;
  padding-inline-start: 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  color: var(--ink-secondary);
}

.panel-toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.85rem 1.1rem;
}

.score-summary {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.92rem;
}

.score-total {
  color: var(--ink-muted);
  font-size: 0.85rem;
}

.toolbar-btns {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.stack-list {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.quiz-card,
.sentence-card,
.calc-card {
  padding: 1.2rem 1.35rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.question-num {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--ink-muted);
}

.quiz-question,
.calc-statement {
  margin: 0;
  font-weight: 600;
  font-size: 1rem;
  color: var(--ink-primary);
}

.options-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
  gap: 0.55rem;
}

.option-btn {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.7rem 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-canvas);
  color: var(--ink-primary);
  text-align: start;
  cursor: pointer;
  font-size: 0.92rem;
}

.option-btn:hover {
  border-color: var(--border-strong);
  background: var(--bg-elevated);
}

.option-btn.is-correct {
  background: var(--color-success-soft);
  border-color: var(--color-success);
}

.option-btn.is-wrong {
  background: var(--color-rose-soft);
  border-color: var(--color-rose);
}

.opt-key {
  font-weight: 700;
  color: var(--color-micro);
}

.explanation-box {
  padding: 0.8rem 1rem;
  border-radius: var(--radius-sm);
  font-size: 0.9rem;
}

.explanation-box p {
  margin: 0;
  color: var(--ink-primary);
}

.explanation-box p + p {
  margin-block-start: 0.35rem;
}

.explanation-box.is-ok {
  background: var(--color-success-soft);
}

.explanation-box.is-err {
  background: var(--color-trap-soft);
}

.trap-inline {
  color: var(--color-trap) !important;
}

.sentence-prompt {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.75;
  color: var(--ink-primary);
}

.blank-slot {
  display: inline-block;
  padding: 0.05rem 0.45rem;
  border-radius: 0.35rem;
  background: var(--bg-elevated);
  border-block-end: 2px solid var(--color-micro);
  font-weight: 600;
  color: var(--color-micro);
}

.blank-slot.is-revealed {
  background: var(--color-success-soft);
  border-block-end-color: var(--color-success);
  color: var(--color-success);
}

.sentence-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.sentence-input {
  flex: 1 1 16rem;
  padding: 0.5rem 0.8rem;
  min-block-size: 2.5rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-canvas);
  color: var(--ink-primary);
}

.hint-line {
  margin: 0;
  font-size: 0.86rem;
  color: var(--ink-muted);
}

/* Flashcards */
.flashcard-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.flashcard-box {
  inline-size: min(38rem, 100%);
  min-block-size: 17rem;
  padding: 1.4rem 1.6rem;
  display: flex;
  flex-direction: column;
  text-align: start;
  cursor: pointer;
}

.flashcard-box:hover {
  border-color: var(--color-micro);
}

.fc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  inline-size: 100%;
  margin-block-end: 1rem;
}

.fc-counter {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.fc-face {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.55rem;
}

.fc-hint {
  margin: 0;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.fc-term {
  font-size: clamp(1.4rem, 1.2rem + 0.9vw, 2rem);
}

.fc-def {
  margin: 0;
  font-size: 1rem;
  color: var(--ink-primary);
}

.fc-example {
  margin: 0;
  font-size: 0.88rem;
  color: var(--ink-muted);
}

.fc-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem;
}

.flashcards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(18rem, 1fr));
  gap: 1rem;
}

.fc-list-card {
  padding: 1.1rem 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.fc-list-card p {
  margin: 0;
  font-size: 0.9rem;
}

/* Calculations */
.given-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.given-list li {
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  font-size: 0.84rem;
}

.hint-body {
  margin: 0.5rem 0 0;
}

.calc-steps {
  margin: 0.6rem 0 0.85rem;
  padding-inline-start: 1.2rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.calc-steps p {
  margin: 0.2rem 0;
}

.calc-final {
  margin: 0;
  padding: 0.7rem 0.9rem;
  border-radius: var(--radius-sm);
  background: var(--color-success-soft);
  color: var(--ink-primary);
}

/* Open Questions (10.12) */
.open-q-card {
  padding: 1.25rem 1.4rem;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  border-inline-start: 3.5px solid var(--color-trap);
}

.topic-inline-link {
  margin-inline-start: auto;
  font-size: 0.82rem;
  font-weight: 600;
  text-decoration: none;
}

.topic-inline-link:hover {
  text-decoration: underline;
}

.open-textarea {
  inline-size: 100%;
  padding: 0.7rem 0.85rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-canvas);
  color: var(--ink-primary);
  font: inherit;
  font-size: 0.93rem;
  line-height: 1.55;
  resize: vertical;
}

.checkpoints-box {
  padding: 0.8rem 0.95rem;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.checkpoints-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.checkpoints-title {
  font-size: 0.84rem;
  font-weight: 700;
  color: var(--ink-primary);
}

.checkpoints-counter {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--color-macro);
}

.checkpoints-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.checkpoint-label {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.88rem;
  color: var(--ink-secondary);
  cursor: pointer;
}

.checkpoint-label input[type='checkbox'] {
  margin-block-start: 0.2rem;
  accent-color: var(--color-macro);
}

.open-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.model-answer-box {
  padding: 0.95rem 1.1rem;
  border-radius: var(--radius-sm);
  background: var(--color-success-soft);
  border: 1px solid var(--color-success);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.model-answer-box h4 {
  margin: 0;
  font-size: 0.92rem;
  color: var(--color-success);
}

.model-answer-text {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.65;
  color: var(--ink-primary);
}

.open-trap-note {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  margin: 0.2rem 0 0;
  padding: 0.65rem 0.85rem;
  border-radius: var(--radius-sm);
  background: var(--color-trap-soft);
  border: 1px solid var(--color-trap-border);
  color: var(--color-trap);
  font-size: 0.88rem;
}

.empty-msg {
  padding: 1.75rem;
  text-align: center;
  color: var(--ink-muted);
}
</style>
