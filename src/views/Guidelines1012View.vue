<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import {
  AlertTriangle,
  ArrowUp,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  Copy,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  Sigma,
  Sparkles,
  Target,
} from 'lucide-vue-next';
import {
  exam1012Banner,
  getTopicBySlug,
  guidelines1012,
  lectureExercises,
} from '@/data';
import { useStudyState } from '@/composables/useStudyState';
import MathFormula from '@/components/MathFormula.vue';
import ComparisonTable from '@/components/ComparisonTable.vue';
import GraphRenderer from '@/components/GraphRenderer.vue';
import type { LectureExercise } from '@/types/economics';

const route = useRoute();
const router = useRouter();

const {
  completedGuidelines,
  examSheetMode,
  isGuidelineCompleted,
  toggleGuidelineCompleted,
  setExamSheetMode,
} = useStudyState();

const onlyUnmastered = ref(false);
const quickReviewMode = ref(false);
const hiddenOpenAnswers = ref<Record<string, boolean>>({});
const copiedOpenAnswers = ref<Record<string, boolean>>({});

const totalCount = computed(() => guidelines1012.length || 9);
const completedCount = computed(() => {
  if (guidelines1012.length > 0) {
    return guidelines1012.filter((g) => completedGuidelines.value.includes(g.id)).length;
  }
  return Math.min(completedGuidelines.value.length, 9);
});
const progressPercent = computed(() =>
  totalCount.value === 0 ? 0 : Math.round((completedCount.value / totalCount.value) * 100),
);
const totalMinutes = computed(() =>
  guidelines1012.reduce((sum, g) => sum + g.estimatedMinutes, 0),
);
const firstUnmastered = computed(
  () => guidelines1012.find((g) => !completedGuidelines.value.includes(g.id)) ?? null,
);

const visibleGuidelines = computed(() => {
  if (!onlyUnmastered.value) return guidelines1012;
  return guidelines1012.filter((g) => !completedGuidelines.value.includes(g.id));
});

const exerciseMap = computed(() => {
  const map = new Map<string, LectureExercise>();
  for (const ex of lectureExercises) {
    map.set(ex.id, ex);
  }
  return map;
});

function getExerciseLabel(exId: string): string {
  const ex = exerciseMap.value.get(exId);
  if (!ex) return `Zadanie: ${exId}`;
  return `${ex.numberLabel}: ${ex.title}`;
}

function getTopicTitle(slug: string): string {
  const topic = getTopicBySlug(slug);
  return topic ? `${topic.order}. ${topic.shortTitle}` : slug;
}

function toggleOpenAnswerMask(pointId: string): void {
  hiddenOpenAnswers.value = {
    ...hiddenOpenAnswers.value,
    [pointId]: !hiddenOpenAnswers.value[pointId],
  };
}

async function copyOpenAnswer(pointId: string, text: string): Promise<void> {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return;
  try {
    await navigator.clipboard.writeText(text);
    copiedOpenAnswers.value = { ...copiedOpenAnswers.value, [pointId]: true };
    window.setTimeout(() => {
      copiedOpenAnswers.value = { ...copiedOpenAnswers.value, [pointId]: false };
    }, 1800);
  } catch {
    // Ignore clipboard rejection
  }
}

async function jumpToPoint(pointId: string): Promise<void> {
  if (onlyUnmastered.value && isGuidelineCompleted(pointId)) {
    onlyUnmastered.value = false;
    await nextTick();
  }
  const el = typeof document !== 'undefined' ? document.getElementById(pointId) : null;
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  router.replace({ hash: `#${pointId}` }).catch(() => {});
}

// Ensure deep-linked hash targets are always visible even if filtered
watch(
  () => route.hash,
  (hash) => {
    if (!hash) return;
    const targetId = hash.slice(1);
    if (onlyUnmastered.value && isGuidelineCompleted(targetId)) {
      onlyUnmastered.value = false;
    }
  },
  { immediate: true },
);
</script>

