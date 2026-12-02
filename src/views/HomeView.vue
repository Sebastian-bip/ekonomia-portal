<script setup lang="ts">
import { computed } from 'vue';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Clock,
  FileText,
  Sigma,
  Sparkles,
  Target,
} from 'lucide-vue-next';
import {
  allTopics,
  exam1012Banner,
  examData,
  formulaEntries,
  glossaryEntries,
  guidelines1012,
  lectureExercises,
  macroTopics,
  microTopics,
} from '@/data';
import { useStudyState } from '@/composables/useStudyState';

const {
  completedTopics,
  completedGuidelines,
  isTopicCompleted,
  isGuidelineCompleted,
  toggleGuidelineCompleted,
} = useStudyState();

const totalGuidelinesCount = computed(() => guidelines1012.length || 9);
const completedGuidelinesCount = computed(() => {
  if (guidelines1012.length > 0) {
    return guidelines1012.filter((g) => completedGuidelines.value.includes(g.id)).length;
  }
  return Math.min(completedGuidelines.value.length, 9);
});
const guidelinesProgressPercent = computed(() =>
  totalGuidelinesCount.value === 0
    ? 0
    : Math.round((completedGuidelinesCount.value / totalGuidelinesCount.value) * 100),
);
const nextUncompletedGuideline = computed(() =>
  guidelines1012.find((g) => !completedGuidelines.value.includes(g.id)) ?? null,
);

const completedCount = computed(() =>
  allTopics.filter((t) => completedTopics.value.includes(t.slug)).length,
);
const progressPercent = computed(() =>
  allTopics.length ? Math.round((completedCount.value / allTopics.length) * 100) : 0,
);
const nextRecommendedTopic = computed(
  () => allTopics.find((t) => !completedTopics.value.includes(t.slug)) ?? allTopics[0],
);

const totalExamItems = computed(
  () =>
    examData.abcdQuestions.length +
    examData.sentenceCompletions.length +
    examData.flashcards.length +
    examData.calculationProblems.length +
    (examData.openQuestions1012?.length ?? 0),
);

function formatQuestionsCount(count: number): string {
  if (count === 1) return '1 pytanie';
  if (count >= 2 && count <= 4) return `${count} pytania`;
  return `${count} pytań`;
}

function formatFormulasCount(count: number): string {
  if (count === 1) return '1 wzór';
  if (count >= 2 && count <= 4) return `${count} wzory`;
  return `${count} wzorów`;
}
</script>

