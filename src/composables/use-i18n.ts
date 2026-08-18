import { computed, ref } from 'vue'

export type Locale = 'fr' | 'ar'

export const LOCALE_STORAGE_KEY = 'plomberie-locale'

const messages = {
  fr: {
    brand: 'Plomberie Pro',
    brandSub: 'Marrakech',
    nav: {
      services: 'Services',
      realisations: 'Réalisations',
      atouts: 'Pourquoi nous',
      process: 'Processus',
      faq: 'FAQ',
      contact: 'Contact',
    },
    actions: {
      whatsapp: 'WhatsApp',
      call: 'Appeler',
      services: 'Voir nos services',
      quote: 'Demander un devis',
      quoteNow: 'Devis gratuit',
      explore: 'Découvrir nos services',
      allServices: 'Tous nos services',
      contact: 'Nous contacter',
      send: 'Envoyer le message',
      sendWhatsapp: 'Envoyer via WhatsApp',
    },
    hero: {
      eyebrow: 'Artisan plombier · Marrakech',
      title1: 'La plomberie,',
      titleAccent: 'exécutée',
      title2: 'à la perfection.',
      subtitle:
        'Solutions rapides, fiables et professionnelles pour tous vos problèmes de plomberie à Marrakech. Votre satisfaction et la qualité durable de nos interventions restent notre priorité.',
      badge1: 'Réponse rapide',
      badge2: 'Travail garanti',
      badge3: 'Artisan de confiance',
      statsLabel: 'Années d’expérience',
      projectsLabel: 'Chantiers réalisés',
      satisfactionLabel: 'Clients satisfaits',
    },
    services: {
      eyebrow: 'Nos expertises',
      title: 'Des services de plomberie complets',
      subtitle:
        'Maisons, villas et grands projets à Marrakech et ses environs — chaque chantier est mené avec précision et exigence de qualité.',
      features: ['Sur devis gratuit', 'Matériaux durables', 'Finitions soignées'],
      learnMore: 'En savoir plus',
    },
    projects: {
      eyebrow: 'Chantiers réels',
      title: 'Le travail parle pour nous',
      subtitle:
        'Des réalisations concrètes signées par notre maître artisan Abdelhadi, du diagnostic à la livraison.',
      viewProject: 'Voir le projet',
    },
    why: {
      eyebrow: 'Pourquoi nous choisir',
      title: 'Une exigence de qualité, du premier au dernier geste',
      subtitle:
        'Nous offrons des solutions rapides, fiables et professionnelles pour tous vos problèmes de plomberie à Marrakech. Votre satisfaction et la qualité durable de nos interventions restent notre priorité absolue.',
      points: [
        'Interventions rapides et réactives',
        'Travail précis, durable et conforme',
        'Matériaux et équipements professionnels',
        'Prix transparents, devis gratuit',
      ],
      cardTitle: 'Notre engagement',
      cardBody:
        'Un interlocuteur unique et un savoir-faire complet : de la fuite d’un robinet à l’ingénierie d’une station de pompage.',
      cardCta: 'Parlons de votre projet',
    },
    process: {
      eyebrow: 'Comment ça marche',
      title: 'Un processus simple et transparent',
      subtitle:
        'Quatre étapes claires, du premier message à la livraison du chantier.',
      steps: [
        {
          title: 'Prise de contact',
          text: 'Décrivez votre besoin en un message WhatsApp ou par téléphone.',
        },
        {
          title: 'Diagnostic',
          text: 'Visite, inspection et devis gratuit, sans engagement.',
        },
        {
          title: 'Intervention',
          text: 'Réalisation précise du chantier par notre maître artisan.',
        },
        {
          title: 'Suivi & garantie',
          text: 'Vérification des installations et garantie sur les travaux.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Avis clients',
      title: 'Ils nous ont fait confiance',
      subtitle: 'Villa, riad ou appartement : la satisfaction de nos clients est notre plus belle référence.',
      verified: 'Avis vérifié',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'Tout ce qu’il faut savoir',
      subtitle: 'Une question ? Réponse rapide sur WhatsApp, 7j/7.',
      items: [
        {
          q: 'Dans quelles zones intervenez-vous ?',
          a: 'Nous intervenons à Marrakech et dans ses environs : villas, riads, appartements et projets commerciaux.',
        },
        {
          q: 'Le devis est-il payant ?',
          a: 'Non. Le diagnostic et le devis sont gratuits, sans aucun engagement de votre part.',
        },
        {
          q: 'Quels types de projets prenez-vous en charge ?',
          a: 'De la petite réparation à la construction complète : piscines, chauffage de surface, cascades décoratives et stations de pompage.',
        },
        {
          q: 'Vos travaux sont-ils garantis ?',
          a: 'Oui, chaque intervention est réalisée avec des matériaux professionnels et couverte par une garantie.',
        },
        {
          q: 'Quel est le délai d’intervention ?',
          a: 'Nous répondons rapidement sur WhatsApp et planifions l’intervention au plus tôt, y compris pour les urgences.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Parlons de votre projet',
      subtitle:
        'Envoyez-nous un message WhatsApp ou passez-nous un appel — nous vous répondons rapidement.',
      whatsappTitle: 'Réponse rapide',
      whatsappText: 'Le moyen le plus simple de nous joindre.',
      phoneTitle: 'Par téléphone',
      phoneText: 'Pour une urgence, appelez directement.',
      hoursTitle: 'Disponibilité',
      hoursText: '7j/7, y compris les jours fériés.',
      formTitle: 'Demande de devis',
      formName: 'Votre nom',
      formPhone: 'Téléphone',
      formService: 'Service concerné',
      formMessage: 'Décrivez votre besoin',
      formPlaceholder: 'Ex : fuite sous l’évier, construction de piscine…',
      sent: 'Message envoyé avec succès !',
    },
    footer: {
      tagline:
        'Plomberie professionnelle à Marrakech : maisons, villas, piscines et grands projets.',
      navTitle: 'Navigation',
      servicesTitle: 'Services',
      contactTitle: 'Contact',
      rights: 'Tous droits réservés.',
      made: 'Artisan plombier à Marrakech',
    },
  },
  ar: {
    brand: 'سباكة برو',
    brandSub: 'مراكش',
    nav: {
      services: 'خدماتنا',
      realisations: 'إنجازاتنا',
      atouts: 'لماذا نحن',
      process: 'طريقة العمل',
      faq: 'أسئلة شائعة',
      contact: 'اتصل بنا',
    },
    actions: {
      whatsapp: 'واتساب',
      call: 'اتصال',
      services: 'اكتشف خدماتنا',
      quote: 'اطلب عرض سعر',
      quoteNow: 'عرض سعر مجاني',
      explore: 'اكتشف خدماتنا',
      allServices: 'جميع خدماتنا',
      contact: 'تواصل معنا',
      send: 'إرسال الرسالة',
      sendWhatsapp: 'إرسال عبر واتساب',
    },
    hero: {
      eyebrow: 'حرفي سباكة · مراكش',
      title1: 'السباكة،',
      titleAccent: 'بإتقان',
      title2: 'كامل.',
      subtitle:
        'حلول سريعة وموثوقة ومحترفة لجميع مشاكل السباكة في مراكش. رضا الزبون والجودة الدائمة لتدخلاتنا هي أولويتنا الكبرى.',
      badge1: 'استجابة سريعة',
      badge2: 'عمل مضمون',
      badge3: 'حرفي موثوق',
      statsLabel: 'سنوات من الخبرة',
      projectsLabel: 'مشروع منجز',
      satisfactionLabel: 'زبون راضٍ',
    },
    services: {
      eyebrow: 'خبراتنا',
      title: 'خدمات سباكة شاملة واحترافية',
      subtitle:
        'منازل، فيلات ومشاريع كبرى في مراكش والنواحي — كل مشروع يُنجز بدقة ومعايير جودة عالية.',
      features: ['عرض سعر مجاني', 'مواد متينة', 'تشطيب دقيق'],
      learnMore: 'اعرف المزيد',
    },
    projects: {
      eyebrow: 'مشاريع حقيقية',
      title: 'العمل يتحدث عنا',
      subtitle:
        'إنجازات ملموسة بأيدي حرفينا المحترف عبدالهادي، من التشخيص إلى التسليم.',
      viewProject: 'عرض المشروع',
    },
    why: {
      eyebrow: 'لماذا تختارنا',
      title: 'معايير جودة عالية، من أول لمسة إلى آخر تفصيل',
      subtitle:
        'نقدم حلولاً سريعة وموثوقة ومحترفة لجميع مشاكل السباكة في مراكش. رضا الزبون والجودة الدائمة لتدخلاتنا هي أولويتنا المطلقة.',
      points: [
        'تدخلات سريعة وسريعة الاستجابة',
        'عمل دقيق ومتين ومطابق للمعايير',
        'مواد ومعدات احترافية',
        'أسعار شفافة وعرض سعر مجاني',
      ],
      cardTitle: 'التزامنا',
      cardBody:
        'تواصل مباشر وخبرة شاملة: من تسرب صنبور إلى هندسة محطة ضخ كاملة.',
      cardCta: 'لنتحدث عن مشروعك',
    },
    process: {
      eyebrow: 'كيف نعمل',
      title: 'عملية بسيطة وشفافة',
      subtitle: 'أربع خطوات واضحة، من أول رسالة إلى تسليم المشروع.',
      steps: [
        {
          title: 'التواصل',
          text: 'صف حاجتك عبر رسالة واتساب أو الهاتف.',
        },
        {
          title: 'التشخيص',
          text: 'زيارة ومعاينة وعرض سعر مجاني بدون التزام.',
        },
        {
          title: 'التنفيذ',
          text: 'إنجاز دقيق للمشروع على يد حرفي محترف.',
        },
        {
          title: 'المتابعة والضمان',
          text: 'التحقق من التركيبات وضمان على جميع الأعمال.',
        },
      ],
    },
    testimonials: {
      eyebrow: 'آراء الزبناء',
      title: 'وثقوا بنا',
      subtitle: 'فيلا، رياض أو شقة: رضا زبنائنا هو أجمل ما لدينا.',
      verified: 'رأي موثق',
    },
    faq: {
      eyebrow: 'أسئلة شائعة',
      title: 'كل ما تحتاج معرفته',
      subtitle: 'لديك سؤال؟ إجابة سريعة عبر واتساب، 7 أيام في الأسبوع.',
      items: [
        {
          q: 'في أي المناطق تتدخلون؟',
          a: 'نتدخل في مراكش والنواحي: فيلات، رياضات، شقق ومشاريع تجارية.',
        },
        {
          q: 'هل عرض السعر مدفوع؟',
          a: 'لا. التشخيص وعرض السعر مجانيان، بدون أي التزام من طرفك.',
        },
        {
          q: 'ما أنواع المشاريع التي تتكفلون بها؟',
          a: 'من الإصلاحات الصغيرة إلى البناء الكامل: مسابح، تدفئة سطحية، شلالات ومحطات ضخ.',
        },
        {
          q: 'هل أعمالكم مضمونة؟',
          a: 'نعم، كل تدخل يُنجز بمواد احترافية ويشمل ضماناً على الأعمال.',
        },
        {
          q: 'ما هي مدة التدخل؟',
          a: 'نجيب بسرعة عبر واتساب ونبرمج التدخل في أقرب وقت، بما في ذلك الحالات المستعجلة.',
        },
      ],
    },
    contact: {
      eyebrow: 'اتصل بنا',
      title: 'لنتحدث عن مشروعك',
      subtitle: 'أرسل رسالة عبر واتساب أو اتصل بنا — نجيب بسرعة.',
      whatsappTitle: 'رد سريع',
      whatsappText: 'أسهل طريقة للتواصل معنا.',
      phoneTitle: 'عبر الهاتف',
      phoneText: 'للحالات المستعجلة، اتصل مباشرة.',
      hoursTitle: 'التوفر',
      hoursText: '7 أيام في الأسبوع، بما في ذلك الأعياد.',
      formTitle: 'طلب عرض سعر',
      formName: 'اسمك',
      formPhone: 'الهاتف',
      formService: 'الخدمة المطلوبة',
      formMessage: 'صف حاجتك',
      formPlaceholder: 'مثال: تسرب تحت الحوض، بناء مسبح…',
      sent: 'تم إرسال الرسالة بنجاح!',
    },
    footer: {
      tagline: 'سباكة احترافية في مراكش: منازل، فيلات، مسابح ومشاريع كبرى.',
      navTitle: 'التنقل',
      servicesTitle: 'خدماتنا',
      contactTitle: 'التواصل',
      rights: 'جميع الحقوق محفوظة.',
      made: 'حرفي سباكة في مراكش',
    },
  },
} as const

export type TranslationKey = keyof (typeof messages)['fr']

export const locale = ref<Locale>(
  (typeof window !== 'undefined' &&
    (localStorage.getItem(LOCALE_STORAGE_KEY) as Locale)) ||
    'fr'
)

export const isArabic = computed(() => locale.value === 'ar')

export function setLocale(next: Locale) {
  locale.value = next
  if (typeof window !== 'undefined') {
    localStorage.setItem(LOCALE_STORAGE_KEY, next)
  }
  applyLocale()
}

export function applyLocale() {
  if (typeof document === 'undefined') return
  document.documentElement.lang = locale.value
  document.documentElement.dir = isArabic.value ? 'rtl' : 'ltr'
}

export function t(key: string): string {
  const fr = messages.fr as Record<string, unknown>
  const ar = messages.ar as Record<string, unknown>
  const tree = (isArabic.value ? ar : fr) as Record<string, unknown>
  return key
    .split('.')
    .reduce<unknown>((acc, part) => (acc as Record<string, unknown>)?.[part], tree) as string
}

applyLocale()