<template>
  <div class="guidelines-page">
    <!-- Official Rules & Progress Header -->
    <header class="guidelines-hero card" aria-labelledby="guidelines-main-heading">
      <div class="hero-top-grid">
        <div class="hero-main">
          <div class="hero-badges">
            <span class="badge badge-trap">
              <Target :size="13" aria-hidden="true" />
              PRIORYTET • KOLOKWIUM {{ exam1012Banner.examDate }}
            </span>
            <span v-if="totalMinutes > 0" class="badge badge-neutral">
              <Clock :size="13" aria-hidden="true" />
              ~{{ totalMinutes }} min całość (9 bloków)
            </span>
          </div>

          <h1 id="guidelines-main-heading">{{ exam1012Banner.title }}</h1>
          <p class="hero-subtitle">{{ exam1012Banner.subtitle }}</p>

          <blockquote class="verbatim-banner">
            <FileText :size="17" class="verbatim-banner-icon" aria-hidden="true" />
            <div>
              <strong>Oficjalny komunikat wykładowczyni:</strong>
              <span> „{{ exam1012Banner.officialIntro }}”</span>
            </div>
          </blockquote>

          <div class="hero-quick-links">
            <RouterLink to="/kolokwium?tab=otwarte" class="btn btn-primary">
              <ClipboardCheck :size="16" aria-hidden="true" />
              <span>Pytania otwarte i test 10.12</span>
            </RouterLink>

            <RouterLink to="/wzory?tab=trener-10-12" class="btn btn-trap-accent">
              <Sigma :size="16" aria-hidden="true" />
              <span>Trener gołych wzorów (bez symboli)</span>
            </RouterLink>

            <button
              v-if="firstUnmastered"
              type="button"
              class="btn"
              @click="jumpToPoint(firstUnmastered.id)"
            >
              <span>Przejdź do Pkt {{ firstUnmastered.number }} →</span>
            </button>
          </div>
        </div>

        <!-- Mastery Progress Card -->
        <div class="hero-progress-panel">
          <p class="progress-kicker">Postęp opanowania wytycznych</p>
          <div class="progress-stats-row">
            <span class="progress-big mono">{{ completedCount }}/{{ totalCount }}</span>
            <span class="progress-pct mono">{{ progressPercent }}%</span>
          </div>
          <p class="progress-desc">
            Oznaczaj kolejne punkty przyciskiem <strong>„Oznacz jako opanowane”</strong>. Status
            zapisuje się lokalnie w Twojej przeglądarce.
          </p>
          <div
            class="progress-bar-track"
            role="progressbar"
            :aria-valuenow="progressPercent"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-label="`Opanowano ${completedCount} z ${totalCount} punktów wytycznych 10.12`"
          >
            <div
              class="progress-bar-fill"
              :class="{ 'is-complete': completedCount === totalCount }"
              :style="{ inlineSize: `${progressPercent}%` }"
            />
          </div>
        </div>
      </div>

      <!-- Exact Rules Box: Zasady testu 10.12 -->
      <section class="exam-rules-box" aria-label="Zasady testu 10.12">
        <p class="rules-box-heading">Zasady testu 10.12 — o czym musisz pamiętać na sali:</p>
        <div class="rules-cards">
          <div
            v-for="rule in exam1012Banner.rules"
            :key="rule.id"
            class="rule-item"
            :class="rule.emphasis === 'critical' ? 'is-critical' : 'is-info'"
          >
            <div class="rule-item-top">
              <span
                class="badge"
                :class="rule.emphasis === 'critical' ? 'badge-trap' : 'badge-micro'"
              >
                <AlertTriangle v-if="rule.emphasis === 'critical'" :size="13" aria-hidden="true" />
                <ClipboardCheck v-else :size="13" aria-hidden="true" />
                {{ rule.badge }}
              </span>
              <strong>{{ rule.title }}</strong>
            </div>
            <p>{{ rule.description }}</p>
          </div>
        </div>
      </section>
    </header>

    <!-- Sticky / Convenient Study Toolbar & 1..9 Navigation -->
    <section
      id="guidelines-toolbar"
      class="guidelines-toolbar card"
      aria-label="Narzędzia nauki i spis 9 punktów"
    >
      <div class="toolbar-switches">
        <label class="switch-label">
          <input
            type="checkbox"
            v-bind="{ switch: '' }"
            class="ui-switch is-trap"
            :checked="examSheetMode"
            @change="setExamSheetMode(($event.target as HTMLInputElement).checked)"
          />
          <span>Ukryj opis symboli przy wzorach (symulacja arkusza 10.12)</span>
        </label>

        <label class="switch-label">
          <input
            type="checkbox"
            v-bind="{ switch: '' }"
            v-model="onlyUnmastered"
            class="ui-switch"
          />
          <span>Pokaż tylko nieopanowane</span>
        </label>

        <label class="switch-label">
          <input
            type="checkbox"
            v-bind="{ switch: '' }"
            v-model="quickReviewMode"
            class="ui-switch"
          />
          <span>Tryb szybkiej powtórki</span>
        </label>
      </div>

      <nav
        v-if="guidelines1012.length > 0"
        class="points-toc"
        aria-label="Szybka nawigacja do punktów 1–9"
      >
        <span class="toc-inline-label">Skocz do bloku:</span>
        <div class="points-pills">
          <a
            v-for="point in guidelines1012"
            :key="point.id"
            :href="`#${point.id}`"
            class="point-pill"
            :class="{
              'is-done': isGuidelineCompleted(point.id),
              'is-current': route.hash === `#${point.id}`,
            }"
            :title="`Punkt ${point.number}: ${point.title}`"
            @click.prevent="jumpToPoint(point.id)"
          >
            <span class="mono">{{ point.number }}</span>
            <span class="pill-short-title">{{ point.shortTitle }}</span>
            <Check
              v-if="isGuidelineCompleted(point.id)"
              :size="13"
              class="pill-check"
              aria-label="Opanowane"
            />
          </a>
        </div>
      </nav>
    </section>

    <!-- Quick Review Active Banner -->
    <div v-if="quickReviewMode" class="quick-mode-notice" role="status">
      <Sparkles :size="16" aria-hidden="true" />
      <span>
        <strong>Tryb szybkiej powtórki aktywny:</strong> widzisz od razu gotowce do pytań
        otwartych, wzory i pułapki egzaminacyjne (idealne na 15 minut przed wejściem na salę).
        Pełne podpunkty, tabele i wykresy możesz rozwinąć jednym kliknięciem.
      </span>
    </div>

    <!-- All Mastered Empty Filter State -->
    <section
      v-if="guidelines1012.length > 0 && visibleGuidelines.length === 0"
      class="all-done-card card"
    >
      <CheckCircle2 :size="36" class="all-done-icon" aria-hidden="true" />
      <h2>Wszystkie 9 bloków oznaczono jako opanowane!</h2>
      <p>
        Masz odhaczone 100% zagadnień z listy wykładowczyni na kolokwium 10.12. Sprawdź się teraz w
        pytaniach otwartych i trenerze gołych wzorów albo wyłącz filtr, aby przejrzeć całość.
      </p>
      <div class="all-done-actions">
        <button type="button" class="btn" @click="onlyUnmastered = false">
          Pokaż wszystkie 9 punktów
        </button>
        <RouterLink to="/kolokwium?tab=otwarte" class="btn btn-primary">
          Przejdź do pytań otwartych 10.12 →
        </RouterLink>
        <RouterLink to="/wzory?tab=trener-10-12" class="btn btn-trap-accent">
          Trener wzorów bez symboli →
        </RouterLink>
      </div>
    </section>

    <!-- 9 Guideline Modules -->
    <div class="modules-stack">
      <article
        v-for="point in visibleGuidelines"
        :id="point.id"
        :key="point.id"
        class="guideline-module card"
        :class="{ 'is-completed': isGuidelineCompleted(point.id) }"
      >
        <!-- Module Header -->
        <header class="module-header">
          <div class="module-meta-bar">
            <div class="module-badges">
              <span class="point-number-badge mono">Punkt {{ point.number }} z {{ totalCount }}</span>
              <span class="badge badge-neutral">
                <BookOpen :size="13" aria-hidden="true" />
                {{ point.sourceSlides }}
              </span>
              <span class="badge badge-neutral">
                <Clock :size="13" aria-hidden="true" />
                ~{{ point.estimatedMinutes }} min
              </span>
            </div>

            <button
              type="button"
              class="mastery-btn"
              :class="{ 'is-completed': isGuidelineCompleted(point.id) }"
              :aria-pressed="isGuidelineCompleted(point.id)"
              @click="toggleGuidelineCompleted(point.id)"
            >
              <CheckCircle2 v-if="isGuidelineCompleted(point.id)" :size="17" aria-hidden="true" />
              <Circle v-else :size="17" aria-hidden="true" />
              <span>
                {{ isGuidelineCompleted(point.id) ? 'Opanowane ✓' : 'Oznacz jako opanowane' }}
              </span>
            </button>
          </div>

          <h2 class="module-title">{{ point.number }}. {{ point.title }}</h2>

          <!-- Verbatim Official Guideline Quote -->
          <div class="official-verbatim-box">
            <span class="verbatim-kicker">Dokładny zapis z wytycznych wykładowczyni:</span>
            <p class="verbatim-text">„{{ point.officialVerbatim }}”</p>
          </div>
        </header>

        <!-- Sub-questions (Expanded in normal mode; collapsible in Quick Review mode) -->
        <section
          v-if="!quickReviewMode && point.subQuestions.length > 0"
          class="subquestions-section"
          :aria-label="`Odpowiedzi na pytania szczegółowe w punkcie ${point.number}`"
        >
          <h3 class="section-subheading">
            Odpowiedzi na każde pytanie z wytycznych ({{ point.subQuestions.length }})
          </h3>

          <div class="subquestions-list">
            <div
              v-for="(sq, sqIdx) in point.subQuestions"
              :key="sq.id"
              class="subquestion-card"
            >
              <h4 class="sq-question">
                <span class="sq-index mono">{{ point.number }}.{{ sqIdx + 1 }}</span>
                <span>{{ sq.question }}</span>
              </h4>
              <p class="sq-answer">{{ sq.answer }}</p>
              <ul v-if="sq.bullets && sq.bullets.length > 0" class="sq-bullets">
                <li v-for="(bullet, bIdx) in sq.bullets" :key="bIdx">{{ bullet }}</li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Highlighted Full-Marks Open Question Model Answer -->
        <section
          class="open-answer-card"
          :aria-label="`Odpowiedź na pełne punkty dla punktu ${point.number}`"
        >
          <div class="open-answer-head">
            <div class="open-answer-kicker">
              <FileCheck2 :size="17" aria-hidden="true" />
              <span>Odpowiedź na pełne punkty (gotowiec do pytania otwartego)</span>
            </div>

            <div class="open-answer-tools">
              <button
                type="button"
                class="oa-tool-btn"
                :aria-pressed="Boolean(hiddenOpenAnswers[point.id])"
                @click="toggleOpenAnswerMask(point.id)"
              >
                <Eye v-if="hiddenOpenAnswers[point.id]" :size="14" aria-hidden="true" />
                <EyeOff v-else :size="14" aria-hidden="true" />
                <span>
                  {{ hiddenOpenAnswers[point.id] ? 'Odsłoń gotowca' : 'Sprawdź z pamięci' }}
                </span>
              </button>

              <button
                type="button"
                class="oa-tool-btn"
                @click="copyOpenAnswer(point.id, point.openAnswerModel.answer)"
              >
                <Check v-if="copiedOpenAnswers[point.id]" :size="14" aria-hidden="true" />
                <Copy v-else :size="14" aria-hidden="true" />
                <span>{{ copiedOpenAnswers[point.id] ? 'Skopiowano' : 'Kopiuj' }}</span>
              </button>
            </div>
          </div>

          <p class="open-answer-prompt">
            <strong>Polecenie na kolokwium:</strong> {{ point.openAnswerModel.prompt }}
          </p>

          <div v-if="!hiddenOpenAnswers[point.id]" class="open-answer-body">
            <p class="open-answer-text">{{ point.openAnswerModel.answer }}</p>
          </div>
          <div v-else class="open-answer-masked">
            <p>
              Spróbuj sformułować odpowiedź własnymi słowami w oparciu o punkty kontrolne poniżej, a
              następnie kliknij <strong>„Odsłoń gotowca”</strong>.
            </p>
          </div>

          <div
            v-if="point.openAnswerModel.keyCheckpoints.length > 0"
            class="checkpoints-box"
          >
            <p class="checkpoints-title">
              Elementy punktowane przez wykładowczynię (checklista na max punktów):
            </p>
            <ul class="checkpoints-list">
              <li v-for="(cp, cpIdx) in point.openAnswerModel.keyCheckpoints" :key="cpIdx">
                <Check :size="15" class="cp-icon" aria-hidden="true" />
                <span>{{ cp }}</span>
              </li>
            </ul>
          </div>
        </section>

        <!-- Formulas with Exam Sheet Mode Support -->
        <section
          v-if="point.formulas && point.formulas.length > 0"
          class="formulas-section"
          :aria-label="`Wzory matematyczne w punkcie ${point.number}`"
        >
          <h3 class="section-subheading">
            Kluczowe wzory (notacja ze slajdów wykładowczyni)
          </h3>

          <MathFormula
            v-for="(formula, fIdx) in point.formulas"
            :key="formula.id ?? fIdx"
            :title="formula.title"
            :latex="formula.latex"
            :plain-reading="formula.plainReading"
            :symbols="formula.symbols"
            :note="formula.note"
            :bare-mode="examSheetMode"
            :allow-local-bare-toggle="true"
          />
        </section>

        <!-- Comparison Table & Interactive Graphs (Expanded in normal mode) -->
        <template v-if="!quickReviewMode">
          <ComparisonTable
            v-if="point.comparisonTable"
            :table="point.comparisonTable"
          />

          <div
            v-if="point.graphs && point.graphs.length > 0"
            class="graphs-section"
          >
            <GraphRenderer
              v-for="(g, gIdx) in point.graphs"
              :key="gIdx"
              :graph="g"
            />
          </div>
        </template>

        <!-- Quick Review Mode Collapsible Details for Sub-questions, Table, and Graphs -->
        <details
          v-if="
            quickReviewMode &&
            (point.subQuestions.length > 0 ||
              point.comparisonTable ||
              (point.graphs && point.graphs.length > 0))
          "
          class="study-details quick-extra-details"
        >
          <summary>
            Rozwiń pełne opracowanie podpunktów ({{ point.subQuestions.length }})<template
              v-if="point.comparisonTable"
            >, tabelę</template><template v-if="point.graphs && point.graphs.length > 0">
              i wykres ({{ point.graphs.length }})
            </template>
          </summary>
          <div class="study-details-body">
            <div v-if="point.subQuestions.length > 0" class="subquestions-list is-inside-details">
              <div
                v-for="(sq, sqIdx) in point.subQuestions"
                :key="sq.id"
                class="subquestion-card"
              >
                <h4 class="sq-question">
                  <span class="sq-index mono">{{ point.number }}.{{ sqIdx + 1 }}</span>
                  <span>{{ sq.question }}</span>
                </h4>
                <p class="sq-answer">{{ sq.answer }}</p>
                <ul v-if="sq.bullets && sq.bullets.length > 0" class="sq-bullets">
                  <li v-for="(bullet, bIdx) in sq.bullets" :key="bIdx">{{ bullet }}</li>
                </ul>
              </div>
            </div>

            <ComparisonTable
              v-if="point.comparisonTable"
              :table="point.comparisonTable"
            />

            <div
              v-if="point.graphs && point.graphs.length > 0"
              class="graphs-section"
            >
              <GraphRenderer
                v-for="(g, gIdx) in point.graphs"
                :key="gIdx"
                :graph="g"
              />
            </div>
          </div>
        </details>

        <!-- Exam Traps on 10.12 -->
        <aside
          v-if="point.examTraps && point.examTraps.length > 0"
          class="exam-traps-box"
          :aria-label="`Najczęstsze pułapki egzaminacyjne w punkcie ${point.number}`"
        >
          <div class="traps-head">
            <AlertTriangle :size="18" aria-hidden="true" />
            <h3>Najczęstsze pułapki egzaminacyjne na 10.12</h3>
          </div>
          <ul class="traps-list">
            <li v-for="(trap, tIdx) in point.examTraps" :key="tIdx">{{ trap }}</li>
          </ul>
        </aside>

        <!-- Module Footer: Related Topic, Lecture Exercises & Bottom Mastery Toggle -->
        <footer class="module-footer">
          <div class="related-links-group">
            <span class="related-label">Powiązane materiały:</span>
            <div class="related-pills">
              <RouterLink
                :to="
                  point.relatedSectionId
                    ? `/temat/${point.relatedTopicSlug}#${point.relatedSectionId}`
                    : `/temat/${point.relatedTopicSlug}`
                "
                class="related-link is-topic"
              >
                <BookOpen :size="14" aria-hidden="true" />
                <span>Pełny rozdział: {{ getTopicTitle(point.relatedTopicSlug) }}</span>
              </RouterLink>

              <RouterLink
                v-for="exId in point.relatedExerciseIds"
                :key="exId"
                :to="`/cwiczenia#${exId}`"
                class="related-link is-exercise"
              >
                <Calculator :size="14" aria-hidden="true" />
                <span>{{ getExerciseLabel(exId) }}</span>
              </RouterLink>
            </div>
          </div>

          <div class="module-footer-actions">
            <a href="#guidelines-toolbar" class="back-top-link">
              <ArrowUp :size="14" aria-hidden="true" />
              <span>Spis 1–9</span>
            </a>

            <button
              type="button"
              class="mastery-btn"
              :class="{ 'is-completed': isGuidelineCompleted(point.id) }"
              :aria-pressed="isGuidelineCompleted(point.id)"
              @click="toggleGuidelineCompleted(point.id)"
            >
              <CheckCircle2 v-if="isGuidelineCompleted(point.id)" :size="17" aria-hidden="true" />
              <Circle v-else :size="17" aria-hidden="true" />
              <span>
                {{ isGuidelineCompleted(point.id) ? 'Opanowane ✓' : 'Oznacz jako opanowane' }}
              </span>
            </button>
          </div>
        </footer>
      </article>
    </div>
  </div>
