<script setup lang="ts">
import { t } from '@/composables/use-i18n'
import SectionHeading from './SectionHeading.vue'

const steps = ['process.steps.0', 'process.steps.1', 'process.steps.2', 'process.steps.3']
</script>

<template>
  <section id="process" class="bg-muted/60 py-20 sm:py-28">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        :eyebrow="t('process.eyebrow')"
        :title="t('process.title')"
        :subtitle="t('process.subtitle')"
        class="mb-16"
        v-reveal
      />

      <ol class="relative grid gap-10 md:grid-cols-4 md:gap-6">
        <span
          class="copper-line absolute start-0 top-7 hidden h-px w-full opacity-40 md:block"
          aria-hidden="true"
        />
        <li
          v-for="(step, index) in steps"
          :key="step"
          class="relative flex flex-col items-start gap-4"
          v-reveal="index"
        >
          <span
            class="font-display relative z-10 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-copper to-copper-dark text-lg font-bold text-copper-foreground shadow-[0_12px_24px_-8px_var(--copper)]"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <div class="flex flex-col gap-1.5">
            <h3 class="font-display text-lg font-bold text-navy">
              {{ t(`${step}.title`) }}
            </h3>
            <p class="text-sm leading-relaxed text-muted-foreground">
              {{ t(`${step}.text`) }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>