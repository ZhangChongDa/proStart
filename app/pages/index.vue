<script setup lang="ts">
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  CircleHelp,
  Database,
  ExternalLink,
  Filter,
  Layers3,
  Search,
  Sparkles,
  X,
} from '@lucide/vue'
import type {
  FeedbackBatch,
  FeedbackRecord,
} from '@/../shared/vscode-ai-feedback'

const copy = {
  zh: {
    nav: '工作区',
    overview: '概览',
    evidence: '反馈证据',
    coverage: '数据覆盖',
    sampleNote: '公开讨论只是体验信号，不代表全部用户。',
    localDemo: '本地演示',
    product: '产品洞察',
    public: '公开反馈',
    headlineA: 'AI 辅助开发，',
    headlineB: '哪些地方最费劲？',
    intro:
      '从真实社区反馈中找出值得团队跟进的体验问题。每条结论都可以回到原始讨论核对。',
    model: 'GPT-6.1 Sol',
    analyzed: '分析结果已保存',
    analyzing: '正在分析反馈',
    pending: '等待分析',
    modelReady: '分类与证据已关联',
    waiting: '首次打开时自动进行情绪分析。',
    loadingDetail: '15 条记录 · 情绪、主题与阻塞程度',
    coverageTitle: '数据来源',
    collected: '已收集',
    missing: '未采集',
    window: '观察周期',
    sample: '样本量',
    review: '待复核',
    records: '反馈总数',
    negativeRate: '负向占比',
    requests: '功能建议',
    sourceCount: '已覆盖来源',
    recordsSub: '来自当前导入批次',
    negativeSub: '条明确情绪反馈',
    requestSub: '本批次中的建议',
    sourceSub: 'GitHub 已采集 · Stack Overflow 未采集',
    themes: '功能主题',
    themeTitle: '问题集中在哪里',
    groups: '个功能主题',
    clickFilter: '选择主题筛选反馈',
    sentimentTitle: '情绪概览',
    sentimentSub: 'AI 根据文字证据归类',
    positive: '正向',
    negative: '负向',
    mixed: '混合',
    neutral: '中性',
    unclear: '待判断',
    caveat: '只反映这批公开样本，不代表全体 VS Code 用户。',
    queue: '反馈证据',
    queueTitle: '逐条查看原始反馈',
    filters: '筛选',
    allFeatures: '全部功能',
    allSentiments: '全部情绪',
    search: '搜索标题、摘要或原文',
    clear: '清除筛选',
    feedback: '反馈内容',
    feature: '功能与类型',
    result: '分析结果',
    issue: 'GitHub 讨论',
    noResults: '没有符合条件的反馈。',
    detail: '反馈详情',
    classification: 'AI 情绪判断',
    evidenceLabel: '判断依据',
    barrier: '体验影响',
    type: '反馈类型',
    environment: '环境信息',
    original: '查看原始讨论',
    close: '关闭',
    unknown: '未分类',
    noData: '反馈数据不可用',
    noDataHelp:
      '请确认项目根目录存在 vscode-ai-feedback-batch.json，然后刷新页面。',
    retry: '重试分析',
    error: '分析暂不可用，原始反馈仍可查看。',
    priority: '排序方式',
    sortHint: '阻塞程度 · 证据置信度 · 日期',
    confidence: '置信度',
    high: '高',
    medium: '中',
    low: '低 · 待复核',
    count: '条',
    noNegative: '暂无可计算的明确情绪',
    recordCount: '条记录',
    sourceGithub: 'GitHub',
    sourceSo: 'Stack Overflow',
    latest: '批次日期',
    analysisError: '情绪分析暂不可用',
    filterFeature: '按功能筛选',
    filterSentiment: '按情绪筛选',
    openDetail: '打开反馈详情',
    source: '来源',
    date: '日期',
    currentFilter: '当前筛选结果',
    reviewSub: '不确定或低置信度分类',
    trend: '反馈发布时间分布',
    trendNote: '按周汇总 · 不是产品使用量',
    reload: '重新读取数据',
    originalText: '原文节选',
  },
  en: {
    nav: 'WORKSPACE',
    overview: 'Overview',
    evidence: 'Evidence',
    coverage: 'Coverage',
    sampleNote: 'Public discussion is a signal, not a proxy for every user.',
    localDemo: 'Local demo',
    product: 'Product intelligence',
    public: 'PUBLIC FEEDBACK',
    headlineA: 'Where does AI',
    headlineB: 'get in the way?',
    intro:
      'Find experience issues worth the VS Code team’s attention. Trace every finding back to its source.',
    model: 'GPT-6.1 Sol',
    analyzed: 'Analysis saved',
    analyzing: 'Analyzing feedback',
    pending: 'Analysis pending',
    modelReady: 'Labels linked to evidence',
    waiting: 'Sentiment analysis starts on first load.',
    loadingDetail: '15 records · sentiment, themes and barriers',
    coverageTitle: 'Sources',
    collected: 'collected',
    missing: 'not collected',
    window: 'Window',
    sample: 'Sample',
    review: 'Review',
    records: 'Feedback records',
    negativeRate: 'Negative signal',
    requests: 'Feature requests',
    sourceCount: 'Sources collected',
    recordsSub: 'in the imported batch',
    negativeSub: 'explicit sentiment labels',
    requestSub: 'in this sample',
    sourceSub: 'GitHub collected · Stack Overflow not run',
    themes: 'FEATURE THEMES',
    themeTitle: 'Where friction clusters',
    groups: 'feature groups',
    clickFilter: 'Select a theme to filter feedback',
    sentimentTitle: 'Sentiment mix',
    sentimentSub: 'AI classification from text evidence',
    positive: 'Positive',
    negative: 'Negative',
    mixed: 'Mixed',
    neutral: 'Neutral',
    unclear: 'Unclear',
    caveat: 'This describes this public sample, not all VS Code users.',
    queue: 'EVIDENCE',
    queueTitle: 'Review individual feedback',
    filters: 'Filter',
    allFeatures: 'All features',
    allSentiments: 'All sentiment',
    search: 'Search title, summary or source text',
    clear: 'Clear filters',
    feedback: 'Feedback',
    feature: 'Feature & type',
    result: 'Analysis',
    issue: 'GitHub discussion',
    noResults: 'No feedback matches these filters.',
    detail: 'Feedback detail',
    classification: 'AI classification',
    evidenceLabel: 'Evidence for this label',
    barrier: 'Impact',
    type: 'Feedback type',
    environment: 'Environment',
    original: 'Open original discussion',
    close: 'Close',
    unknown: 'Unclassified',
    noData: 'Feedback unavailable',
    noDataHelp:
      'Check that vscode-ai-feedback-batch.json exists in the project root, then refresh.',
    retry: 'Retry analysis',
    error: 'Analysis is unavailable. Original feedback remains available.',
    priority: 'Sorted by',
    sortHint: 'Barrier · confidence · date',
    confidence: 'Confidence',
    high: 'High',
    medium: 'Medium',
    low: 'Low · review',
    count: 'records',
    noNegative: 'No explicit sentiment to measure',
    recordCount: 'records',
    sourceGithub: 'GitHub',
    sourceSo: 'Stack Overflow',
    latest: 'Batch date',
    analysisError: 'Sentiment analysis unavailable',
    filterFeature: 'Filter by feature',
    filterSentiment: 'Filter by sentiment',
    openDetail: 'Open feedback details',
    source: 'Source',
    date: 'Date',
    currentFilter: 'Matching the current filters',
    reviewSub: 'Unclear or low-confidence labels',
    trend: 'Feedback by publication date',
    trendNote: 'Weekly counts · not product usage',
    reload: 'Reload data',
    originalText: 'Original excerpt',
  },
} as const
type Locale = keyof typeof copy
const locale = ref<Locale>('zh')
const t = computed(() => copy[locale.value])
const { data } = await useFetch<FeedbackBatch | null>('/api/feedback', {
  server: true,
  default: () => null,
})
const batch = ref<FeedbackBatch | null>(data.value ?? null)
const analysisState = ref<'idle' | 'analyzing' | 'ready' | 'error'>(
  batch.value?.analysis_run?.status === 'complete' ? 'ready' : 'idle',
)
const analysisError = ref('')
const search = ref('')
const featureFilter = ref('all')
const sentimentFilter = ref('all')
const filtersOpen = ref(true)
const selected = ref<FeedbackRecord | null>(null)
const dialog = ref<HTMLDialogElement | null>(null)