</template>

<style scoped>
.guidelines-page {
  max-inline-size: 62rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

/* Header & Official Rules */
.guidelines-hero {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  padding: clamp(1.25rem, 3vw, 2rem);
  border-color: var(--color-trap-border);
  border-block-start: 4px solid var(--color-trap);
  background: linear-gradient(
    145deg,
    var(--bg-surface) 0%,
    color-mix(in srgb, var(--color-trap-soft) 40%, var(--bg-surface)) 100%
  );
}

.hero-top-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(0, 0.95fr);
  gap: 1.5rem;
  align-items: stretch;
}

.hero-main {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
  min-inline-size: 0;
}

.hero-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.hero-subtitle {
  margin: 0;
  font-size: 1rem;
  color: var(--ink-secondary);
  max-inline-size: 62ch;
}

.verbatim-banner {
  margin: 0;
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.7rem 0.95rem;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-inline-start: 3.5px solid var(--color-trap);
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.verbatim-banner strong {
  color: var(--ink-primary);
}

.verbatim-banner-icon {
  color: var(--color-trap);
  flex-shrink: 0;
  margin-block-start: 0.15rem;
}

.hero-quick-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-block-start: 0.2rem;
}

.btn-trap-accent {
  background: var(--color-trap-soft);
  border-color: var(--color-trap-border);
  color: var(--color-trap);
  font-weight: 600;
}

