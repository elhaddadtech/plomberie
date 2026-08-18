<script setup lang="ts">
import { isArabic, t } from '@/composables/use-i18n'
import { projects } from '@/lib/content'
import SectionHeading from './SectionHeading.vue'
</script>

<template>
  <section id="realisations" class="relative overflow-hidden bg-navy py-20 text-white sm:py-28">
    <div class="bg-blueprint absolute inset-0" aria-hidden="true" />
    <div
      class="absolute -top-24 start-[-12%] size-[460px] rounded-full bg-copper/20 blur-[130px]"
      aria-hidden="true"
    />
    <div class="copper-line absolute inset-x-0 top-0 h-px opacity-50" aria-hidden="true" />

    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          :eyebrow="t('projects.eyebrow')"
          :title="t('projects.title')"
          :subtitle="t('projects.subtitle')"
          align="start"
          light
          class="max-w-2xl"
          v-reveal
        />
        <div class="mb-1 flex items-center gap-3">
          <span class="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
            {{ t('projects.viewProject') }}
          </span>
          <span class="copper-line h-px w-16 rounded-full" aria-hidden="true" />
        </div>
      </div>

      <div class="mt-14 grid gap-6 md:grid-cols-2 lg:gap-8">
        <article
          v-for="(project, index) in projects"
          :key="project.id"
          class="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5"
          v-reveal="index"
        >
          <img
            :src="project.image"
            :alt="isArabic ? project.title.ar : project.title.fr"
            class="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
            :width="project.width"
            :height="project.height"
          />
          <div
            class="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent"
            aria-hidden="true"
          />
          <span
            class="font-display absolute start-5 top-4 text-4xl font-bold text-white/25 transition-colors duration-300 group-hover:text-copper"
            aria-hidden="true"
          >
            {{ String(index + 1).padStart(2, '0') }}
          </span>

          <div class="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 class="font-display text-xl font-bold text-white sm:text-2xl">
              {{ isArabic ? project.title.ar : project.title.fr }}
            </h3>
            <p class="mt-1.5 line-clamp-2 max-w-md text-sm leading-relaxed text-white/70">
              {{ isArabic ? project.description.ar : project.description.fr }}
            </p>
            <ul
              class="mt-4 flex max-h-0 flex-wrap gap-1.5 overflow-hidden opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100"
            >
              <li
                v-for="point in project.points"
                :key="point.fr"
                class="rounded-full border border-copper/40 bg-copper/15 px-3 py-1 text-xs font-medium text-copper-soft"
              >
                {{ isArabic ? point.ar : point.fr }}
              </li>
            </ul>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>