const featureLabels: Record<string, string> = {
  agent: 'Agent',
  chat_ask: 'Chat / Ask',
  customization_mcp: 'MCP & customization',
  cross_feature: 'Cross-feature',
  plan: 'Plan',
  review_undo: 'Review & undo',
  workspace_context: 'Workspace context',
  inline_completions: 'Inline completions',
  next_edit_suggestions: 'Next edit suggestions',
  inline_quick_chat: 'Inline / Quick Chat',
  debug_test: 'Debug & test',
  unknown: 'Unclassified',
}
const sentimentKeys = [
  'positive',
  'negative',
  'mixed',
  'neutral',
  'unclear',
] as const
const sentimentLabels: Record<string, keyof typeof copy.zh> = {
  positive: 'positive',
  negative: 'negative',
  mixed: 'mixed',
  neutral: 'neutral',
  unclear: 'unclear',
}
const typeLabels: Record<string, string> = {
  bug_or_regression: 'Bug / regression',
  feature_request: 'Feature request',
  usage_question: 'Usage question',
  praise_or_value: 'Praise / value',
  discussion: 'Discussion',
  comparison: 'Comparison',
  other: 'Other',
}
const severityLabels: Record<string, string> = {
  blocking: 'Blocking',
  workaround: 'Workaround',
  friction: 'Friction',
  none: 'No blocker',
  unknown: 'Unknown impact',
}
const records = computed(() => batch.value?.records ?? [])
const availableFeatures = computed(() =>
  [...new Set(records.value.map((r) => r.feature))].sort(),
)
const hasFilters = computed(
  () =>
    !!search.value ||
    featureFilter.value !== 'all' ||
    sentimentFilter.value !== 'all',
)
const filteredRecords = computed(() =>
  records.value
    .filter((r) => {
      const query = search.value.trim().toLowerCase()
      return (
        (!query ||
          [r.title, r.excerpt, r.summary_zh, r.feature]
            .join(' ')
            .toLowerCase()
            .includes(query)) &&
        (featureFilter.value === 'all' || r.feature === featureFilter.value) &&
        (sentimentFilter.value === 'all' ||
          r.sentiment === sentimentFilter.value)
      )
    })
    .sort((a, b) => {
      const severity = {
        blocking: 0,
        workaround: 1,
        friction: 2,
        unknown: 3,
        none: 4,
      }
      const confidence = { high: 0, medium: 1, low: 2 }
      return (
        severity[a.barrier_severity] - severity[b.barrier_severity] ||
        confidence[a.confidence] - confidence[b.confidence] ||
        Date.parse(b.published_at) - Date.parse(a.published_at)
      )
    }),
)
const featureCounts = computed(() => {
  const counts = new Map<string, number>()
  filteredRecords.value.forEach((r) =>
    counts.set(r.feature, (counts.get(r.feature) ?? 0) + 1),
  )
  return [...counts.entries()].sort(
    ([a, countA], [b, countB]) => countB - countA || a.localeCompare(b),
  )
})
const maxFeatureCount = computed(() =>
  Math.max(1, ...featureCounts.value.map(([, n]) => n)),
)
const sentimentCounts = computed(
  () =>
    Object.fromEntries(
      sentimentKeys.map((key) => [
        key,
        filteredRecords.value.filter((r) => r.sentiment === key).length,
      ]),
    ) as Record<(typeof sentimentKeys)[number], number>,
)
const negativeCount = computed(
  () => filteredRecords.value.filter((r) => r.sentiment === 'negative').length,
)
const explicitCount = computed(
  () => filteredRecords.value.filter((r) => r.sentiment !== 'unclear').length,
)
const needsReview = computed(
  () =>
    filteredRecords.value.filter(
      (r) => r.analysis_status === 'needs_review' || r.sentiment === 'unclear',
    ).length,
)
const featureRequestCount = computed(
  () =>
    filteredRecords.value.filter((r) => r.feedback_type === 'feature_request')
      .length,
)
const negativeRate = computed(() =>
  explicitCount.value
    ? Math.round((negativeCount.value / explicitCount.value) * 100)
    : null,
)
const coverageCopy = computed(() => {
  const github = batch.value?.sources.find(
    (source) => source.source === 'github',
  )
  const so = batch.value?.sources.find(
    (source) => source.source === 'stack_overflow',
  )
  return {
    github: github?.items_included ?? 0,
    soMissing: so?.status === 'not_run',
  }
})
const dateLocale = computed(() => (locale.value === 'zh' ? 'zh-CN' : 'en'))
const featureZh: Record<string, string> = {
  agent: 'Agent 智能体',
  chat_ask: 'Chat / Ask 对话',
  customization_mcp: 'MCP 与自定义',
  cross_feature: '跨功能体验',
  plan: 'Plan 规划',
  review_undo: '审查与撤销',
  workspace_context: '工作区上下文',
  inline_completions: '行内补全',
  next_edit_suggestions: '下一步编辑建议',
  inline_quick_chat: '行内 / 快速对话',
  debug_test: '调试与测试',
  unknown: '未分类',
}
const typeZh: Record<string, string> = {
  bug_or_regression: '问题 / 回归',
  feature_request: '功能建议',
  usage_question: '使用疑问',
  praise_or_value: '认可 / 价值',
  discussion: '讨论',
  comparison: '产品比较',
  other: '其他',
}
const barrierZh: Record<string, string> = {
  blocking: '阻塞任务',
  workaround: '需绕行处理',
  friction: '增加操作负担',
  none: '无阻碍',
  unknown: '影响待确认',
}
const emotionZh: Record<string, string> = {
  frustration: '挫败',
  confusion: '困惑',
  disappointment: '失望',
  concern: '担忧',
  appreciation: '认可',
  excitement: '兴奋',
  relief: '释然',
  none: '未表达明显情绪',
}
function featureLabel(value: string) {
  return (
    (locale.value === 'zh' ? featureZh[value] : featureLabels[value]) ??
    value.replaceAll('_', ' ')
  )
}
function typeLabel(value: string) {
  return (locale.value === 'zh' ? typeZh[value] : typeLabels[value]) ?? value
}
function barrierLabel(value: string) {
  return (
    (locale.value === 'zh' ? barrierZh[value] : severityLabels[value]) ?? value
  )
}
function emotionLabel(value: string) {
  return locale.value === 'zh' ? (emotionZh[value] ?? value) : value
}
function summary(record: FeedbackRecord) {
  return locale.value === 'zh'
    ? record.summary_zh || record.excerpt
    : record.excerpt
}
const weeks = computed(() => {
  const start = Date.parse(`${batch.value?.window_start}T00:00:00Z`)
  const end = Date.parse(`${batch.value?.window_end}T23:59:59Z`)
  if (!Number.isFinite(start) || !Number.isFinite(end)) return []
  const buckets = []
  for (let day = start; day <= end; day += 7 * 86400000) {
    const until = Math.min(day + 7 * 86400000, end + 1)
    buckets.push({
      label: shortDate(new Date(day).toISOString()),
      count: filteredRecords.value.filter(
        (r) =>
          Date.parse(r.published_at) >= day &&
          Date.parse(r.published_at) < until,
      ).length,
    })
  }
  return buckets
})
const maxWeek = computed(() => Math.max(1, ...weeks.value.map((w) => w.count)))
async function reloadBatch() {
  try {
    batch.value = await $fetch<FeedbackBatch>('/api/feedback')
    await analyze()
  } catch {
    batch.value = null
  }
}