.btn-trap-accent:hover {
  background: color-mix(in srgb, var(--color-trap-soft) 72%, var(--bg-elevated));
  border-color: var(--color-trap);
}

.hero-progress-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1.15rem 1.25rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  min-inline-size: 0;
}

.progress-kicker {
  margin: 0;
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-trap);
}

.progress-stats-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-block: 0.3rem 0.4rem;
}

.progress-big {
  font-size: clamp(1.85rem, 1.5rem + 1.2vw, 2.5rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--ink-primary);
}

.progress-pct {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-trap);
}

.progress-desc {
  margin: 0 0 0.85rem;
  font-size: 0.86rem;
  line-height: 1.5;
  color: var(--ink-secondary);
}

.progress-bar-track {
  inline-size: 100%;
  block-size: 0.55rem;
  border-radius: 999px;
  background: var(--bg-elevated);
  overflow: hidden;
}

.progress-bar-fill {
  block-size: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--color-trap), var(--color-micro));
  transition: inline-size 0.3s ease;
}

.progress-bar-fill.is-complete {
  background: var(--color-success);
}

/* Zasady testu 10.12 box */
.exam-rules-box {
  padding-block-start: 1.1rem;
  border-block-start: 1px solid var(--border-subtle);
}

.rules-box-heading {
  margin: 0 0 0.75rem;
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.rules-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  gap: 0.85rem;
}