<template>
  <div class="home-page">
    <!-- TOP PRIORITY: Kolokwium 10.12 Official Lecturer Guidelines -->
    <section class="priority-1012 card" aria-labelledby="priority-1012-heading">
      <div class="priority-top-grid">
        <div class="priority-copy">
          <div class="priority-badges">
            <span class="badge badge-trap">
              <Target :size="13" aria-hidden="true" />
              PRIORYTET • TEST {{ exam1012Banner.examDate }}
            </span>
            <span class="badge badge-micro">9 oficjalnych zagadnień</span>
          </div>

          <h1 id="priority-1012-heading">
            Kolokwium 10.12 — Oficjalne Wytyczne Wykładowczyni
          </h1>

          <p class="priority-lead">
            {{ exam1012Banner.subtitle }}
          </p>

          <blockquote class="official-intro-quote">
            <FileText :size="16" class="quote-icon" aria-hidden="true" />
            <span>
              Cytat z wiadomości wykładowczyni:
              <em>„{{ exam1012Banner.officialIntro }}”</em>
            </span>
          </blockquote>

          <div class="priority-actions">
            <RouterLink to="/kolokwium-10-12" class="btn btn-primary">
              <span>Otwórz pełne opracowanie 9 punktów</span>
              <ArrowRight :size="16" aria-hidden="true" />
            </RouterLink>

            <RouterLink
              v-if="nextUncompletedGuideline"
              :to="`/kolokwium-10-12#${nextUncompletedGuideline.id}`"
              class="btn btn-priority-continue"
            >
              <span>
                Kontynuuj pierwszy nieopanowany punkt (Pkt {{ nextUncompletedGuideline.number }}) →
              </span>
            </RouterLink>
            <RouterLink
              v-else-if="guidelines1012.length > 0"
              to="/kolokwium?tab=otwarte"
              class="btn btn-macro"
            >
              <CheckCircle2 :size="16" aria-hidden="true" />
              <span>Wszystkie 9/9 opanowane! Ćwicz pytania otwarte →</span>
            </RouterLink>
          </div>
        </div>

        <!-- 10.12 Mastery Progress Box -->
        <div class="priority-progress-box">
          <p class="hero-progress-label is-priority-label">Opanowanie wytycznych 10.12</p>
          <div class="priority-progress-numbers">
            <span class="priority-progress-fraction mono">
              {{ completedGuidelinesCount }}/{{ totalGuidelinesCount }}
            </span>
            <span class="priority-progress-pct mono">{{ guidelinesProgressPercent }}%</span>
          </div>
          <p class="hero-progress-sub">
            Odhaczaj każdy z <strong>{{ totalGuidelinesCount }}</strong> bloków w miarę nauki
            (postęp zapisuje się automatycznie w przeglądarce).
          </p>
          <div
            class="progress-bar-track"
            role="progressbar"
            :aria-valuenow="guidelinesProgressPercent"
            aria-valuemin="0"
            aria-valuemax="100"
            :aria-label="`Opanowano ${completedGuidelinesCount} z ${totalGuidelinesCount} punktów wytycznych na kolokwium 10.12`"
          >
            <div
              class="progress-bar-fill is-priority"
              :class="{ 'is-complete': completedGuidelinesCount === totalGuidelinesCount }"
              :style="{ inlineSize: `${guidelinesProgressPercent}%` }"
            />
          </div>

          <div class="priority-mini-links">
            <RouterLink to="/wzory?tab=trener-10-12" class="mini-tool-link is-trap">
              <Sigma :size="15" aria-hidden="true" />
              <span>Trener wzorów bez symboli</span>
            </RouterLink>
            <RouterLink to="/kolokwium" class="mini-tool-link">
              <ClipboardCheck :size="15" aria-hidden="true" />
              <span>Test ABCD + otwarte 10.12</span>
            </RouterLink>
          </div>
        </div>
      </div>

      <!-- Critical Exam Rules Alert Grid -->
      <div class="rules-grid" role="region" aria-label="Kluczowe zasady kolokwium 10.12">
        <article
          v-for="rule in exam1012Banner.rules"
          :key="rule.id"
          class="rule-card"
          :class="rule.emphasis === 'critical' ? 'is-critical' : 'is-format'"
        >
          <div class="rule-card-head">
            <span
              class="badge"
              :class="rule.emphasis === 'critical' ? 'badge-trap' : 'badge-micro'"
            >
              <AlertTriangle v-if="rule.emphasis === 'critical'" :size="13" aria-hidden="true" />
              <ClipboardCheck v-else :size="13" aria-hidden="true" />
              {{ rule.badge }}
            </span>
          </div>
          <h2 class="rule-card-title">{{ rule.title }}</h2>
          <p class="rule-card-desc">{{ rule.description }}</p>
          <div class="rule-card-foot">
            <RouterLink
              v-if="rule.id === 'rule-formulas'"
              to="/wzory?tab=trener-10-12"
              class="rule-cta is-trap"
            >
              <Sigma :size="15" aria-hidden="true" />
              <span>Ćwicz gołe wzory bez symboli →</span>
            </RouterLink>
            <RouterLink
              v-else
              to="/kolokwium"
              class="rule-cta"
            >
              <ClipboardCheck :size="15" aria-hidden="true" />
              <span>Przejdź do testu 10.12 i pytań otwartych →</span>
            </RouterLink>
          </div>
        </article>
      </div>

      <!-- Quick-Jump Grid for All 9 Guideline Points -->
      <div v-if="guidelines1012.length > 0" class="guidelines-quick-section">
        <div class="guidelines-quick-header">
          <h2 class="guidelines-quick-title">
            Szybkie przejście do 9 zagadnień obowiązkowych na 10.12
          </h2>
          <RouterLink to="/kolokwium-10-12" class="view-all-link">
            Widok pełny ze ściągą →
          </RouterLink>
        </div>

        <div class="guidelines-grid">
          <article
            v-for="point in guidelines1012"
            :key="point.id"
            class="guideline-tile"
            :class="{ 'is-done': isGuidelineCompleted(point.id) }"
          >
            <div class="guideline-tile-top">
              <span class="guideline-num-pill mono">Pkt {{ point.number }}</span>
              <button
                type="button"
                class="tile-complete-btn"
                :class="{ 'is-done': isGuidelineCompleted(point.id) }"
                :aria-pressed="isGuidelineCompleted(point.id)"
                :aria-label="
                  isGuidelineCompleted(point.id)
                    ? `Punkt ${point.number} opanowany — kliknij, aby odznaczyć`
                    : `Oznacz punkt ${point.number} jako opanowany`
                "
                @click="toggleGuidelineCompleted(point.id)"
              >
                <CheckCircle2 v-if="isGuidelineCompleted(point.id)" :size="15" aria-hidden="true" />
                <Circle v-else :size="15" aria-hidden="true" />
                <span>{{ isGuidelineCompleted(point.id) ? 'Opanowane ✓' : 'Odhacz' }}</span>
              </button>
            </div>

            <RouterLink :to="`/kolokwium-10-12#${point.id}`" class="guideline-tile-body">
              <h3>{{ point.title }}</h3>
              <p class="guideline-verbatim-snippet">„{{ point.officialVerbatim }}”</p>
            </RouterLink>

            <div class="guideline-tile-foot">
              <div class="guideline-counts">
                <span>{{ formatQuestionsCount(point.subQuestions.length) }}</span>
                <span v-if="point.formulas && point.formulas.length > 0">
                  • {{ formatFormulasCount(point.formulas.length) }}
                </span>
                <span v-else>• ~{{ point.estimatedMinutes }} min</span>
              </div>
              <RouterLink :to="`/kolokwium-10-12#${point.id}`" class="guideline-open-link">
                Otwórz →
              </RouterLink>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Quick practice shortcuts -->
    <section class="quick-grid" aria-label="Narzędzia do ćwiczeń i powtórki">
      <RouterLink to="/cwiczenia" class="quick-card card">
        <div class="quick-icon is-micro" aria-hidden="true">
          <Calculator :size="20" />
        </div>
        <div>
          <h2>Ćwiczenia z wykładu</h2>
          <p>
            {{ lectureExercises.length }} opracowanych zadań krok po kroku z intuicją, wykresami i
            pułapkami egzaminacyjnymi.
          </p>
        </div>
      </RouterLink>

      <RouterLink to="/kolokwium" class="quick-card card">
        <div class="quick-icon is-trap" aria-hidden="true">
          <ClipboardCheck :size="20" />
        </div>
        <div>
          <h2>Strefa Kolokwium (10.12 + pełna pula)</h2>
          <p>
            {{ totalExamItems }} pozycji treningowych: pytania otwarte 10.12, test ABCD, dokańczanie
            zdań, fiszki i zadania obliczeniowe.
          </p>
        </div>
      </RouterLink>

      <RouterLink to="/wzory" class="quick-card card">
        <div class="quick-icon is-macro" aria-hidden="true">
          <BookOpen :size="20" />
        </div>
        <div>
          <h2>Ściąga i Trener Wzorów</h2>
          <p>
            {{ formulaEntries.length }} kluczowych wzorów (z trybem „gołych wzorów” 10.12) oraz
            {{ glossaryEntries.length }} definicji.
          </p>
        </div>
      </RouterLink>
    </section>

    <!-- Full Academic Compendium Overview -->
    <section class="hero card" aria-labelledby="home-heading">
      <div class="hero-copy">
        <span class="badge badge-micro">
          <Sparkles :size="13" aria-hidden="true" />
          Pełne kompendium wykładowe • Mikro &amp; Makro
        </span>
        <h2 id="home-heading" class="compendium-hero-heading">
          Wszystkie działy wykładowe krok po kroku
        </h2>
        <p class="hero-lead">
          Kompletne opracowanie prezentacji wykładowych z interaktywnymi wykresami popytu, podaży,
          krzywej transformacji, użyteczności, produkcji, kosztów, monopolu oraz PKB.
        </p>
        <div class="hero-actions">
          <RouterLink
            v-if="nextRecommendedTopic"
            :to="`/temat/${nextRecommendedTopic.slug}`"
            class="btn btn-primary"
          >
            <span>
              {{
                completedCount > 0
                  ? `Kontynuuj dział: ${nextRecommendedTopic.shortTitle}`
                  : `Zacznij dział: ${nextRecommendedTopic.shortTitle}`
              }}
            </span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>
          <RouterLink to="/kolokwium" class="btn">
            <ClipboardCheck :size="16" aria-hidden="true" />
            <span>Strefa Kolokwium</span>
          </RouterLink>
          <RouterLink to="/wzory" class="btn btn-ghost">
            <BookOpen :size="16" aria-hidden="true" />
            <span>Ściąga: Wzory</span>
          </RouterLink>
        </div>
      </div>

      <div class="hero-progress">
        <p class="hero-progress-label">Postęp pełnego kursu</p>
        <div class="hero-progress-value mono">{{ progressPercent }}%</div>
        <p class="hero-progress-sub">
          Opanowano <strong>{{ completedCount }}</strong> z
          <strong>{{ allTopics.length }}</strong> działów wykładowych
        </p>
        <div
          class="progress-bar-track"
          role="progressbar"
          :aria-valuenow="progressPercent"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`Opanowano ${completedCount} z ${allTopics.length} działów wykładowych`"
        >
          <div class="progress-bar-fill" :style="{ inlineSize: `${progressPercent}%` }" />
        </div>
      </div>
    </section>

    <!-- Microeconomics Track -->
    <section class="track-section" aria-labelledby="micro-track-heading">
      <div class="track-header">
        <div>
          <span class="badge badge-micro">Część I • Mikroekonomia</span>
          <h2 id="micro-track-heading">Decyzje konsumentów, rynki, firmy i monopol</h2>
        </div>
      </div>

      <div class="topics-grid">
        <RouterLink
          v-for="topic in microTopics"
          :key="topic.slug"
          :to="`/temat/${topic.slug}`"
          class="topic-card card is-micro"
          :class="{ 'is-done': isTopicCompleted(topic.slug) }"
        >
          <div class="topic-card-top">
            <span class="topic-num mono">Temat {{ topic.order }}</span>
            <span v-if="isTopicCompleted(topic.slug)" class="done-pill">
              <CheckCircle2 :size="14" aria-hidden="true" />
              Opanowany
            </span>
            <span v-else class="badge badge-neutral">Waga: {{ topic.examWeight }}</span>
          </div>
          <h3>{{ topic.title }}</h3>
          <p>{{ topic.subtitle }}</p>
          <div class="topic-card-foot">
            <span class="meta-time">
              <Clock :size="14" aria-hidden="true" />
              ~{{ topic.estimatedMinutes }} min
            </span>
            <span class="open-link">Czytaj temat →</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <!-- Macroeconomics Track -->
    <section class="track-section" aria-labelledby="macro-track-heading">
      <div class="track-header">
        <div>
          <span class="badge badge-macro">Część II • Makroekonomia</span>
          <h2 id="macro-track-heading">PKB, dochód narodowy, inflacja i miary dobrobytu</h2>
        </div>
      </div>

      <div class="topics-grid">
        <RouterLink
          v-for="topic in macroTopics"
          :key="topic.slug"
          :to="`/temat/${topic.slug}`"
          class="topic-card card is-macro"
          :class="{ 'is-done': isTopicCompleted(topic.slug) }"
        >
          <div class="topic-card-top">
            <span class="topic-num mono">Temat {{ topic.order }}</span>
            <span v-if="isTopicCompleted(topic.slug)" class="done-pill">
              <CheckCircle2 :size="14" aria-hidden="true" />
              Opanowany
            </span>
            <span v-else class="badge badge-macro">Waga: {{ topic.examWeight }}</span>
          </div>
          <h3>{{ topic.title }}</h3>
          <p>{{ topic.subtitle }}</p>
          <div class="topic-card-foot">
            <span class="meta-time">
              <Clock :size="14" aria-hidden="true" />
              ~{{ topic.estimatedMinutes }} min
            </span>
            <span class="open-link">Czytaj temat →</span>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  max-inline-size: 68rem;
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
}

