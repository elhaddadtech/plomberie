<script setup lang="ts">
import { ArrowDown, BadgeCheck, Phone, ShieldCheck, Timer } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { isArabic, t } from '@/composables/use-i18n'
import { IMAGES, WHATSAPP_URL, stats } from '@/lib/content'
import WhatsAppIcon from './WhatsAppIcon.vue'

const badges = [
  { icon: Timer, key: 'hero.badge1' },
  { icon: ShieldCheck, key: 'hero.badge2' },
  { icon: BadgeCheck, key: 'hero.badge3' },
]

const whatsappLink = (message: string) =>
  `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`
</script>

<template>
  <section id="accueil" class="relative overflow-hidden bg-navy text-white">
    <div class="bg-blueprint absolute inset-0" aria-hidden="true" />
    <div
      class="absolute -top-32 end-[-10%] size-[520px] rounded-full bg-copper/25 blur-[140px]"
      aria-hidden="true"
    />
    <div
      class="absolute bottom-[-20%] start-[-10%] size-[420px] rounded-full bg-navy-soft/40 blur-[120px]"
      aria-hidden="true"
    />
    <div class="copper-line absolute inset-x-0 bottom-0 h-px opacity-60" aria-hidden="true" />

    <div class="relative mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
      <div class="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div class="flex flex-col items-start gap-7">
          <span
            class="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-wide text-copper-foreground/90"
          >
            <span class="size-1.5 rounded-full bg-copper" aria-hidden="true" />
            {{ t('hero.eyebrow') }}
          </span>

          <h1
            class="font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            <span class="text-white/55">{{ t('hero.title1') }}</span>
            <span class="bg-gradient-to-r from-copper to-copper-soft bg-clip-text text-transparent">
              {{ t('hero.titleAccent') }}
            </span>
            <span class="text-white/55">{{ t('hero.title2') }}</span>
          </h1>

          <p class="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            {{ t('hero.subtitle') }}
          </p>

          <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              as="a"
              :href="whatsappLink(isArabic ? 'مرحبا، أريد طلب عرض سعر للسباكة' : 'Bonjour, je souhaite un devis de plomberie')"
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="lg"
              class="h-11 px-6 text-sm"
            >
              <WhatsAppIcon data-icon="inline-start" />
              {{ t('actions.quoteNow') }}
            </Button>
            <Button as="a" href="#contact" variant="ghostLight" size="lg" class="h-11 px-6 text-sm">
              <Phone data-icon="inline-start" />
              {{ t('actions.contact') }}
            </Button>
          </div>

          <ul class="flex flex-wrap items-center gap-2.5">
            <li
              v-for="badge in badges"
              :key="badge.key"
              class="glass-dark inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/85"
            >
              <component :is="badge.icon" class="size-3.5 text-copper" />
              {{ t(badge.key) }}
            </li>
          </ul>
        </div>

        <div class="relative mx-auto w-full max-w-md lg:max-w-none" v-reveal="3">
          <div
            class="absolute -inset-3 rounded-3xl bg-gradient-to-br from-copper/40 via-transparent to-navy-soft/30 blur-xl"
            aria-hidden="true"
          />
          <figure
            class="relative overflow-hidden rounded-3xl border border-white/15 shadow-2xl"
          >
            <img
              :src="IMAGES.waterfall"
              alt="Maître artisan plombier ajustant une cascade à Marrakech"
              class="aspect-[4/5] w-full object-cover sm:aspect-[5/5]"
              loading="eager"
              width="1200"
              height="674"
            />
            <div
              class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent"
              aria-hidden="true"
            />
          </figure>

          <div
            class="glass-dark absolute -start-4 top-8 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-start-8"
          >
            <span
              class="grid size-10 shrink-0 place-items-center rounded-xl bg-copper/20 text-copper"
            >
              <BadgeCheck class="size-5" />
            </span>
            <span class="flex flex-col">
              <span class="font-display text-lg font-bold leading-none">Abdelhadi</span>
              <span class="text-xs text-white/60">{{ t('hero.eyebrow') }}</span>
            </span>
          </div>

          <div
            class="glass-dark absolute -end-4 bottom-10 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-end-8"
          >
            <span
              class="grid size-10 shrink-0 place-items-center rounded-xl bg-copper/20 text-copper"
            >
              <ArrowDown class="size-5" />
            </span>
            <span class="flex flex-col leading-tight">
              <span class="font-display text-lg font-bold">12+</span>
              <span class="text-xs text-white/60">{{ t('hero.statsLabel') }}</span>
            </span>
          </div>
        </div>
      </div>

      <div
        class="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        v-reveal="5"
      >
        <div
          v-for="stat in stats"
          :key="stat.value"
          class="glass-dark flex flex-col gap-1 rounded-2xl px-5 py-5"
        >
          <span class="font-display text-2xl font-bold text-copper sm:text-3xl">
            {{ stat.value }}
          </span>
          <span class="text-sm text-white/65">
            {{ isArabic ? stat.label.ar : stat.label.fr }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>