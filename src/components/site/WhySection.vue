<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { isArabic, t } from '@/composables/use-i18n'
import { IMAGES, reasons } from '@/lib/content'
import SectionHeading from './SectionHeading.vue'
</script>

<template>
  <section id="atouts" class="relative overflow-hidden bg-background py-20 sm:py-28">
    <div class="copper-line absolute inset-x-0 top-0 h-px opacity-30" aria-hidden="true" />
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div class="flex flex-col gap-8">
          <SectionHeading
            :eyebrow="t('why.eyebrow')"
            :title="t('why.title')"
            :subtitle="t('why.subtitle')"
            align="start"
            v-reveal
          />

          <ul class="grid gap-4 sm:grid-cols-2">
            <li
              v-for="(reason, index) in reasons"
              :key="reason.title.fr"
              class="flex items-center gap-4 rounded-2xl border border-border/80 bg-card p-4 transition-all duration-300 hover:border-copper/40 hover:shadow-[0_16px_40px_-20px_rgba(184,113,51,0.35)]"
              v-reveal="index + 1"
            >
              <span
                class="grid size-11 shrink-0 place-items-center rounded-xl bg-copper-soft text-copper-dark"
              >
                <component :is="reason.icon" class="size-5" />
              </span>
              <span class="text-sm font-semibold leading-snug text-navy">
                {{ isArabic ? reason.title.ar : reason.title.fr }}
              </span>
            </li>
          </ul>
        </div>

        <Card
          class="border-copper/25 bg-gradient-to-br from-card to-copper-soft/30 shadow-[0_30px_60px_-30px_rgba(12,48,92,0.35)]"
          v-reveal="3"
        >
          <div class="relative overflow-hidden rounded-t-xl">
            <img
              :src="IMAGES.heating"
              alt="Chauffage de surface à tubes cuivre, finitions invisibles"
              class="aspect-[16/10] w-full object-cover"
              loading="lazy"
              width="1200"
              height="674"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent"
              aria-hidden="true"
            />
            <span
              class="absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-navy/70 px-3 py-1 text-xs font-semibold text-copper backdrop-blur-sm"
            >
              <span class="size-1.5 rounded-full bg-copper" aria-hidden="true" />
              {{ t('why.cardTitle') }}
            </span>
          </div>

          <CardHeader>
            <CardTitle class="font-display text-xl font-bold text-navy">
              {{ t('why.cardTitle') }}
            </CardTitle>
            <CardDescription class="text-base leading-relaxed">
              {{ t('why.cardBody') }}
            </CardDescription>
          </CardHeader>

          <CardContent class="pt-2">
            <Button
              as="a"
              href="#contact"
              variant="copper"
              size="lg"
              class="w-full"
            >
              {{ t('why.cardCta') }}
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>