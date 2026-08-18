<script setup lang="ts">
import { Quote, Star } from '@lucide/vue'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { isArabic, t } from '@/composables/use-i18n'
import { testimonials } from '@/lib/content'
import SectionHeading from './SectionHeading.vue'
</script>

<template>
  <section class="relative overflow-hidden py-20 sm:py-28">
    <div class="bg-grid-light absolute inset-0 opacity-60" aria-hidden="true" />
    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        :eyebrow="t('testimonials.eyebrow')"
        :title="t('testimonials.title')"
        :subtitle="t('testimonials.subtitle')"
        class="mb-14"
        v-reveal
      />

      <div class="grid gap-6 md:grid-cols-3">
        <Card
          v-for="(item, index) in testimonials"
          :key="item.name"
          class="group relative border-border/80 transition-all duration-300 hover:-translate-y-1 hover:border-copper/40 hover:shadow-[0_24px_50px_-24px_rgba(184,113,51,0.4)]"
          v-reveal="index"
        >
          <Quote
            class="absolute end-5 top-5 size-8 text-copper-soft transition-colors group-hover:text-copper/70"
          />
          <CardContent class="flex flex-col gap-5 p-6">
            <div class="flex items-center gap-1" aria-label="5 étoiles">
              <Star
                v-for="n in 5"
                :key="n"
                class="size-4 fill-copper text-copper"
              />
            </div>

            <p class="text-[0.95rem] leading-relaxed text-foreground">
              “{{ isArabic ? item.text.ar : item.text.fr }}”
            </p>

            <div class="mt-auto flex items-center gap-3 border-t border-border/70 pt-5">
              <Avatar class="size-11">
                <AvatarFallback class="bg-navy font-display text-sm font-bold text-copper">
                  {{ item.initials }}
                </AvatarFallback>
              </Avatar>
              <div class="flex flex-col">
                <span class="font-semibold text-navy">{{ item.name }}</span>
                <span class="text-xs text-muted-foreground">
                  {{ isArabic ? item.location.ar : item.location.fr }}
                </span>
              </div>
              <Badge
                variant="secondary"
                class="ms-auto bg-copper-soft/60 font-medium text-accent-foreground"
              >
                {{ t('testimonials.verified') }}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>