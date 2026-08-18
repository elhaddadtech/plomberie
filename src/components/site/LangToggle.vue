<script setup lang="ts">
import { locale, setLocale } from '@/composables/use-i18n'
import { cn } from '@/lib/utils'

defineProps<{ class?: string }>()

const options = [
  { value: 'fr', label: 'FR' },
  { value: 'ar', label: 'ع' },
] as const
</script>

<template>
  <div
    role="group"
    aria-label="Langue"
    :class="cn('flex items-center gap-0.5 rounded-full border border-border bg-background p-0.5', $props.class)"
  >
    <button
      v-for="opt in options"
      :key="opt.value"
      type="button"
      :aria-pressed="locale === opt.value"
      :class="cn(
        'rounded-full px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer',
        locale === opt.value
          ? 'bg-navy text-white shadow-sm'
          : 'text-muted-foreground hover:text-foreground'
      )"
      @click="setLocale(opt.value)"
    >
      {{ opt.label }}
    </button>
  </div>
</template>