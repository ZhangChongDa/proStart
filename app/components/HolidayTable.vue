<script setup lang="ts">
import { AlertCircle, RefreshCw } from '@lucide/vue'
import type { HolidaySnapshotData } from '~~/shared/holiday-snapshot'

const chinese = useState<boolean>('preview-zh')
const text = computed(() => chinese.value ? {
  title: '中国 2027 节日', all: '全部', national: '全国性节日', observance: '纪念日', season: '节气',
  filter: '按节日类型筛选', refresh: '刷新', loading: '正在读取节日数据…',
  date: '日期', name: '节日名称', type: '类型', records: '条记录', partial: '部分收录',
  caption: '中国 2027 年节日，按日期升序排列，每个节日一行。',
  coverage: '此快照包含全国性节日、纪念日和节气，属于部分收录，不代表完整的官方放假安排。',
  source: '数据来源', retrieved: '采集日期', unavailable: '暂时无法显示节日',
  failed: '数据库读取失败，请重试。', missing: '还没有找到这个国家和年份的数据，请稍后重试。',
  retry: '重试', empty: '没有符合条件的节日', emptyHint: '尝试选择其他类型，或刷新数据。',
} : {
  title: 'China 2027 holidays', all: 'All', national: 'National holidays', observance: 'Observances', season: 'Seasons',
  filter: 'Filter by holiday type', refresh: 'Refresh', loading: 'Loading holidays…',
  date: 'Date', name: 'Holiday', type: 'Type', records: 'records', partial: 'Partial coverage',
  caption: 'China 2027 holidays in date order, with one holiday per row.',
  coverage: 'This partial snapshot includes national holidays, observances and seasons. It is not a complete official public holiday schedule.',
  source: 'Source', retrieved: 'Retrieved', unavailable: 'Holidays are unavailable',
  failed: 'The database could not be read. Please try again.', missing: 'No snapshot was found for this country and year. Please try again later.',
  retry: 'Try again', empty: 'No matching holidays', emptyHint: 'Choose another type or refresh the data.',
})

const { data, status, error, refresh } = await useFetch<HolidaySnapshotData>('/api/holidays', {
  query: { country: 'CN', year: 2027 },
  timeout: 15_000,
})
const selectedType = ref('ALL')
const options = computed(() => [
  { value: 'ALL', label: text.value.all },
  { value: 'NATIONAL_HOLIDAY', label: text.value.national },
  { value: 'OBSERVANCE', label: text.value.observance },
  { value: 'SEASON', label: text.value.season },
])
const rows = computed(() => (data.value?.holidays ?? []).filter(row => selectedType.value === 'ALL' || row.calendarType === selectedType.value))
const typeLabels = computed(() => ({
  NATIONAL_HOLIDAY: text.value.national,
  OBSERVANCE: text.value.observance,
  SEASON: text.value.season,
}))

function selectType(value: unknown) {
  if (typeof value === 'string' && options.value.some(option => option.value === value)) selectedType.value = value
}
</script>

<template>
  <section class="flex w-full min-w-0 max-w-4xl flex-col gap-6" aria-labelledby="holidays-heading" :aria-busy="status === 'pending'">
    <header class="flex flex-wrap items-start justify-between gap-4">
      <div class="flex flex-col gap-2">
        <h2 id="holidays-heading" class="text-2xl font-semibold tracking-tight sm:text-3xl">{{ text.title }}</h2>
        <div v-if="data && !error" class="flex flex-wrap items-center gap-3">
          <p class="text-sm text-muted-foreground" role="status">{{ rows.length }} / {{ data.holidays.length }} {{ text.records }}</p>
          <UiBadge variant="outline">{{ text.partial }}</UiBadge>
        </div>
      </div>
      <UiButton variant="outline" class="h-11" :disabled="status === 'pending'" @click="refresh()">
        <RefreshCw data-icon="inline-start" aria-hidden="true" />
        {{ text.refresh }}
      </UiButton>
    </header>

    <UiToggleGroup type="single" variant="outline" :spacing="2" :model-value="selectedType" :aria-label="text.filter" class="max-w-full flex-wrap" @update:model-value="selectType">
      <UiToggleGroupItem v-for="option in options" :key="option.value" :value="option.value" class="min-h-11 px-3">
        {{ option.label }}
      </UiToggleGroupItem>
    </UiToggleGroup>

    <div v-if="status === 'pending'" role="status" class="flex flex-col gap-3">
      <span class="sr-only">{{ text.loading }}</span>
      <UiSkeleton v-for="row in 5" :key="row" class="h-12 w-full motion-reduce:animate-none" aria-hidden="true" />
    </div>

    <UiAlert v-else-if="error" variant="destructive">
      <AlertCircle aria-hidden="true" />
      <UiAlertTitle>{{ text.unavailable }}</UiAlertTitle>
      <UiAlertDescription>
        <p>{{ error.statusCode === 404 ? text.missing : text.failed }}</p>
        <UiButton variant="outline" class="mt-4 h-11" @click="refresh()">{{ text.retry }}</UiButton>
      </UiAlertDescription>
    </UiAlert>

    <UiEmpty v-else-if="!rows.length">
      <UiEmptyHeader>
        <UiEmptyTitle>{{ text.empty }}</UiEmptyTitle>
        <UiEmptyDescription>{{ text.emptyHint }}</UiEmptyDescription>
      </UiEmptyHeader>
    </UiEmpty>

    <UiTable v-else class="table-fixed">
      <UiTableCaption class="sr-only">{{ text.caption }}</UiTableCaption>
      <UiTableHeader>
        <UiTableRow>
          <UiTableHead scope="col" class="w-28 sm:w-36">{{ text.date }}</UiTableHead>
          <UiTableHead scope="col">{{ text.name }}</UiTableHead>
          <UiTableHead scope="col" class="w-24 sm:w-40">{{ text.type }}</UiTableHead>
        </UiTableRow>
      </UiTableHeader>
      <UiTableBody>
        <UiTableRow v-for="holiday in rows" :key="`${holiday.date}:${holiday.name}`">
          <UiTableCell class="py-4 tabular-nums"><time :datetime="holiday.date">{{ holiday.date }}</time></UiTableCell>
          <UiTableCell class="py-4 whitespace-normal break-words">{{ holiday.name }}</UiTableCell>
          <UiTableCell class="py-4 whitespace-normal">
            <UiBadge :variant="holiday.calendarType === 'NATIONAL_HOLIDAY' ? 'secondary' : 'outline'" class="h-auto min-h-5 max-w-full whitespace-normal">
              {{ typeLabels[holiday.calendarType] }}
            </UiBadge>
          </UiTableCell>
        </UiTableRow>
      </UiTableBody>
    </UiTable>

    <footer v-if="data && !error && status !== 'pending'" class="flex flex-col gap-2 border-t pt-4 text-sm text-muted-foreground">
      <p>{{ text.coverage }}</p>
      <p class="flex flex-wrap items-center gap-x-4 gap-y-1">
        <a :href="data.source.sourceUrl" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
          {{ text.source }}: {{ data.source.provider }}
        </a>
        <span>{{ text.retrieved }}: <time :datetime="data.source.retrievedAt">{{ data.source.retrievedAt }}</time></span>
      </p>
    </footer>
  </section>
</template>
