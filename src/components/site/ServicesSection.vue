<script setup lang="ts">
import { ArrowUpRight, Check } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { isArabic, t } from '@/composables/use-i18n'
import { services } from '@/lib/content'
import SectionHeading from './SectionHeading.vue'

const features = ['services.features.0', 'services.features.1', 'services.features.2']
</script>

<template>
  <section id="services" class="relative overflow-hidden py-20 sm:py-28">
    <div class="bg-grid-light absolute inset-0" aria-hidden="true" />
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        :eyebrow="t('services.eyebrow')"
        :title="t('services.title')"
        :subtitle="t('services.subtitle')"
        class="mb-14"
        v-reveal
      />

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card
          v-for="(service, index) in services"
          :key="service.id"
          class="group border-border/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(12,48,92,0.25)]"
          v-reveal="index"
        >
          <div class="relative">
            <img
              :src="service.image"
              :alt="isArabic ? service.title.ar : service.title.fr"
              class="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
              :width="service.width"
              :height="service.height"
            />
            <div
              class="absolute inset-0 bg-gradient-to-t from-navy/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              aria-hidden="true"
            />
            <div
              class="absolute bottom-3 start-3 grid size-11 place-items-center rounded-xl bg-copper text-copper-foreground shadow-lg transition-transform duration-300 group-hover:scale-110"
            >
              <component :is="service.icon" class="size-5" />
            </div>
          </div>

          <CardHeader>
            <CardTitle class="font-display text-lg font-bold text-navy">
              {{ isArabic ? service.title.ar : service.title.fr }}
            </CardTitle>
            <CardDescription class="leading-relaxed">
              {{ isArabic ? service.description.ar : service.description.fr }}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div class="flex flex-wrap gap-1.5">
              <Badge
                v-for="tag in service.tags"
                :key="tag.fr"
                variant="secondary"
                class="bg-copper-soft/60 font-medium text-accent-foreground"
              >
                {{ isArabic ? tag.ar : tag.fr }}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card
          class="border-copper/30 bg-gradient-to-br from-navy to-navy-soft text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(184,113,51,0.4)]"
          v-reveal="5"
        >
          <CardContent class="flex flex-1 flex-col items-start justify-between gap-6 p-6">
            <div class="flex flex-col gap-4">
              <div class="copper-line h-1 w-16 rounded-full" aria-hidden="true" />
              <h3 class="font-display text-2xl font-bold leading-snug text-balance">
                {{ t('actions.quoteNow') }} ?
              </h3>
              <ul class="flex flex-col gap-2.5">
                <li
                  v-for="feature in features"
                  :key="feature"
                  class="flex items-center gap-2.5 text-sm text-white/75"
                >
                  <span
                    class="grid size-5 shrink-0 place-items-center rounded-full bg-copper/25 text-copper"
                  >
                    <Check class="size-3" />
                  </span>
                  {{ t(feature) }}
                </li>
              </ul>
            </div>
            <Button
              as="a"
              href="#contact"
              variant="copper"
              size="lg"
              class="w-full"
            >
              {{ t('actions.contact') }}
              <ArrowUpRight data-icon="inline-end" />
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>