.rule-item {
  padding: 0.9rem 1.05rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  border-inline-start-width: 4px;
  background: var(--bg-surface);
  min-inline-size: 0;
}

.rule-item.is-critical {
  background: var(--color-trap-soft);
  border-color: var(--color-trap-border);
  border-inline-start-color: var(--color-trap);
}

.rule-item.is-info {
  background: var(--color-micro-soft);
  border-color: var(--color-micro-border);
  border-inline-start-color: var(--color-micro);
}

.rule-item-top {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-block-end: 0.4rem;
}

.rule-item-top strong {
  font-size: 0.94rem;
  color: var(--ink-primary);
}

.rule-item p {
  margin: 0;
  font-size: 0.86rem;
  line-height: 1.52;
  color: var(--ink-secondary);
}

/* Toolbar & Sticky Behavior on Desktop */
.guidelines-toolbar {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.95rem 1.15rem;
  background: color-mix(in srgb, var(--bg-surface) 94%, transparent);
  backdrop-filter: blur(10px);
  scroll-margin-block-start: 4.5rem;
}

@media (min-width: 960px) {
  .guidelines-toolbar {
    position: sticky;
    inset-block-start: calc(var(--topbar-height) + 0.5rem);
    z-index: 20;
  }
}

.toolbar-switches {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.4rem;
}

