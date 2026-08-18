<script setup lang="ts">
import { Clock3, MapPin, Phone } from '@lucide/vue'
import { Separator } from '@/components/ui/separator'
import { isArabic, t } from '@/composables/use-i18n'
import { PHONE_DISPLAY, PHONE_TEL, services, WHATSAPP_URL } from '@/lib/content'
import SiteLogo from './SiteLogo.vue'
import WhatsAppIcon from './WhatsAppIcon.vue'

const navLinks = [
  { href: '#services', key: 'nav.services' },
  { href: '#realisations', key: 'nav.realisations' },
  { href: '#atouts', key: 'nav.atouts' },
  { href: '#process', key: 'nav.process' },
  { href: '#faq', key: 'nav.faq' },
]
</script>

<template>
  <footer class="relative overflow-hidden bg-navy text-white">
    <div class="bg-blueprint absolute inset-0 opacity-70" aria-hidden="true" />
    <div class="copper-line absolute inset-x-0 top-0 h-px" aria-hidden="true" />

    <div class="relative mx-auto max-w-7xl px-4 pb-8 pt-16 sm:px-6 lg:px-8">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
        <div class="flex flex-col gap-5">
          <SiteLogo light />
          <p class="max-w-sm text-sm leading-relaxed text-white/60">
            {{ t('footer.tagline') }}
          </p>
          <a
            :href="WHATSAPP_URL"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-fit items-center gap-2 rounded-full bg-whatsapp px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <WhatsAppIcon class="size-4" />
            {{ t('actions.whatsapp') }}
          </a>
        </div>

        <nav aria-label="Footer">
          <h3 class="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/45">
            {{ t('footer.navTitle') }}
          </h3>
          <ul class="flex flex-col gap-2.5">
            <li v-for="link in navLinks" :key="link.key">
              <a
                :href="link.href"
                class="text-sm text-white/70 transition-colors hover:text-copper"
              >
                {{ t(link.key) }}
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h3 class="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/45">
            {{ t('footer.servicesTitle') }}
          </h3>
          <ul class="flex flex-col gap-2.5">
            <li v-for="service in services" :key="service.id">
              <a
                href="#services"
                class="text-sm text-white/70 transition-colors hover:text-copper"
              >
                {{ isArabic ? service.title.ar : service.title.fr }}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/45">
            {{ t('footer.contactTitle') }}
          </h3>
          <ul class="flex flex-col gap-3.5 text-sm text-white/70">
            <li class="flex items-center gap-2.5">
              <MapPin class="size-4 shrink-0 text-copper" />
              Marrakech, Maroc
            </li>
            <li class="flex items-center gap-2.5">
              <WhatsAppIcon class="size-4 shrink-0 text-copper" />
              WhatsApp
            </li>
            <li class="flex items-center gap-2.5">
              <Phone class="size-4 shrink-0 text-copper" />
              <a
                :href="`tel:${PHONE_TEL}`"
                class="transition-colors hover:text-copper"
                dir="ltr"
              >
                {{ PHONE_DISPLAY }}
              </a>
            </li>
            <li class="flex items-center gap-2.5">
              <Clock3 class="size-4 shrink-0 text-copper" />
              {{ t('contact.hoursText') }}
            </li>
          </ul>
        </div>
      </div>

      <Separator class="mt-12 bg-white/10" />

      <div class="flex flex-col items-center justify-between gap-3 pt-6 sm:flex-row">
        <p class="text-xs text-white/45">
          © {{ new Date().getFullYear() }} {{ t('brand') }} — {{ t('footer.made') }}
        </p>
        <p class="text-xs text-white/45">{{ t('footer.rights') }}</p>
      </div>
    </div>
  </footer>
</template>