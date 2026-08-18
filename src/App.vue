<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { Toaster } from '@/components/ui/sonner'
import { WHATSAPP_URL } from '@/lib/content'
import ContactSection from '@/components/site/ContactSection.vue'
import FaqSection from '@/components/site/FaqSection.vue'
import HeroSection from '@/components/site/HeroSection.vue'
import ProcessSection from '@/components/site/ProcessSection.vue'
import ProjectsSection from '@/components/site/ProjectsSection.vue'
import ServicesSection from '@/components/site/ServicesSection.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import SiteHeader from '@/components/site/SiteHeader.vue'
import TestimonialsSection from '@/components/site/TestimonialsSection.vue'
import WhySection from '@/components/site/WhySection.vue'
import WhatsAppIcon from '@/components/site/WhatsAppIcon.vue'
</script>

<template>
  <div class="min-h-svh">
    <SiteHeader />

    <main>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <WhySection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </main>

    <SiteFooter />

    <Button
      as="a"
      :href="WHATSAPP_URL"
      target="_blank"
      rel="noopener noreferrer"
      variant="whatsapp"
      size="icon-lg"
      class="fixed bottom-5 end-5 z-40 size-13 rounded-full shadow-[0_12px_30px_-6px_var(--whatsapp)]"
      aria-label="WhatsApp"
    >
      <WhatsAppIcon class="size-6" />
    </Button>

    <Toaster position="top-center" rich-colors />
  </div>
</template>