.toolbar-switches .switch-label {
  max-inline-size: 100%;
  line-height: 1.35;
}

.toolbar-switches .switch-label span {
  min-inline-size: 0;
}

.points-toc {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem 0.6rem;
  padding-block-start: 0.75rem;
  border-block-start: 1px solid var(--border-subtle);
}

.toc-inline-label {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.points-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.38rem;
}

.point-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.28rem 0.62rem;
  min-block-size: 2rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--ink-secondary);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
  transition: border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease;
}

.point-pill:hover {
  border-color: var(--color-micro);
  color: var(--ink-primary);
}

.point-pill.is-current {
  border-color: var(--color-micro);
  background: var(--color-micro-soft);
  color: var(--color-micro);
}

.point-pill.is-done {
  background: var(--color-success-soft);
  border-color: color-mix(in srgb, var(--color-success) 50%, var(--border-subtle));
  color: var(--color-success);
}

.pill-check {
  flex-shrink: 0;
}

/* Quick Review Notice & Empty Filter State */
.quick-mode-notice {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.8rem 1rem;
  border-radius: var(--radius-md);
  background: var(--color-tip-soft);
  border: 1px solid var(--color-tip-border);
  color: var(--ink-primary);
  font-size: 0.88rem;
  line-height: 1.5;
}

