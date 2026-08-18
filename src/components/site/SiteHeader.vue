<script setup lang="ts">
import { Menu } from '@lucide/vue'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { t } from '@/composables/use-i18n'
import { cn } from '@/lib/utils'
import { WHATSAPP_URL } from '@/lib/content'
import LangToggle from './LangToggle.vue'
import SiteLogo from './SiteLogo.vue'
import WhatsAppIcon from './WhatsAppIcon.vue'

const navLinks = [
  { href: '#services', key: 'nav.services' },
  { href: '#realisations', key: 'nav.realisations' },
  { href: '#atouts', key: 'nav.atouts' },
  { href: '#process', key: 'nav.process' },
  { href: '#faq', key: 'nav.faq' },
]

const scrolled = ref(false)
const sheetOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 24
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const headerClass = computed(() =>
  cn(
    'fixed inset-x-0 top-0 z-40 transition-all duration-300',
    scrolled.value
      ? 'border-b border-border/70 bg-background/90 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-md'
      : 'border-b border-transparent bg-transparent'
  )
)

const linkClass = (active: boolean) =>
  cn(
    'rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors',
    active
      ? 'text-foreground'
      : scrolled.value
        ? 'text-muted-foreground hover:text-foreground'
        : 'text-white/75 hover:text-white'
  )
</script>

<template>
  <header :class="headerClass">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <SiteLogo :light="!scrolled" />

      <nav class="hidden items-center gap-1 lg:flex" aria-label="Principal">
        <a
          v-for="link in navLinks"
          :key="link.key"
          :href="link.href"
          :class="linkClass(false)"
        >
          {{ t(link.key) }}
        </a>
      </nav>

      <div class="flex items-center gap-2 sm:gap-3">
        <LangToggle />

        <Button
          as="a"
          :href="WHATSAPP_URL"
          target="_blank"
          rel="noopener noreferrer"
          variant="whatsapp"
          size="sm"
          class="hidden sm:inline-flex"
        >
          <WhatsAppIcon data-icon="inline-start" />
          {{ t('actions.whatsapp') }}
        </Button>

        <Sheet v-model:open="sheetOpen">
          <SheetTrigger as-child>
            <Button
              :variant="scrolled ? 'outline' : 'ghostLight'"
              size="icon"
              class="lg:hidden"
              aria-label="Menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" class="w-80">
            <SheetTitle class="sr-only">{{ t('brand') }}</SheetTitle>
            <div class="flex flex-col gap-2 px-2 pt-8">
              <SiteLogo class="mb-4" />
              <SheetClose
                v-for="link in navLinks"
                :key="link.key"
                as-child
              >
                <a
                  :href="link.href"
                  class="rounded-lg px-3 py-2.5 text-base font-medium text-foreground transition-colors hover:bg-muted"
                >
                  {{ t(link.key) }}
                </a>
              </SheetClose>
              <div class="mt-4 flex flex-col gap-3 border-t border-border pt-4">
                <SheetClose as-child>
                  <Button
                    as="a"
                    :href="WHATSAPP_URL"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="lg"
                  >
                    <WhatsAppIcon data-icon="inline-start" />
                    {{ t('actions.whatsapp') }}
                  </Button>
                </SheetClose>
                <Button as="a" href="#contact" variant="outline" size="lg" @click="sheetOpen = false">
                  {{ t('actions.contact') }}
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  </header>
</template>