/* Priority 10.12 Hero Spotlight */
.priority-1012 {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: clamp(1.25rem, 3vw, 2.15rem);
  border-color: var(--color-trap-border);
  border-block-start: 4px solid var(--color-trap);
  background: linear-gradient(
    145deg,
    var(--bg-surface) 0%,
    color-mix(in srgb, var(--color-trap-soft) 45%, var(--bg-surface)) 100%
  );
}

.priority-top-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

.priority-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.85rem;
  min-inline-size: 0;
}

.priority-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.priority-lead {
  margin: 0;
  max-inline-size: 60ch;
  font-size: 1rem;
  color: var(--ink-secondary);
}

.official-intro-quote {
  margin: 0;
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  padding: 0.65rem 0.9rem;
  border-radius: var(--radius-sm);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-inline-start: 3px solid var(--color-trap);
  font-size: 0.88rem;
  color: var(--ink-secondary);
}

.quote-icon {
  color: var(--color-trap);
  flex-shrink: 0;
  margin-block-start: 0.15rem;
}

.priority-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-block-start: 0.25rem;
}

.btn-priority-continue {
  background: var(--color-trap-soft);
  border-color: var(--color-trap-border);
  color: var(--color-trap);
  font-weight: 600;
}

.btn-priority-continue:hover {
  background: color-mix(in srgb, var(--color-trap-soft) 70%, var(--bg-elevated));
  border-color: var(--color-trap);
}