function shortDate(value: string) {
  return new Intl.DateTimeFormat(dateLocale.value, {
    month: 'short',
    day: 'numeric',
  }).format(new Date(value))
}
function labelForSentiment(value?: string) {
  const key = sentimentLabels[value ?? 'unclear'] ?? 'unclear'
  return t.value[key]
}
function confidenceLabel(value?: string) {
  return value === 'high'
    ? t.value.high
    : value === 'medium'
      ? t.value.medium
      : t.value.low
}
function clearFilters() {
  search.value = ''
  featureFilter.value = 'all'
  sentimentFilter.value = 'all'
}
async function analyze() {
  if (
    analysisState.value === 'analyzing' ||
    !batch.value ||
    !batch.value.records.length
  )
    return
  analysisState.value = 'analyzing'
  analysisError.value = ''
  try {
    const result = await $fetch<{ batch: FeedbackBatch; reused: boolean }>(
      '/api/feedback/analyze',
      { method: 'POST' },
    )
    batch.value = result.batch
    analysisState.value = 'ready'
  } catch (cause: any) {
    analysisState.value = 'error'
    analysisError.value =
      cause?.data?.statusMessage ?? cause?.statusMessage ?? t.value.error
  }
}
function openEvidence(record: FeedbackRecord) {
  selected.value = record
  nextTick(() => dialog.value?.showModal())
}
function closeEvidence() {
  dialog.value?.close()
  selected.value = null
}
watch(locale, (value) => {
  if (import.meta.client) localStorage.setItem('feedback-locale', value)
})
onMounted(() => {
  const savedLocale = localStorage.getItem('feedback-locale')
  if (savedLocale === 'zh' || savedLocale === 'en') locale.value = savedLocale
  const params = new URLSearchParams(location.search)
  search.value = params.get('q') ?? ''
  featureFilter.value = params.get('feature') ?? 'all'
  sentimentFilter.value = params.get('sentiment') ?? 'all'
  if (batch.value && batch.value.analysis_run?.status !== 'complete') analyze()
})
watch([search, featureFilter, sentimentFilter], () => {
  if (!import.meta.client) return
  const params = new URLSearchParams()
  if (search.value) params.set('q', search.value)
  if (featureFilter.value !== 'all') params.set('feature', featureFilter.value)
  if (sentimentFilter.value !== 'all')
    params.set('sentiment', sentimentFilter.value)
  history.replaceState(
    null,
    '',
    `${location.pathname}${params.size ? `?${params}` : ''}${location.hash}`,
  )
})
useHead(() => ({
  title: 'VS Code AI feedback',
  htmlAttrs: { lang: locale.value === 'zh' ? 'zh-CN' : 'en' },
}))
</script>

