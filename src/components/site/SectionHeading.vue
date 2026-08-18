<script setup lang="ts">
import { computed } from 'vue'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    eyebrow?: string
    title?: string
    subtitle?: string
    align?: 'center' | 'start'
    light?: boolean
    class?: string
  }>(),
  { align: 'center', light: false }
)

const alignClasses = computed(() =>
  props.align === 'center' ? 'items-center text-center' : 'items-start text-start'
)
</script>

<template>
  <div :class="cn('flex flex-col gap-4', alignClasses, props.class)">
    <span
      v-if="eyebrow || title"
      class="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]"
      :class="light ? 'text-copper' : 'text-copper-dark'"
    >
      <span class="h-px w-8 bg-current opacity-60" aria-hidden="true" />
      {{ eyebrow || '' }}
      <span
        v-if="align === 'center'"
        class="h-px w-8 bg-current opacity-60"
        aria-hidden="true"
      />
    </span>

    <h2
      v-if="title"
      class="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"
      :class="light ? 'text-white' : 'text-navy'"
    >
      {{ title }}
    </h2>

    <p
      v-if="subtitle"
      class="max-w-2xl text-base leading-relaxed sm:text-lg"
      :class="light ? 'text-white/70' : 'text-muted-foreground'"
    >
      {{ subtitle }}
    </p>
  </div>
</template>