.priority-progress-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1.2rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  min-inline-size: 0;
}

.is-priority-label {
  color: var(--color-trap) !important;
}

.priority-progress-numbers {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-block: 0.25rem 0.35rem;
}

.priority-progress-fraction {
  font-size: clamp(1.9rem, 1.5rem + 1.2vw, 2.55rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--ink-primary);
}

.priority-progress-pct {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--color-trap);
}

.priority-mini-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-block-start: 0.9rem;
  padding-block-start: 0.8rem;
  border-block-start: 1px solid var(--border-subtle);
}

.mini-tool-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.65rem;
  border-radius: var(--radius-sm);
  background: var(--bg-elevated);
  border: 1px solid var(--border-subtle);
  color: var(--ink-primary);
  font-size: 0.8rem;
  font-weight: 600;
  text-decoration: none;
}

.mini-tool-link:hover {
  border-color: var(--border-strong);
}

.mini-tool-link.is-trap {
  background: var(--color-trap-soft);
  border-color: var(--color-trap-border);
  color: var(--color-trap);
}

/* Rules Alert Cards */
.rules-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  gap: 1rem;
}

.rule-card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.05rem 1.15rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-inline-start-width: 4px;
  min-inline-size: 0;
}

.rule-card.is-critical {
  background: var(--color-trap-soft);
  border-color: var(--color-trap-border);
  border-inline-start-color: var(--color-trap);
}

