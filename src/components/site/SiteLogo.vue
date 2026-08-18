<script setup lang="ts">
import { Droplets } from '@lucide/vue'
import { computed } from 'vue'
import { t } from '@/composables/use-i18n'
import { cn } from '@/lib/utils'

const props = withDefaults(
  defineProps<{
    size?: 'sm' | 'lg'
    light?: boolean
    class?: string
  }>(),
  { size: 'sm', light: false }
)

const markClasses = computed(() =>
  cn(
    'grid shrink-0 place-items-center rounded-lg bg-gradient-to-br from-copper to-copper-dark text-copper-foreground',
    props.size === 'lg' ? 'size-11' : 'size-9'
  )
)
const textClasses = computed(() =>
  cn('leading-none', props.light ? 'text-white' : 'text-navy')
)
</script>

<template>
  <a
    href="#accueil"
    :class="cn('flex items-center gap-3', props.class)"
    aria-label="Plomberie Pro Marrakech"
  >
    <span :class="markClasses">
      <Droplets :class="size === 'lg' ? 'size-5' : 'size-4'" />
    </span>
    <span :class="textClasses" class="flex flex-col">
      <span :class="cn('font-display font-bold tracking-tight', size === 'lg' ? 'text-lg' : 'text-base')">
        {{ t('brand') }}
      </span>
      <span :class="cn('text-xs font-medium', light ? 'text-white/60' : 'text-muted-foreground')">
        {{ t('brandSub') }}
      </span>
    </span>
  </a>
</template>