<template>
  <main class="feedback-shell">
    <aside class="rail">
      <a class="rail-brand" href="#overview" aria-label="VS Code AI feedback"
        ><span class="brand-mark">V</span
        ><span>VS Code<br /><em>AI feedback</em></span></a
      >
      <p class="rail-label">{{ t.nav }}</p>
      <nav class="rail-nav" :aria-label="t.nav">
        <a class="rail-link is-active" href="#overview"
          ><BarChart3 :size="16" />{{ t.overview }}</a
        >
        <a class="rail-link" href="#evidence"
          ><Layers3 :size="16" />{{ t.evidence }}</a
        >
        <a class="rail-link" href="#coverage"
          ><Database :size="16" />{{ t.coverage }}</a
        >
      </nav>
      <div class="rail-bottom">
        <div class="rail-note">
          <CircleHelp :size="16" /><span>{{ t.sampleNote }}</span>
        </div>
        <div class="rail-footer">
          <span class="status-dot" />{{ t.localDemo }} · v0.1
        </div>
      </div>
    </aside>

    <section id="overview" class="workspace">
      <header class="topbar">
        <div class="breadcrumb">
          <span>{{ t.product }}</span
          ><b>/</b><strong>VS Code AI</strong>
        </div>
        <div class="top-actions">
          <span class="model-pill"><Sparkles :size="14" />{{ t.model }}</span
          ><span class="divider" /><UiButton
            variant="ghost"
            class="min-h-11"
            aria-label="Toggle language"
            @click="locale = locale === 'zh' ? 'en' : 'zh'"
            >{{ locale === 'zh' ? 'EN' : '中'
            }}<ChevronDown data-icon="inline-end"
          /></UiButton>
        </div>
      </header>

      <UiAlert v-if="!batch" class="my-16"
        ><CircleHelp /><UiAlertTitle>{{ t.noData }}</UiAlertTitle
        ><UiAlertDescription
          >{{ t.noDataHelp
          }}<UiButton
            variant="outline"
            class="mt-4 min-h-11"
            @click="reloadBatch"
            >{{ t.reload }}</UiButton
          ></UiAlertDescription
        ></UiAlert
      >
      <template v-else>
        <section class="hero">
          <div class="hero-copy">
            <div class="batch-date">
              <b>{{ batch?.window_start }} — {{ batch?.window_end }}</b>
            </div>
            <h1>
              {{ t.headlineA }}<br /><em>{{ t.headlineB }}</em>
            </h1>
            <p class="lede">{{ t.intro }}</p>
          </div>
          <div
            class="analysis-card"
            role="status"
            aria-live="polite"
            :class="`state-${analysisState}`"
          >
            <div class="analysis-head">
              <span class="analysis-indicator" /><strong>{{
                analysisState === 'ready'
                  ? t.analyzed
                  : analysisState === 'analyzing'
                    ? t.analyzing
                    : analysisState === 'error'
                      ? t.analysisError
                      : t.pending
              }}</strong>
            </div>
            <p>
              {{
                analysisState === 'ready'
                  ? t.modelReady
                  : analysisState === 'analyzing'
                    ? t.loadingDetail
                    : analysisState === 'error'
                      ? analysisError
                      : t.waiting
              }}
            </p>
            <button
              v-if="analysisState === 'error'"
              class="retry-button"
              @click="analyze"
            >
              {{ t.retry }}<ArrowUpRight :size="14" />
            </button>
          </div>
        </section>

        <section id="coverage" class="coverage-strip">
          <div class="coverage-title">
            <Database :size="15" /><strong>{{ t.coverageTitle }}</strong>
          </div>
          <div class="source-status">
            <span class="coverage-dot" /><strong>{{ t.sourceGithub }}</strong
            ><span>{{ coverageCopy.github }} {{ t.collected }}</span>
          </div>
          <div class="source-status source-unavailable">
            <span class="empty-dot" /><strong>{{ t.sourceSo }}</strong
            ><span>{{ t.missing }}</span>
          </div>
          <div class="coverage-meta">
            <span
              >{{ t.window }}
              <b>{{ batch?.window_start }} — {{ batch?.window_end }}</b></span
            ><span
              >{{ t.sample }} <b>{{ records.length }} / 15</b></span
            ><span v-if="needsReview" class="review-chip"
              ><ArrowDownRight :size="14" />{{ needsReview }}
              {{ t.review }}</span
            >
          </div>
        </section>

        <section class="metric-grid" :aria-label="t.records">
          <article class="metric">
            <span>{{ t.records }}</span>
            <div>
              <strong>{{ filteredRecords.length }}</strong
              ><small>/ {{ records.length }}</small>
            </div>
            <p>{{ hasFilters ? t.currentFilter : t.recordsSub }}</p>
          </article>
          <article class="metric">
            <span>{{ t.negativeRate }}</span>
            <div>
              <strong
                >{{ negativeRate === null ? '—' : negativeRate
                }}<sup v-if="negativeRate !== null">%</sup></strong
              ><small v-if="negativeRate !== null"
                >{{ negativeCount }} / {{ explicitCount }}</small
              >
            </div>
            <p>{{ negativeRate === null ? t.noNegative : t.negativeSub }}</p>
          </article>
          <article class="metric">
            <span>{{ t.requests }}</span>
            <div>
              <strong>{{ featureRequestCount }}</strong
              ><small>{{ t.count }}</small>
            </div>
            <p>{{ t.requestSub }}</p>
          </article>
          <article class="metric">
            <span>{{ t.review }}</span>
            <div>
              <strong>{{ needsReview }}</strong>
            </div>
            <p>{{ t.reviewSub }}</p>
          </article>
        </section>

        <div class="insight-grid">
          <section class="panel theme-panel">
            <div class="panel-head">
              <div>
                <h2>{{ t.themeTitle }}</h2>
              </div>
              <span class="head-note"
                >{{ featureCounts.length }} {{ t.groups }}</span
              >
            </div>
            <p class="hint">{{ t.clickFilter }}</p>
            <div v-if="!featureCounts.length" class="no-chart">
              {{ t.noResults }}
            </div>
            <button
              v-for="[feature, count] in featureCounts"
              :key="feature"
              class="theme-row"
              :class="{ chosen: featureFilter === feature }"
              :aria-pressed="featureFilter === feature"
              @click="
                featureFilter = featureFilter === feature ? 'all' : feature
              "
            >
              <span class="theme-name">{{ featureLabel(feature) }}</span
              ><span class="theme-track"
                ><span
                  :style="{
                    width: `${Math.max((count / maxFeatureCount) * 100, 8)}%`,
                  }" /></span
              ><strong>{{ count }}</strong
              ><ArrowUpRight :size="14" />
            </button>
          </section>
          <section class="panel sentiment-panel">
            <div class="panel-head">
              <div>
                <h2>{{ t.sentimentTitle }}</h2>
                <p class="hint">{{ t.sentimentSub }}</p>
              </div>
              <span class="ai-badge"><Sparkles :size="13" />AI</span>
            </div>
            <div class="sentiment-total">
              <strong>{{ filteredRecords.length }}</strong
              ><span>{{ t.recordCount }}</span>
            </div>
            <div class="sentiment-bars">
              <div
                v-for="sentiment in sentimentKeys"
                :key="sentiment"
                class="sentiment-line"
              >
                <span class="sentiment-label"
                  ><i :class="`dot-${sentiment}`" />{{ t[sentiment] }}</span
                ><span class="sentiment-track"
                  ><i
                    :class="`fill-${sentiment}`"
                    :style="{
                      width: `${filteredRecords.length ? (sentimentCounts[sentiment] / filteredRecords.length) * 100 : 0}%`,
                    }" /></span
                ><strong>{{ sentimentCounts[sentiment] }}</strong>
              </div>
            </div>
            <div class="panel-caveat">
              <CircleHelp :size="14" />{{ t.caveat }}
            </div>
          </section>
        </div>

        <section class="timeline panel" :aria-label="t.trend">
          <div>
            <h2>{{ t.trend }}</h2>
            <p>{{ t.trendNote }}</p>
          </div>
          <div class="week-chart">
            <div v-for="week in weeks" :key="week.label" class="week">
              <strong>{{ week.count }}</strong
              ><span class="week-bar"
                ><i
                  :style="{
                    height: `${(week.count / maxWeek) * 38}px`,
                  }" /></span
              ><small>{{ week.label }}</small>
            </div>
          </div>
        </section>

        <section id="evidence" class="panel evidence-panel">
          <div class="evidence-head">
            <div>
              <h2>
                {{ t.queueTitle
                }}<span class="record-total">{{ filteredRecords.length }}</span>
              </h2>
            </div>
            <UiButton
              variant="outline"
              class="min-h-11"
              :aria-expanded="filtersOpen"
              @click="filtersOpen = !filtersOpen"
              ><Filter data-icon="inline-start" />{{ t.filters }}</UiButton
            >
          </div>
          <div v-show="filtersOpen" class="filter-row">
            <label class="search-box"
              ><Search :size="16" /><input
                v-model="search"
                :aria-label="t.search"
                type="search"
                :placeholder="t.search" /></label
            ><label class="select-wrap"
              ><span class="sr-only">{{ t.filterFeature }}</span
              ><select v-model="featureFilter">
                <option value="all">{{ t.allFeatures }}</option>
                <option
                  v-for="feature in availableFeatures"
                  :key="feature"
                  :value="feature"
                >
                  {{ featureLabel(feature) }}
                </option></select
              ><ChevronDown :size="15" /></label
            ><label class="select-wrap"
              ><span class="sr-only">{{ t.filterSentiment }}</span
              ><select v-model="sentimentFilter">
                <option value="all">{{ t.allSentiments }}</option>
                <option v-for="key in sentimentKeys" :key="key" :value="key">
                  {{ t[key] }}
                </option></select
              ><ChevronDown :size="15" /></label
            ><button
              v-if="
                search || featureFilter !== 'all' || sentimentFilter !== 'all'
              "
              class="clear-button"
              @click="clearFilters"
            >
              {{ t.clear }}
            </button>
          </div>
          <p class="sort-hint">{{ t.priority }}: {{ t.sortHint }}</p>
          <div class="table-heading">
            <span>{{ t.feedback }}</span
            ><span>{{ t.feature }}</span
            ><span>{{ t.result }}</span>
          </div>
          <UiEmpty v-if="!filteredRecords.length"
            ><UiEmptyHeader
              ><UiEmptyMedia variant="icon"><Search /></UiEmptyMedia
              ><UiEmptyTitle>{{ t.noResults }}</UiEmptyTitle></UiEmptyHeader
            ><UiEmptyContent
              ><UiButton
                variant="outline"
                class="min-h-11"
                @click="clearFilters"
                >{{ t.clear }}</UiButton
              ></UiEmptyContent
            ></UiEmpty
          ><button
            v-for="record in filteredRecords"
            :key="record.record_id"
            class="evidence-row"
            :aria-label="`${t.openDetail}: ${record.title}`"
            @click="openEvidence(record)"
          >
            <div class="feedback-cell">
              <span class="mood-mark" :class="`mood-${record.sentiment}`" />
              <div>
                <strong>{{ record.title }}</strong>
                <p>{{ summary(record) }}</p>
                <small
                  >{{ record.source === 'github' ? t.issue : t.sourceSo }} ·
                  {{ shortDate(record.published_at) }}</small
                >
              </div>
            </div>
            <div class="feature-cell">
              <UiBadge variant="outline">{{
                featureLabel(record.feature)
              }}</UiBadge
              ><small>{{ typeLabel(record.feedback_type) }}</small>
            </div>
            <div class="result-cell">
              <div class="classification-cell">
                <span>{{ labelForSentiment(record.sentiment) }}</span
                ><small
                  >{{ t.confidence }} ·
                  {{ confidenceLabel(record.confidence) }}</small
                >
              </div>
              <ArrowUpRight :size="16" />
            </div>
          </button>
        </section>
      </template>
    </section>

    <dialog
      ref="dialog"
      class="detail-dialog"
      aria-labelledby="feedback-detail-title"
      @click.self="closeEvidence"
      @close="selected = null"
    >
      <template v-if="selected"
        ><div class="dialog-head">
          <span class="section-label">{{ t.detail }}</span
          ><UiButton
            variant="ghost"
            size="icon"
            class="size-11"
            :aria-label="t.close"
            @click="closeEvidence"
            ><X
          /></UiButton>
        </div>
        <div class="dialog-source">
          <span class="feature-tag">{{
            selected.source === 'github' ? t.sourceGithub : t.sourceSo
          }}</span
          ><span>{{ shortDate(selected.published_at) }}</span>
        </div>
        <h2 id="feedback-detail-title">{{ selected.title }}</h2>
        <p class="dialog-summary">{{ summary(selected) }}</p>
        <section class="dialog-section">
          <h3>{{ t.classification }}</h3>
          <div class="dialog-tags">
            <span class="sentiment-tag" :class="`tag-${selected.sentiment}`">{{
              labelForSentiment(selected.sentiment)
            }}</span
            ><span class="detail-tag">{{
              emotionLabel(selected.emotion ?? 'none')
            }}</span
            ><span class="detail-tag"
              >{{ confidenceLabel(selected.confidence) }} ·
              {{ t.confidence }}</span
            >
          </div>
        </section>
        <section class="dialog-section">
          <h3>{{ t.evidenceLabel }}</h3>
          <blockquote>
            {{
              selected.sentiment_evidence ||
              selected.evidence_excerpt ||
              selected.excerpt
            }}
          </blockquote>
        </section>
        <section class="dialog-section">
          <h3>{{ t.originalText }}</h3>
          <blockquote>{{ selected.excerpt }}</blockquote>
        </section>
        <dl class="detail-grid">
          <div>
            <dt>{{ t.feature }}</dt>
            <dd>{{ featureLabel(selected.feature) }}</dd>
          </div>
          <div>
            <dt>{{ t.type }}</dt>
            <dd>{{ typeLabel(selected.feedback_type) }}</dd>
          </div>
          <div>
            <dt>{{ t.barrier }}</dt>
            <dd>{{ barrierLabel(selected.barrier_severity) }}</dd>
          </div>
        </dl>
        <section v-if="selected.environment" class="dialog-section">
          <h3>{{ t.environment }}</h3>
          <p>
            {{
              typeof selected.environment === 'string'
                ? selected.environment
                : Object.entries(selected.environment)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join(' · ')
            }}
          </p>
        </section>
        <a
          class="source-link"
          :href="selected.url"
          target="_blank"
          rel="noreferrer noopener"
          >{{ t.original }}<ExternalLink :size="16" /></a
      ></template>
    </dialog>
  </main>