.rule-card.is-format {
  background: var(--color-micro-soft);
  border-color: var(--color-micro-border);
  border-inline-start-color: var(--color-micro);
}

.rule-card-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
}

.rule-card-title {
  font-size: 1.05rem;
  line-height: 1.3;
}

.rule-card-desc {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--ink-secondary);
  flex: 1;
}

.rule-card-foot {
  margin-block-start: 0.25rem;
}

.rule-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--color-micro);
  text-decoration: none;
}

.rule-cta.is-trap {
  color: var(--color-trap);
}

.rule-cta:hover {
  text-decoration: underline;
}

/* 9 Guidelines Quick Grid */
.guidelines-quick-section {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  padding-block-start: 0.35rem;
}

.guidelines-quick-header {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1rem;
}

.guidelines-quick-title {
  font-size: 1.18rem;
}

.view-all-link {
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--color-micro);
  text-decoration: none;
}

.view-all-link:hover {
  text-decoration: underline;
}

.guidelines-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 18rem), 1fr));
  gap: 0.85rem;
}

.guideline-tile {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  padding: 1rem 1.1rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  box-shadow: var(--shadow-sm);
  min-inline-size: 0;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.guideline-tile:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-md);
  transform: translateY(-1px);
}

.guideline-tile.is-done {
  background: color-mix(in srgb, var(--color-success-soft) 50%, var(--bg-surface));
  border-color: color-mix(in srgb, var(--color-success) 38%, var(--border-subtle));
}

.guideline-tile-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.guideline-num-pill {
  display: inline-flex;
  align-items: center;
  padding: 0.18rem 0.55rem;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 700;
  background: var(--color-trap-soft);
  color: var(--color-trap);
  border: 1px solid var(--color-trap-border);
}

.guideline-tile.is-done .guideline-num-pill {
  background: var(--color-success-soft);
  color: var(--color-success);
  border-color: var(--color-success);
}

.tile-complete-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.22rem 0.58rem;
  min-block-size: 1.9rem;
  border-radius: 999px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-elevated);
  color: var(--ink-muted);
  font-size: 0.76rem;
  font-weight: 600;
  cursor: pointer;
}

.tile-complete-btn:hover {
  border-color: var(--border-strong);
  color: var(--ink-primary);
}

.tile-complete-btn.is-done {
  background: var(--color-success-soft);
  border-color: var(--color-success);
  color: var(--color-success);
}

.guideline-tile-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  text-decoration: none;
  color: inherit;
  flex: 1;
  min-inline-size: 0;
}

.guideline-tile-body h3 {
  font-size: 1.02rem;
  line-height: 1.32;
  color: var(--ink-primary);
}

.guideline-tile-body:hover h3 {
  color: var(--color-micro);
}