.quick-mode-notice svg {
  color: var(--color-tip);
  flex-shrink: 0;
  margin-block-start: 0.15rem;
}

.all-done-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  padding: 2.25rem 1.5rem;
}

.all-done-icon {
  color: var(--color-success);
}

.all-done-card p {
  margin: 0;
  max-inline-size: 52ch;
}

.all-done-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin-block-start: 0.4rem;
}

/* 9 Modules Stack */
.modules-stack {
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.guideline-module {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  padding: clamp(1.15rem, 2.8vw, 1.85rem);
  border-block-start: 3.5px solid var(--color-micro);
  scroll-margin-block-start: 9.5rem;
  min-inline-size: 0;
}

.guideline-module.is-completed {
  border-block-start-color: var(--color-success);
}

.module-header {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding-block-end: 1.1rem;
  border-block-end: 1px solid var(--border-subtle);
}

.module-meta-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
}

.module-badges {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.45rem;
}

.point-number-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.22rem 0.68rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  background: var(--color-micro-soft);
  color: var(--color-micro);
  border: 1px solid var(--color-micro-border);
}

.guideline-module.is-completed .point-number-badge {
  background: var(--color-success-soft);
  color: var(--color-success);
  border-color: var(--color-success);
}

.mastery-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.88rem;
  min-block-size: 2.35rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--bg-surface);
  color: var(--ink-primary);
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
}

.mastery-btn:hover {
  background: var(--bg-elevated);
}

.mastery-btn.is-completed {
  background: var(--color-success-soft);
  border-color: var(--color-success);
  color: var(--color-success);
}

.module-title {
  font-size: clamp(1.3rem, 1.1rem + 0.8vw, 1.75rem);
}

.official-verbatim-box {
  padding: 0.8rem 1rem;
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  border-inline-start: 3.5px solid var(--color-trap);
}

.verbatim-kicker {
  display: block;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-trap);
  margin-block-end: 0.25rem;
}

.verbatim-text {
  margin: 0;
  font-family: var(--font-serif);
  font-size: 0.98rem;
  font-style: italic;
  line-height: 1.55;
  color: var(--ink-primary);
}

/* Sub-questions */
.section-subheading {
  font-family: var(--font-sans);
  font-size: 0.84rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
  margin-block-end: 0.8rem;
}