</template>

<style>
.feedback-shell {
  --ink: var(--foreground);
  --sub: var(--muted-foreground);
  --faint: var(--muted-foreground);
  --line: var(--border);
  --paper: var(--card);
  --wash: var(--muted);
  --field: var(--background);
  min-height: 100vh;
  background: var(--background);
  color: var(--ink);
  font-family: 'Geist Variable', sans-serif;
  font-size: 14px;
  line-height: 1.5;
}
.rail {
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 2;
  display: flex;
  width: 236px;
  flex-direction: column;
  border-right: 1px solid var(--border);
  background: var(--card);
  padding: 27px 16px 20px;
}
.rail-brand {
  display: flex;
  align-items: center;
  gap: 11px;
  margin: 0 5px 48px;
  color: var(--ink);
  font-size: 14px;
  font-weight: 650;
  line-height: 1.25;
  text-decoration: none;
}
.rail-brand em {
  color: var(--muted-foreground);
  font-style: normal;
  font-weight: 450;
}
.brand-mark {
  display: grid;
  width: 35px;
  height: 35px;
  place-items: center;
  border-radius: 9px;
  background: var(--primary);
  color: var(--primary-foreground);
  font-size: 19px;
  font-weight: 550;
}
.rail-label,
.section-label {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.11em;
}
.rail-label {
  padding: 0 10px 10px;
}
.rail-nav {
  display: grid;
  gap: 5px;
}
.rail-link {
  display: flex;
  min-height: 44px;
  align-items: center;
  gap: 11px;
  border-radius: 7px;
  padding: 0 11px;
  color: var(--muted-foreground);
  font-size: 13px;
  text-decoration: none;
}
.rail-link:hover {
  background: var(--muted);
  color: var(--foreground);
}
.rail-link.is-active {
  background: var(--muted);
  color: var(--foreground);
  font-weight: 600;
}
.nav-square {
  width: 16px;
  text-align: center;
  font-size: 17px;
}
.rail-bottom {
  margin-top: auto;
}
.rail-note {
  display: flex;
  gap: 9px;
  border: 1px solid var(--border);
  border-radius: 9px;
  padding: 12px 10px;
  color: var(--muted-foreground);
  font-size: 12px;
  line-height: 1.5;
}
.rail-note svg {
  flex: none;
  margin-top: 1px;
  color: var(--muted-foreground);
}
.rail-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 18px 4px 0;
  color: var(--muted-foreground);
  font-size: 12px;
}
.status-dot,
.coverage-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--muted-foreground);
}
.workspace {
  max-width: 1500px;
  margin-left: 236px;
  padding: 0 46px 70px;
}
.topbar {
  display: flex;
  height: 66px;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
}
.breadcrumb,
.top-actions {
  display: flex;
  align-items: center;
  gap: 11px;
}
.breadcrumb {
  color: var(--muted-foreground);
  font-size: 12px;
}
.breadcrumb b {
  color: var(--border);
  font-weight: 400;
}
.breadcrumb strong {
  color: var(--foreground);
  font-weight: 550;
}
.top-actions {
  gap: 13px;
}
.model-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 5px 9px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.model-pill svg {
  color: var(--foreground);
}
.divider {
  height: 17px;
  border-left: 1px solid var(--border);
}
.locale-toggle {
  display: flex;
  min-width: 52px;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border: 0;
  background: transparent;
  color: var(--muted-foreground);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.hero {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 35px;
  padding: 39px 0 27px;
}
.hero-copy {
  max-width: 690px;
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.105em;
}
.eyebrow > span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--muted-foreground);
}
.eyebrow b {
  margin-left: 5px;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 450;
  letter-spacing: 0;
}
.hero h1 {
  margin: 14px 0 10px;
  font-size: 32px;
  font-weight: 520;
  letter-spacing: -0.03em;
  line-height: 1.13;
}
.hero h1 em {
  color: var(--muted-foreground);
  font-style: normal;
}
.lede {
  max-width: 580px;
  margin: 0;
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1.75;
}
.analysis-card {
  width: 235px;
  flex: none;
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--card);
  padding: 14px 15px;
}
.analysis-head {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
}
.analysis-indicator {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--muted-foreground);
}
.state-ready .analysis-indicator {
  background: var(--muted-foreground);
}
.state-analyzing .analysis-indicator {
  background: var(--muted-foreground);
  animation: pulse 1.3s ease-in-out infinite;
}
.analysis-card p {
  margin: 7px 0 0 15px;
  color: var(--muted-foreground);
  font-size: 12px;
  line-height: 1.55;
}
.retry-button {
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 8px 0 0 13px;
  border: 0;
  background: none;
  color: var(--foreground);
  font: inherit;
  font-size: 12px;
  text-decoration: underline;
  cursor: pointer;
}
@keyframes pulse {
  50% {
    opacity: 0.35;
  }
}
.coverage-strip {
  display: flex;
  min-height: 60px;
  align-items: center;
  gap: 22px;
  border-block: 1px solid var(--border);
}
.coverage-title,
.source-status {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}
.coverage-title {
  font-size: 12px;
}
.coverage-icon {
  color: var(--muted-foreground);
  font-size: 15px;
}
.source-status {
  color: var(--muted-foreground);
  font-size: 12px;
}
.source-status strong {
  color: var(--foreground);
  font-size: 12px;
  font-weight: 600;
}
.source-status > span:last-child {
  padding-left: 1px;
}
.coverage-dot {
  width: 6px;
  height: 6px;
}
.empty-dot {
  width: 6px;
  height: 6px;
  border: 1px solid var(--muted-foreground);
  border-radius: 50%;
}
.coverage-meta {
  display: flex;
  align-items: center;
  gap: 17px;
  margin-left: auto;
  color: var(--muted-foreground);
  font-size: 12px;
  white-space: nowrap;
}
.coverage-meta b {
  margin-left: 4px;
  color: var(--foreground);
  font-weight: 550;
}
.review-chip {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--muted-foreground);
}
.metric-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 17px 0;
}
.metric {
  min-height: 112px;
  border: 1px solid var(--border);
  border-radius: 9px;
  background: var(--card);
  padding: 14px 15px;
}
.metric > span {
  color: var(--muted-foreground);
  font-size: 12px;
}
.metric > div {
  display: flex;
  align-items: baseline;
  gap: 5px;
  margin-top: 5px;
}
.metric > div > strong {
  font-size: 29px;
  font-weight: 530;
  letter-spacing: -0.03em;
  line-height: 1.2;
}
.metric sup {
  font-size: 15px;
}
.metric > div > small {
  color: var(--muted-foreground);
  font-size: 12px;
}
.metric > p {
  margin: 6px 0 0;
  color: var(--muted-foreground);
  font-size: 12px;
}
.insight-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.12fr) minmax(320px, 0.88fr);
  gap: 13px;
}
.panel {
  border: 1px solid var(--border);
  border-radius: 10px;
  background: var(--card);
}
.theme-panel,
.sentiment-panel {
  min-height: 320px;
  padding: 17px 18px 14px;
}
.panel-head,
.evidence-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.panel-head h2,
.evidence-head h2 {
  margin: 4px 0 0;
  font-size: 16px;
  font-weight: 580;
  letter-spacing: -0.025em;
}
.head-note {
  padding-top: 15px;
  color: var(--muted-foreground);
  font-size: 12px;
  white-space: nowrap;
}
.hint {
  margin: 6px 0 8px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.theme-row {
  display: grid;
  width: 100%;
  min-height: 44px;
  grid-template-columns: minmax(112px, 1fr) minmax(45px, 1.1fr) 22px 12px;
  align-items: center;
  gap: 9px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  padding: 2px 4px;
  color: var(--muted-foreground);
  text-align: left;
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.theme-row:hover,
.theme-row.chosen {
  background: var(--muted);
  color: var(--foreground);
}
.theme-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.theme-track,
.sentiment-track {
  height: 4px;
  overflow: hidden;
  border-radius: 99px;
  background: var(--muted);
}
.theme-track > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--muted-foreground);
}
.theme-row strong {
  text-align: right;
  font-size: 12px;
  font-weight: 600;
}
.theme-chevron {
  color: var(--muted-foreground);
  text-align: center;
}
.no-chart {
  padding: 20px 0;
  color: var(--muted-foreground);
  font-size: 12px;
}
.sentiment-panel .panel-head h2 {
  font-size: 13px;
  font-weight: 450;
  color: var(--muted-foreground);
}
.ai-badge {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 10px;
  border: 1px solid var(--border);
  border-radius: 99px;
  padding: 3px 7px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.sentiment-total {
  display: flex;
  align-items: baseline;
  gap: 7px;
  margin-top: 13px;
}
.sentiment-total strong {
  font-size: 27px;
  font-weight: 540;
  letter-spacing: -0.04em;
}
.sentiment-total span {
  color: var(--muted-foreground);
  font-size: 12px;
}
.sentiment-bars {
  display: grid;
  gap: 9px;
  margin-top: 8px;
}
.sentiment-line {
  display: grid;
  grid-template-columns: 82px minmax(30px, 1fr) 18px;
  align-items: center;
  gap: 9px;
}
.sentiment-label {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.sentiment-label i,
.confidence-tag i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--muted-foreground);
}
.dot-positive,
.fill-positive {
  background: var(--muted-foreground) !important;
}
.dot-negative,
.fill-negative {
  background: var(--foreground) !important;
}
.dot-mixed,
.fill-mixed {
  background: var(--muted-foreground) !important;
}
.dot-neutral,
.fill-neutral {
  background: var(--border) !important;
}
.dot-unclear,
.fill-unclear {
  background: var(--border) !important;
}
.sentiment-track {
  height: 5px;
}
.sentiment-track i {
  display: block;
  height: 100%;
  border-radius: inherit;
}
.sentiment-line > strong {
  text-align: right;
  font-size: 12px;
  font-weight: 600;
}
.panel-caveat {
  display: flex;
  gap: 6px;
  margin-top: 12px;
  border-top: 1px solid var(--muted);
  padding-top: 9px;
  color: var(--muted-foreground);
  font-size: 12px;
  line-height: 1.45;
}
.panel-caveat svg {
  flex: none;
  color: var(--muted-foreground);
}
.evidence-panel {
  margin-top: 13px;
  overflow: hidden;
}
.evidence-head {
  align-items: center;
  padding: 17px 18px 14px;
}
.record-total {
  display: inline-grid;
  min-width: 22px;
  height: 20px;
  place-items: center;
  margin-left: 7px;
  border-radius: 5px;
  background: var(--muted);
  color: var(--muted-foreground);
  font-size: 12px;
  vertical-align: 2px;
}
.filter-button {
  display: flex;
  min-height: 44px;
  align-items: center;
  gap: 7px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--card);
  padding: 0 11px;
  color: var(--muted-foreground);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.filter-button:hover,
