<script setup lang="ts">
import { Bold, Check, ChevronDown, Italic, RotateCcw, Type, Underline } from '@lucide/vue'
import { useSessionStorage } from '@vueuse/core'
import { cn } from '@/lib/utils'

const chinese = useState('preview-zh', () => useRequestHeader('accept-language')?.startsWith('zh') ?? false)
useHead(() => ({ title: 'Hello World', htmlAttrs: { lang: chinese.value ? 'zh-CN' : 'en' } }))
const labels = chinese.value
  ? { size: '字号比例', format: '文本格式', bold: '加粗', italic: '斜体', underline: '下划线', color: '文字颜色', reset: '重置样式' }
  : { size: 'Text size', format: 'Text formatting', bold: 'Bold', italic: 'Italic', underline: 'Underline', color: 'Text color', reset: 'Reset styles' }

const formats = [
  { value: 'bold', icon: Bold },
  { value: 'italic', icon: Italic },
  { value: 'underline', icon: Underline },
] as const

const colors = [
  { name: chinese.value ? '默认' : 'Default', style: 'text-foreground' },
  { name: chinese.value ? '蓝色' : 'Blue', style: 'text-blue-600 dark:text-blue-400' },
  { name: chinese.value ? '紫色' : 'Violet', style: 'text-violet-600 dark:text-violet-400' },
  { name: chinese.value ? '玫红' : 'Rose', style: 'text-rose-600 dark:text-rose-400' },
  { name: chinese.value ? '翠绿' : 'Emerald', style: 'text-emerald-700 dark:text-emerald-400' },
]

const defaults = () => ({ size: [100], formats: [] as string[], color: 0 })
const preview = useSessionStorage('hello-world:preview', defaults(), { initOnMounted: true })
const paletteOpen = ref(false)

function selectColor(value: unknown) {
  if (typeof value === 'number') preview.value.color = value
  paletteOpen.value = false
}
</script>

<template>
  <main class="flex min-h-dvh flex-col items-center bg-background px-4 py-12 text-foreground sm:px-8 sm:py-16">
    <div class="text-center text-4xl sm:text-6xl">
      <h1
        :style="{ fontSize: preview.size[0] + '%' }"
        :class="cn(
          'leading-tight tracking-tight underline-offset-8',
          colors[preview.color]?.style,
          preview.formats.includes('bold') ? 'font-extrabold' : 'font-semibold',
          preview.formats.includes('italic') && 'italic',
          preview.formats.includes('underline') && 'underline',
        )"
      >
        Hello World
      </h1>
    </div>

    <div
      role="group"
      :aria-label="labels.format"
      class="mt-9 flex max-w-full flex-col items-center rounded-2xl bg-card p-2 text-card-foreground shadow-lg shadow-foreground/8 ring-1 ring-border sm:flex-row sm:gap-2"
    >
      <div class="flex w-full items-center gap-3 px-3 sm:w-52">
        <Type aria-hidden="true" class="size-4 shrink-0" />
        <UiSlider v-model="preview.size" :thumb-label="labels.size" :min="60" :max="140" :step="5" class="h-11" />
        <span class="w-10 shrink-0 text-right text-sm tabular-nums">{{ preview.size[0] }}%</span>
      </div>

      <UiSeparator orientation="vertical" class="my-2 hidden sm:block" />
      <UiSeparator class="my-1 sm:hidden" />

      <div class="flex items-center gap-2">
        <UiToggleGroup v-model="preview.formats" type="multiple" :spacing="1" :aria-label="labels.format">
          <UiToggleGroupItem
            v-for="format in formats"
            :key="format.value"
            :value="format.value"
            :aria-label="labels[format.value]"
            :title="labels[format.value]"
            class="size-11"
          >
            <component :is="format.icon" aria-hidden="true" />
          </UiToggleGroupItem>
        </UiToggleGroup>

        <UiPopover v-model:open="paletteOpen">
          <UiPopoverTrigger as-child>
            <UiButton variant="ghost" class="h-11" :aria-label="labels.color" :title="labels.color">
              <span :class="cn('size-4 rounded-full bg-current', colors[preview.color]?.style)" />
              <ChevronDown data-icon="inline-end" aria-hidden="true" />
            </UiButton>
          </UiPopoverTrigger>
          <UiPopoverContent class="w-auto" :aria-label="labels.color" :side-offset="12">
            <UiToggleGroup :model-value="preview.color" type="single" :aria-label="labels.color" @update:model-value="selectColor">
              <UiToggleGroupItem
                v-for="(color, index) in colors"
                :key="color.name"
                :value="index"
                :aria-label="color.name"
                :title="color.name"
                class="size-11"
              >
                <span :class="cn('grid size-6 place-items-center rounded-full bg-current', color.style)">
                  <Check v-if="preview.color === index" class="text-background" aria-hidden="true" />
                </span>
              </UiToggleGroupItem>
            </UiToggleGroup>
          </UiPopoverContent>
        </UiPopover>

        <UiSeparator orientation="vertical" class="my-2" />
        <UiButton variant="ghost" size="icon" class="size-11" :aria-label="labels.reset" :title="labels.reset" @click="preview = defaults()">
          <RotateCcw aria-hidden="true" />
        </UiButton>
      </div>
    </div>

    <div class="mt-16 flex w-full min-w-0 justify-center sm:mt-20">
      <HolidayTable />
    </div>
  </main>
</template>