.guideline-verbatim-snippet {
  margin: 0;
  font-size: 0.82rem;
  line-height: 1.48;
  color: var(--ink-muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.guideline-tile-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-block-start: 0.55rem;
  border-block-start: 1px solid var(--border-subtle);
  font-size: 0.8rem;
}

.guideline-counts {
  color: var(--ink-muted);
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.guideline-open-link {
  font-weight: 600;
  color: var(--color-micro);
  text-decoration: none;
  flex-shrink: 0;
}

.guideline-open-link:hover {
  text-decoration: underline;
}

/* Compendium Hero & Tracks */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(15rem, 0.85fr);
  gap: 1.75rem;
  padding: clamp(1.35rem, 3vw, 2.2rem);
  background: linear-gradient(
    135deg,
    var(--bg-surface) 0%,
    color-mix(in srgb, var(--color-micro-soft) 55%, var(--bg-surface)) 100%
  );
}

.compendium-hero-heading {
  font-size: clamp(1.45rem, 1.2rem + 1vw, 2rem);
}

.hero-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
  min-inline-size: 0;
}

.hero-lead {
  margin: 0;
  max-inline-size: 58ch;
  font-size: 1rem;
  color: var(--ink-secondary);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-block-start: 0.35rem;
}

.hero-progress {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1.25rem;
  border-radius: var(--radius-md);
  background: var(--bg-surface);
  border: 1px solid var(--border-subtle);
}

.hero-progress-label {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--ink-muted);
}

.hero-progress-value {
  font-size: clamp(2rem, 1.6rem + 1.4vw, 2.8rem);
  font-weight: 700;
  line-height: 1.15;
  color: var(--color-micro);
  margin-block: 0.25rem;
}

.hero-progress-sub {
  margin: 0 0 0.8rem;
  font-size: 0.88rem;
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
  background: linear-gradient(90deg, var(--color-micro), var(--color-macro));
  transition: inline-size 0.3s ease;
}

.progress-bar-fill.is-priority {
  background: linear-gradient(90deg, var(--color-trap), var(--color-micro));
}

.progress-bar-fill.is-priority.is-complete {
  background: var(--color-success);
}

.quick-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 17rem), 1fr));
  gap: 1rem;
}

.quick-card {
  display: flex;
  align-items: flex-start;
  gap: 0.9rem;
  padding: 1.15rem 1.2rem;
  text-decoration: none;
  color: inherit;
  min-inline-size: 0;
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.quick-card:hover {
  border-color: var(--border-strong);
  transform: translateY(-2px);
}

.quick-card h2 {
  font-size: 1.08rem;
  margin-block-end: 0.3rem;
}

.quick-card p {
  margin: 0;
  font-size: 0.87rem;
  line-height: 1.5;
  color: var(--ink-muted);
}

.quick-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  inline-size: 2.5rem;
  block-size: 2.5rem;
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.quick-icon.is-micro {
  background: var(--color-micro-soft);
  color: var(--color-micro);
}

.quick-icon.is-macro {
  background: var(--color-macro-soft);
  color: var(--color-macro);
}

.quick-icon.is-trap {
  background: var(--color-trap-soft);
  color: var(--color-trap);
}

.track-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.track-header h2 {
  margin-block-start: 0.45rem;
}

.topics-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 18.5rem), 1fr));
  gap: 1rem;
}

.topic-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.2rem 1.25rem;
  text-decoration: none;
  color: inherit;
  min-inline-size: 0;
  border-block-start: 3px solid transparent;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.topic-card.is-micro {
  border-block-start-color: var(--color-micro);
}

.topic-card.is-macro {
  border-block-start-color: var(--color-macro);
}

.topic-card:hover {
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.topic-card.is-done {
  background: color-mix(in srgb, var(--color-success-soft) 45%, var(--bg-surface));
}

.topic-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.topic-num {
  font-size: 0.78rem;
  font-weight: 600;
  color: var(--ink-muted);
}

.done-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--color-success);
}

.topic-card h3 {
  font-size: 1.12rem;
}

.topic-card p {
  margin: 0;
  font-size: 0.88rem;
  line-height: 1.55;
  color: var(--ink-secondary);
  flex: 1;
}

.topic-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-block-start: 0.65rem;
  border-block-start: 1px solid var(--border-subtle);
  font-size: 0.82rem;
}

.meta-time {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--ink-muted);
}

.open-link {
  font-weight: 600;
  color: var(--color-micro);
}

.topic-card.is-macro .open-link {
  color: var(--color-macro);
}

@media (max-width: 900px) {
  .priority-top-grid,
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