.filter-button[aria-expanded='true'] {
  background: var(--muted);
}
.filter-row {
  display: flex;
  align-items: center;
  gap: 8px;
  border-top: 1px solid var(--muted);
  padding: 10px 18px;
}
.search-box,
.select-wrap {
  display: flex;
  height: 44px;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: var(--card);
  padding: 0 10px;
  color: var(--muted-foreground);
}
.search-box {
  flex: 1;
}
.search-box input {
  width: 100%;
  min-width: 0;
  border: 0;
  outline: none;
  color: var(--foreground);
  font: inherit;
  font-size: 12px;
}
.search-box input::placeholder {
  color: var(--muted-foreground);
}
.select-wrap {
  position: relative;
  min-width: 145px;
}
.select-wrap select {
  width: 100%;
  appearance: none;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--muted-foreground);
  font: inherit;
  font-size: 12px;
}
.select-wrap svg {
  pointer-events: none;
  flex: none;
}
.clear-button {
  min-height: 44px;
  border: 0;
  background: transparent;
  color: var(--muted-foreground);
  font: inherit;
  font-size: 12px;
  text-decoration: underline;
  cursor: pointer;
}
.table-heading {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 180px 130px;
  gap: 20px;
  border-top: 1px solid var(--muted);
  border-bottom: 1px solid var(--muted);
  background: var(--background);
  padding: 8px 18px;
  color: var(--muted-foreground);
  font-size: 12px;
  letter-spacing: 0.02em;
}
.evidence-row {
  display: grid;
  width: 100%;
  grid-template-columns: minmax(0, 1fr) 180px 130px;
  align-items: center;
  gap: 20px;
  border: 0;
  border-bottom: 1px solid var(--muted);
  background: var(--card);
  padding: 12px 18px;
  color: inherit;
  text-align: left;
  font: inherit;
  cursor: pointer;
}
.evidence-row:last-child {
  border-bottom: 0;
}
.evidence-row:hover,
.evidence-row:focus-visible {
  background: var(--background);
}
.feedback-cell {
  display: flex;
  min-width: 0;
  align-items: flex-start;
  gap: 11px;
}
.mood-mark {
  width: 7px;
  height: 7px;
  flex: none;
  margin-top: 7px;
  border-radius: 50%;
  background: var(--muted-foreground);
}
.mood-negative {
  background: var(--foreground);
}
.mood-positive {
  background: var(--muted-foreground);
}
.mood-unclear {
  background: var(--border);
}
.feedback-cell > div {
  min-width: 0;
}
.feedback-cell strong {
  display: block;
  overflow: hidden;
  color: var(--foreground);
  font-size: 12px;
  font-weight: 580;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.feedback-cell p {
  display: -webkit-box;
  overflow: hidden;
  margin: 3px 0;
  color: var(--muted-foreground);
  font-size: 12px;
  line-height: 1.45;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.feedback-cell small,
.feature-cell small {
  color: var(--muted-foreground);
  font-size: 12px;
}
.feature-cell {
  display: grid;
  justify-items: start;
  gap: 5px;
}
.feature-tag {
  display: inline-flex;
  max-width: 100%;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: 5px;
  padding: 3px 6px;
  color: var(--muted-foreground);
  font-size: 12px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.result-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: var(--muted-foreground);
}
.confidence-tag {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-radius: 99px;
  background: var(--muted);
  padding: 4px 6px;
  color: var(--muted-foreground);
  font-size: 12px;
  white-space: nowrap;
}
.confidence-low {
  color: var(--muted-foreground);
}
.confidence-low i {
  background: var(--muted-foreground);
}
.empty-row {
  display: flex;
  min-height: 95px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.state-panel {
  display: flex;
  max-width: 570px;
  align-items: flex-start;
  gap: 14px;
  margin: 110px auto;
  border: 1px solid var(--border);
  border-radius: 11px;
  background: var(--card);
  padding: 22px;
}
.state-icon {
  display: grid;
  width: 34px;
  height: 34px;
  flex: none;
  place-items: center;
  border-radius: 8px;
  background: var(--muted);
  color: var(--muted-foreground);
}
.state-panel h2 {
  margin: 1px 0 4px;
  font-size: 16px;
  font-weight: 600;
}
.state-panel p {
  margin: 0;
  color: var(--muted-foreground);
  font-size: 12px;
  line-height: 1.6;
}
.detail-dialog {
  width: min(580px, calc(100vw - 28px));
  max-height: calc(100dvh - 32px);
  overflow: auto;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--card);
  padding: 22px;
  color: var(--foreground);
  box-shadow: 0 12px 36px color-mix(in srgb, var(--foreground) 12%, transparent);
}
.detail-dialog::backdrop {
  background: color-mix(in srgb, var(--foreground) 40%, transparent);
}
.dialog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.close-button {
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: var(--card);
  color: var(--muted-foreground);
  cursor: pointer;
}
.dialog-source {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 18px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.detail-dialog h2 {
  margin: 13px 0 8px;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.35;
}
.dialog-summary {
  color: var(--muted-foreground);
  font-size: 13px;
  line-height: 1.7;
}
.dialog-section {
  margin-top: 20px;
}
.dialog-section h3,
.detail-grid dt {
  margin: 0 0 8px;
  color: var(--muted-foreground);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.dialog-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.sentiment-tag,
.detail-tag {
  border: 1px solid var(--border);
  border-radius: 99px;
  padding: 4px 8px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.tag-negative {
  border-color: var(--border);
  background: var(--muted);
  color: var(--foreground);
}
.detail-dialog blockquote {
  margin: 0;
  border-left: 2px solid var(--muted-foreground);
  background: var(--background);
  padding: 10px 12px;
  color: var(--muted-foreground);
  font-size: 12px;
  line-height: 1.65;
}
.detail-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 21px 0 0;
  border-top: 1px solid var(--muted);
  padding-top: 15px;
}
.detail-grid > div {
  min-width: 0;
}
.detail-grid dt {
  margin-bottom: 4px;
}
.detail-grid dd {
  margin: 0;
  color: var(--foreground);
  font-size: 12px;
}
.dialog-section > p {
  color: var(--muted-foreground);
  font-size: 12px;
}
.source-link {
  display: flex;
  min-height: 46px;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-top: 24px;
  border-radius: 7px;
  background: var(--foreground);
  padding: 0 14px;
  color: var(--card);
  font-size: 12px;
  text-decoration: none;
}
.source-link:hover {
  background: var(--foreground);
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
}
@media (min-width: 1600px) {
  .workspace {
    margin-right: auto;
    padding-inline: 58px;
  }
  .hero {
    padding-top: 48px;
  }
  .metric-grid {
    padding-block: 20px;
  }
  .theme-panel,
  .sentiment-panel {
    padding: 20px 22px;
  }
}
@media (max-width: 1120px) {
  .workspace {
    padding-inline: 28px;
  }
  .rail {
    width: 210px;
  }
  .workspace {
    margin-left: 210px;
  }
  .coverage-strip {
    flex-wrap: wrap;
    gap: 12px;
    padding-block: 12px;
  }
  .coverage-meta {
    flex-basis: 100%;
    justify-content: flex-start;
    margin-left: 24px;
  }
  .insight-grid {
    grid-template-columns: 1fr 1fr;
  }
  .table-heading,
  .evidence-row {
    grid-template-columns: minmax(0, 1fr) 145px 125px;
    gap: 12px;
  }
}
@media (max-width: 760px) {
  .rail {
    position: sticky;
    inset: 0 0 auto;
    z-index: 5;
    width: auto;
    height: 56px;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    border-right: 0;
    border-bottom: 1px solid var(--border);
    padding: 0 15px;
  }
  .rail-brand {
    gap: 8px;
    margin: 0;
    font-size: 12px;
  }
  .brand-mark {
    width: 30px;
    height: 30px;
    border-radius: 7px;
    font-size: 16px;
  }
  .rail-label,
  .rail-nav,
  .rail-bottom {
    display: none;
  }
  .workspace {
    margin: 0;
    padding: 0 16px 38px;
  }
  .topbar {
    height: 50px;
  }
  .breadcrumb {
    gap: 7px;
    font-size: 12px;
  }
  .top-actions {
    gap: 8px;
  }
  .model-pill {
    gap: 4px;
    padding: 4px 6px;
    font-size: 12px;
  }
  .divider {
    height: 14px;
  }
  .locale-toggle {
    min-width: 42px;
    min-height: 44px;
  }
  .hero {
    display: block;
    padding: 25px 0 17px;
  }
  .eyebrow {
    flex-wrap: wrap;
    font-size: 12px;
  }
  .eyebrow b {
    flex-basis: 100%;
    margin: 1px 0 0 15px;
  }
  .hero h1 {
    margin: 12px 0 8px;
    font-size: 31px;
  }
  .lede {
    font-size: 12px;
  }
  .analysis-card {
    width: 100%;
    margin-top: 15px;
    padding: 11px 13px;
  }
  .analysis-card p {
    margin-top: 4px;
  }
  .coverage-strip {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px 8px;
    padding: 12px 0;
  }
  .coverage-title {
    grid-column: 1/-1;
  }
  .source-status {
    gap: 5px;
    font-size: 12px;
  }
  .source-status strong {
    font-size: 12px;
  }
  .source-status > span:last-child {
    font-size: 12px;
  }
  .coverage-meta {
    flex-wrap: wrap;
    gap: 11px;
    grid-column: 1/-1;
    margin: 2px 0 0;
  }
  .coverage-meta span {
    font-size: 12px;
  }
  .metric-grid {
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    padding: 12px 0;
  }
  .metric {
    min-height: 94px;
    padding: 10px 11px;
  }
  .metric > span {
    font-size: 12px;
  }
  .metric > div > strong {
    font-size: 25px;
  }
  .metric > p {
    font-size: 12px;
  }
  .insight-grid {
    grid-template-columns: 1fr;
    gap: 9px;
  }
  .theme-panel,
  .sentiment-panel {
    min-height: 0;
    padding: 14px;
  }
  .panel-head h2,
  .evidence-head h2 {
    font-size: 14px;
  }
  .theme-row {
    grid-template-columns: minmax(105px, 1fr) minmax(40px, 1fr) 18px 10px;
    min-height: 44px;
    gap: 6px;
    font-size: 12px;
  }
  .sentiment-panel .panel-head h2 {
    font-size: 12px;
  }
  .sentiment-bars {
    gap: 8px;
  }
  .evidence-panel {
    margin-top: 9px;
  }
  .evidence-head {
    padding: 13px;
  }
  .evidence-head h2 {
    max-width: 235px;
    line-height: 1.4;
  }
  .filter-button {
    min-height: 44px;
    padding-inline: 9px;
    font-size: 12px;
  }
  .filter-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    padding: 10px 12px;
  }
  .search-box {
    grid-column: 1/-1;
  }
  .select-wrap {
    min-width: 0;
  }
  .clear-button {
    min-height: 44px;
  }
  .table-heading {
    display: none;
  }
  .evidence-row {
    grid-template-columns: minmax(0, 1fr) 22px;
    gap: 5px;
    padding: 12px;
  }
  .feedback-cell {
    gap: 8px;
  }
  .feedback-cell strong {
    font-size: 12px;
    white-space: normal;
    line-height: 1.45;
  }
  .feedback-cell p {
    font-size: 12px;
  }
  .feature-cell {
    grid-column: 1;
    grid-row: 2;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 7px;
    margin-left: 15px;
  }
  .feature-cell small {
    font-size: 12px;
  }
  .result-cell {
    grid-column: 2;
    grid-row: 1;
    align-self: start;
    justify-content: flex-end;
  }
  .result-cell > svg {
    display: none;
  }
  .confidence-tag {
    padding: 3px 5px;
    font-size: 12px;
  }
  .detail-dialog {
    padding: 16px;
  }
  .detail-dialog h2 {
    font-size: 17px;
  }
  .detail-grid {
    gap: 7px;
  }
  .detail-grid dd {
    font-size: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .state-analyzing .analysis-indicator {
    animation: none;
  }
}
.batch-date {
  color: var(--muted-foreground);
  font-size: 12px;
}
.batch-date b {
  font-weight: 450;
}
.classification-cell {
  display: grid;
  gap: 3px;
  font-size: 12px;
  color: var(--foreground);
}
.classification-cell small {
  font-size: 11px;
  color: var(--muted-foreground);
}
.sort-hint {
  margin: 0;
  border-top: 1px solid var(--border);
  padding: 9px 18px;
  color: var(--muted-foreground);
  font-size: 12px;
}
.timeline {
  display: flex;
  align-items: center;
  gap: 25px;
  margin-top: 13px;
  padding: 14px 18px;
}
.timeline h2 {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
}
.timeline p {
  margin: 5px 0 0;
  color: var(--muted-foreground);
  font-size: 12px;
}
.week-chart {
  display: flex;
  flex: 1;
  align-items: end;
  justify-content: space-around;
  gap: 12px;
}
.week {
  display: grid;
  flex: 1;
  gap: 3px;
  text-align: center;
  font-size: 11px;
}
.week strong {
  font-weight: 550;
}
.week-bar {
  display: flex;
  height: 38px;
  align-items: flex-end;
  justify-content: center;
}
.week-bar i {
  display: block;
  width: 65%;
  max-width: 50px;
  border-radius: 3px 3px 0 0;
  background: var(--muted-foreground);
}
.week small {
  color: var(--muted-foreground);
  font-size: 11px;
}
.feedback-shell :is(button, a, input, select):focus-visible {
  outline: 2px solid var(--foreground);
  outline-offset: 3px;
}
.search-box:focus-within,
.select-wrap:focus-within {
  outline: 2px solid var(--foreground);
  outline-offset: 2px;
}
.feedback-cell strong {
  font-size: 13px;
  white-space: normal;
  line-height: 1.5;
}
.feedback-cell p {
  font-size: 12px;
}
.coverage-strip {
  flex-wrap: wrap;
  gap: 14px;
  padding-block: 12px;
}
.coverage-meta {
  flex-wrap: wrap;
  white-space: normal;
}
.hero {
  align-items: center;
}
.analysis-card {
  overflow-wrap: anywhere;
}
.evidence-head h2,
.panel-head h2 {
  margin-top: 0;
}
.table-heading {
  font-size: 12px;
}
.detail-dialog {
  margin: auto;
}
.theme-panel .hint {
  margin-bottom: 12px;
}
.insight-grid {
  align-items: stretch;
}
.feature-cell [data-slot='badge'] {
  white-space: normal;
}
.dialog-section blockquote,
.dialog-summary,
.detail-grid dd {
  overflow-wrap: anywhere;
}
@media (max-width: 760px) {
  .hero h1 {
    font-size: 28px;
  }
  .timeline {
    align-items: stretch;
    flex-direction: column;
    gap: 14px;
  }
  .week-chart {
    gap: 6px;
  }
  .week small {
    font-size: 10px;
  }
  .coverage-strip {
    display: flex;
    gap: 11px 15px;
  }
  .coverage-title,
  .coverage-meta {
    flex-basis: 100%;
  }
  .evidence-row {
    grid-template-columns: minmax(0, 1fr);
  }
  .result-cell {
    grid-column: 1;
    grid-row: 3;
    margin-left: 15px;
    justify-content: flex-start;
  }
  .classification-cell {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .classification-cell small {
    font-size: 11px;
  }
  .feedback-cell p {
    font-size: 12px;
  }
  .feature-cell {
    grid-row: 2;
  }
  .table-heading {
    display: none;
  }
  .theme-row {
    font-size: 12px;
  }
  .filter-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .hero-copy,
  .insight-grid > *,
  .filter-row > * {
    min-width: 0;
  }
  .model-pill {
    display: none;
  }
  .metric > p {
    font-size: 11px;
  }
  .metric > span {
    font-size: 12px;
  }
  .source-status,
  .source-status strong,
  .source-status > span:last-child,
  .coverage-meta span {
    font-size: 12px;
  }
  .rail {
    height: 56px;
  }
  .rail-brand {
    font-size: 12px;
  }
  .brand-mark {
    color: var(--primary-foreground);
  }
}
</style>
