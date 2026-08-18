<script setup lang="ts">
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { t } from '@/composables/use-i18n'
import SectionHeading from './SectionHeading.vue'

const items = ['faq.items.0', 'faq.items.1', 'faq.items.2', 'faq.items.3', 'faq.items.4']
</script>

<template>
  <section id="faq" class="bg-muted/60 py-20 sm:py-28">
    <div class="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        :eyebrow="t('faq.eyebrow')"
        :title="t('faq.title')"
        :subtitle="t('faq.subtitle')"
        class="mb-12"
        v-reveal
      />

      <Accordion type="single" collapsible class="gap-3" v-reveal="2">
        <AccordionItem
          v-for="(item, index) in items"
          :key="item"
          :value="`faq-${index}`"
          class="mb-3 overflow-hidden rounded-xl border border-border/80 bg-card px-5 shadow-sm"
        >
          <AccordionTrigger class="py-4 text-start text-base font-semibold text-navy hover:no-underline">
            {{ t(`${item}.q`) }}
          </AccordionTrigger>
          <AccordionContent class="pb-4 text-sm leading-relaxed text-muted-foreground">
            {{ t(`${item}.a`) }}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  </section>
</template>