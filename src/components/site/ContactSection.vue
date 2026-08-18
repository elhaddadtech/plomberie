<script setup lang="ts">
import { Clock3, MapPin, Phone } from '@lucide/vue'
import { reactive, ref } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectItemText,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { isArabic, t } from '@/composables/use-i18n'
import { serviceOptions, WHATSAPP_URL } from '@/lib/content'
import SectionHeading from './SectionHeading.vue'
import WhatsAppIcon from './WhatsAppIcon.vue'

const form = reactive({
  name: '',
  phone: '',
  service: '',
  message: '',
})

const submitting = ref(false)

const contactCards = [
  {
    key: 'whatsapp',
    title: 'contact.whatsappTitle',
    text: 'contact.whatsappText',
    href: WHATSAPP_URL,
    external: true,
  },
  {
    key: 'phone',
    title: 'contact.phoneTitle',
    text: 'contact.phoneText',
    href: WHATSAPP_URL,
    external: true,
  },
  {
    key: 'hours',
    title: 'contact.hoursTitle',
    text: 'contact.hoursText',
    href: '#contact',
    external: false,
  },
]

function buildMessage(): string {
  const lines = isArabic.value
    ? [
        'مرحبا، أريد عرض سعر:',
        `الاسم: ${form.name}`,
        `الهاتف: ${form.phone}`,
        `الخدمة: ${form.service}`,
        `التفاصيل: ${form.message}`,
      ]
    : [
        'Bonjour, je souhaite un devis :',
        `Nom : ${form.name}`,
        `Téléphone : ${form.phone}`,
        `Service : ${form.service}`,
        `Détails : ${form.message}`,
      ]
  return lines.filter(Boolean).join('\n')
}

async function onSubmit() {
  submitting.value = true
  try {
    const url = `${WHATSAPP_URL}?text=${encodeURIComponent(buildMessage())}`
    window.open(url, '_blank', 'noopener,noreferrer')
    toast.success(t('contact.sent'))
    form.name = ''
    form.phone = ''
    form.service = ''
    form.message = ''
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="contact" class="relative overflow-hidden py-20 sm:py-28">
    <div class="bg-grid-light absolute inset-0 opacity-50" aria-hidden="true" />
    <div
      class="absolute -bottom-32 end-[-8%] size-[420px] rounded-full bg-copper/15 blur-[120px]"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        :eyebrow="t('contact.eyebrow')"
        :title="t('contact.title')"
        :subtitle="t('contact.subtitle')"
        class="mb-14"
        v-reveal
      />

      <div class="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <div class="flex flex-col gap-4">
          <div
            v-for="(card, index) in contactCards"
            :key="card.key"
            class="flex items-center gap-4 rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all duration-300 hover:border-copper/40 hover:shadow-[0_16px_40px_-20px_rgba(184,113,51,0.35)]"
            v-reveal="index"
          >
            <span
              class="grid size-12 shrink-0 place-items-center rounded-xl bg-copper-soft text-copper-dark"
            >
              <Phone v-if="card.key === 'phone'" class="size-5" />
              <Clock3 v-else-if="card.key === 'hours'" class="size-5" />
              <WhatsAppIcon v-else class="size-5" />
            </span>
            <div class="flex flex-col">
              <span class="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {{ t(card.title) }}
              </span>
              <span class="text-sm font-medium text-navy">{{ t(card.text) }}</span>
            </div>
            <Button
              v-if="card.external"
              as="a"
              :href="card.href"
              target="_blank"
              rel="noopener noreferrer"
              variant="copper"
              size="sm"
              class="ms-auto"
            >
              {{ t('actions.whatsapp') }}
            </Button>
          </div>

          <Card class="border-copper/25 bg-gradient-to-br from-navy to-navy-soft text-white" v-reveal="3">
            <CardContent class="flex flex-col gap-3 p-6">
              <span class="inline-flex items-center gap-2 text-sm font-semibold text-copper">
                <MapPin class="size-4" />
                {{ t('brandSub') }} · Maroc
              </span>
              <p class="text-sm leading-relaxed text-white/70">
                {{ isArabic ? 'نتدخل في مراكش والنواحي' : 'Nous intervenons à Marrakech et ses environs' }}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card class="border-border/80 shadow-[0_30px_60px_-30px_rgba(12,48,92,0.25)]" v-reveal="2">
          <CardHeader>
            <CardTitle class="font-display text-xl font-bold text-navy">
              {{ t('contact.formTitle') }}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form class="flex flex-col gap-5" @submit.prevent="onSubmit">
              <div class="grid gap-5 sm:grid-cols-2">
                <div class="flex flex-col gap-2">
                  <Label for="contact-name" class="text-sm font-medium">
                    {{ t('contact.formName') }}
                  </Label>
                  <Input
                    id="contact-name"
                    v-model="form.name"
                    type="text"
                    required
                    autocomplete="name"
                  />
                </div>
                <div class="flex flex-col gap-2">
                  <Label for="contact-phone" class="text-sm font-medium">
                    {{ t('contact.formPhone') }}
                  </Label>
                  <Input
                    id="contact-phone"
                    v-model="form.phone"
                    type="tel"
                    required
                    autocomplete="tel"
                  />
                </div>
              </div>

              <div class="flex flex-col gap-2">
                <Label class="text-sm font-medium">
                  {{ t('contact.formService') }}
                </Label>
                <Select v-model="form.service">
                  <SelectTrigger class="w-full">
                    <SelectValue :placeholder="t('contact.formService')" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem
                        v-for="opt in serviceOptions"
                        :key="opt.id"
                        :value="isArabic ? opt.label.ar : opt.label.fr"
                      >
                        <SelectItemText>
                          {{ isArabic ? opt.label.ar : opt.label.fr }}
                        </SelectItemText>
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div class="flex flex-col gap-2">
                <Label for="contact-message" class="text-sm font-medium">
                  {{ t('contact.formMessage') }}
                </Label>
                <Textarea
                  id="contact-message"
                  v-model="form.message"
                  :placeholder="t('contact.formPlaceholder')"
                  class="min-h-28"
                />
              </div>

              <Button type="submit" variant="whatsapp" size="lg" :disabled="submitting" class="w-full">
                <WhatsAppIcon data-icon="inline-start" />
                {{ submitting ? '…' : t('actions.sendWhatsapp') }}
              </Button>
              <p class="text-center text-xs text-muted-foreground">
                {{ t('contact.subtitle') }}
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>