.subquestions-list {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.subquestions-list.is-inside-details {
  margin-block-start: 0.75rem;
}

.subquestion-card {
  padding: 1rem 1.15rem;
  border-radius: var(--radius-md);
  background: var(--bg-canvas);
  border: 1px solid var(--border-subtle);
}

.sq-question {
  display: flex;
  align-items: baseline;
  gap: 0.55rem;
  font-size: 1.03rem;
  margin-block-end: 0.5rem;
  color: var(--ink-primary);
}

.sq-index {
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--color-micro);
  flex-shrink: 0;
}

.sq-answer {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.65;
  color: var(--ink-secondary);
}

.sq-bullets {
  margin: 0.65rem 0 0;
  padding-inline-start: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.92rem;
  line-height: 1.58;
  color: var(--ink-secondary);
}

/* Open Answer Model Card (Gotowiec na max punktów) */
.open-answer-card {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1.15rem 1.25rem;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--color-macro-soft) 65%, var(--bg-surface));
  border: 1px solid var(--color-macro-border);
  border-inline-start: 4px solid var(--color-macro);
}

.open-answer-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 0.85rem;
}

.open-answer-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-macro);
}

.open-answer-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.oa-tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.32rem;
  padding: 0.25rem 0.6rem;
  min-block-size: 1.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--ink-secondary);
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
}

.oa-tool-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
}

.open-answer-prompt {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--ink-primary);
}

.open-answer-body {
  padding: 0.9rem 1.05rem;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.open-answer-text {
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.68;
  color: var(--ink-primary);
}

.open-answer-masked {
  padding: 0.85rem 1rem;
  border-radius: var(--radius-sm);
  border: 1px dashed var(--color-macro-border);
  background: var(--bg-surface);
}

.open-answer-masked p {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-secondary);
}

.checkpoints-box {
  padding-block-start: 0.35rem;
}

.checkpoints-title {
  margin: 0 0 0.45rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--ink-primary);
}

.checkpoints-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 0.4rem 1rem;
}

.checkpoints-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-size: 0.88rem;
  line-height: 1.48;
  color: var(--ink-secondary);
}

.cp-icon {
  color: var(--color-macro);
  flex-shrink: 0;
  margin-block-start: 0.2rem;
}

/* Formulas & Graphs */
.formulas-section :deep(.formula-card:last-child) {
  margin-block-end: 0;
}

.graphs-section :deep(.graph-figure) {
  margin-block: 0.75rem 0;
}

.quick-extra-details {
  background: var(--bg-elevated);
}

/* Exam Traps */
.exam-traps-box {
  padding: 1rem 1.15rem;
  border-radius: var(--radius-md);
  background: var(--color-rose-soft);
  border: 1px solid var(--color-rose-border);
  border-inline-start: 4px solid var(--color-rose);
}

.traps-head {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-rose);
  margin-block-end: 0.55rem;
}

.traps-head h3 {
  font-size: 1.02rem;
  color: var(--ink-primary);
}

.traps-list {
  margin: 0;
  padding-inline-start: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.91rem;
  line-height: 1.56;
  color: var(--ink-secondary);
}

/* Module Footer */
.module-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding-block-start: 1.1rem;
  border-block-start: 1px solid var(--border-subtle);
}

.related-links-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-inline-size: 0;
  flex: 1 1 20rem;
}

.related-label {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.related-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.related-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.72rem;
  min-block-size: 2.1rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--ink-primary);
  font-size: 0.82rem;
  font-weight: 500;
  text-decoration: none;
  max-inline-size: 100%;
}

.related-link svg {
  flex-shrink: 0;
}

.related-link span {
  min-inline-size: 0;
}

.related-link.is-topic {
  background: var(--color-micro-soft);
  border-color: var(--color-micro-border);
  color: var(--color-micro);
  font-weight: 600;
}

.related-link:hover {
  border-color: var(--border-strong);
}

.module-footer-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.back-top-link {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--ink-muted);
  text-decoration: none;
}

.back-top-link:hover {
  color: var(--color-micro);
}

@media (max-width: 900px) {
  .hero-top-grid {
    grid-template-columns: minmax(0, 1fr);
  }

  .guideline-module {
    scroll-margin-block-start: 5rem;
  }
}

@media (max-width: 600px) {
  .pill-short-title {
    display: none;
  }

  .point-pill {
    min-inline-size: 2.25rem;
    justify-content: center;
  }
}
</style>
