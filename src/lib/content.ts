import type { LucideIcon } from '@lucide/vue'
import {
  Droplets,
  ShowerHead,
  Thermometer,
  Waves,
  Gauge,
  ShieldCheck,
  Clock3,
  BadgeCheck,
  Timer,
} from '@lucide/vue'

export interface Bilingual {
  fr: string
  ar: string
}

const IMG_BASE = '/images'

export const IMAGES = {
  waterfall: `${IMG_BASE}/waterfall.jpg`,
  w1: `${IMG_BASE}/img1.jpeg`,
  w2: `${IMG_BASE}/img2.jpeg`,
  w3: `${IMG_BASE}/img3.jpeg`,
  w4: `${IMG_BASE}/img4.jpeg`,
  w5: `${IMG_BASE}/img5.jpeg`,
  w6: `${IMG_BASE}/img6.jpeg`,
  w7: `${IMG_BASE}/img7.jpeg`,
}

export const IMAGE_DIMENSIONS: Record<keyof typeof IMAGES, { width: number; height: number }> = {
  waterfall: { width: 1200, height: 674 },
  w1: { width: 1200, height: 1600 },
  w2: { width: 1200, height: 1600 },
  w3: { width: 1200, height: 1600 },
  w4: { width: 1200, height: 1600 },
  w5: { width: 1200, height: 1600 },
  w6: { width: 1200, height: 1600 },
  w7: { width: 1200, height: 1600 },
}

export const WHATSAPP_URL = 'https://wa.me/212614642761'

export const PHONE_DISPLAY = '+212 614 642 761'
export const PHONE_TEL = '+212614642761'

export interface Service {
  id: string
  icon: LucideIcon
  image: string
  width: number
  height: number
  title: Bilingual
  description: Bilingual
  tags: Bilingual[]
}

export const services: Service[] = [
  {
    id: 'domestic',
    icon: Droplets,
    image: IMAGES.w1,
    width: IMAGE_DIMENSIONS.w1.width,
    height: IMAGE_DIMENSIONS.w1.height,
    title: { fr: 'Plomberie domestique', ar: 'السباكة المنزلية' },
    description: {
      fr: 'Réparation de fuites, installation de salles de bain, mitigeurs et chauffe-eaux pour maisons et appartements.',
      ar: 'إصلاح تسربات الأنابيب وتركيب التجهيزات الصحية (حمامات، خلاطات، سخانات) للمنازل والشقق.',
    },
    tags: [
      { fr: 'Réparations', ar: 'إصلاحات' },
      { fr: 'Sanitaires', ar: 'تجهيزات صحية' },
      { fr: 'Chauffe-eaux', ar: 'سخانات' },
    ],
  },
  {
    id: 'pool',
    icon: Waves,
    image: IMAGES.w2,
    width: IMAGE_DIMENSIONS.w2.width,
    height: IMAGE_DIMENSIONS.w2.height,
    title: { fr: 'Construction de piscines', ar: 'بناء المسابح' },
    description: {
      fr: 'Structures en fer robustes et circuits PVC précis, pensés pour prévenir toute fuite et garantir la durabilité.',
      ar: 'هياكل حديدية متينة وتمديدات سباكة (PVC) مدروسة بدقة لمنع أي تسربات مستقبلية.',
    },
    tags: [
      { fr: 'Structure armée', ar: 'هيكل متين' },
      { fr: 'Circuit PVC', ar: 'شبكة PVC' },
      { fr: 'Antifuite', ar: 'مانع للتسرب' },
    ],
  },
  {
    id: 'heating',
    icon: Thermometer,
    image: IMAGES.w3,
    width: IMAGE_DIMENSIONS.w3.width,
    height: IMAGE_DIMENSIONS.w3.height,
    title: { fr: 'Chauffage de surface', ar: 'التدفئة السطحية' },
    description: {
      fr: 'Systèmes de chauffage innovants pour murs et assises : tubes en cuivre et isolation thermique avancée.',
      ar: 'أنظمة تدفئة مبتكرة للجدران والمقاعد باستخدام أنابيب نحاسية وعزل حراري متطور.',
    },
    tags: [
      { fr: 'Tubes cuivre', ar: 'أنابيب نحاسية' },
      { fr: 'Isolation', ar: 'عزل حراري' },
      { fr: 'Design caché', ar: 'تصميم مخفي' },
    ],
  },
  {
    id: 'waterfall',
    icon: ShowerHead,
    image: IMAGES.w4,
    width: IMAGE_DIMENSIONS.w4.width,
    height: IMAGE_DIMENSIONS.w4.height,
    title: { fr: 'Cascades modernes', ar: 'الشلالات العصرية' },
    description: {
      fr: 'Cascades décoratives à flux fluide, avec systèmes de drainage et de recyclage de l’eau intégrés.',
      ar: 'شلالات مائية ديكورية بتدفق انسيابي وأنظمة تصريف وإعادة تدوير متكاملة.',
    },
    tags: [
      { fr: 'Flux fluide', ar: 'تدفق انسيابي' },
      { fr: 'Recyclage', ar: 'إعادة تدوير' },
      { fr: 'Décoratif', ar: 'ديكور' },
    ],
  },
  {
    id: 'pumping',
    icon: Gauge,
    image: IMAGES.w5,
    width: IMAGE_DIMENSIONS.w5.width,
    height: IMAGE_DIMENSIONS.w5.height,
    title: { fr: 'Stations de pompage', ar: 'محطات الضخ' },
    description: {
      fr: 'Pompes verticales sur socles en béton, réseaux de filtres et vannes de régulation pour une pression idéale.',
      ar: 'مضخات عمودية على قواعد خرسانية، شبكات فلاتر وصمامات تحكم لضغط مياه مثالي.',
    },
    tags: [
      { fr: 'Filtration', ar: 'ترشيح' },
      { fr: 'Pression optimale', ar: 'ضغط مثالي' },
      { fr: 'Stabilité', ar: 'استقرار' },
    ],
  },
]

export interface Project {
  id: string
  image: string
  width: number
  height: number
  title: Bilingual
  description: Bilingual
  points: Bilingual[]
}

export const projects: Project[] = [
  {
    id: 'waterfall-project',
    image: IMAGES.w6,
    width: IMAGE_DIMENSIONS.w6.width,
    height: IMAGE_DIMENSIONS.w6.height,
    title: { fr: 'Cascade décorative', ar: 'شلال ديكوري' },
    description: {
      fr: 'Maître Abdelhadi règle la buse métallique d’une cascade pour un écoulement fluide et uniforme.',
      ar: 'المعلم عبدالهادي يضبط الفوهة المعدنية للشلال لضمان تدفق مياه انسيابي ومتساوٍ.',
    },
    points: [
      { fr: 'Installation précise', ar: 'تثبيت دقيق' },
      { fr: 'Système de drainage', ar: 'نظام تصريف' },
      { fr: 'Intégration architecturale', ar: 'تكامل معماري' },
    ],
  },
  {
    id: 'heating-project',
    image: IMAGES.w7,
    width: IMAGE_DIMENSIONS.w7.width,
    height: IMAGE_DIMENSIONS.w7.height,
    title: { fr: 'Chauffage mural & assises', ar: 'تدفئة الجدران والمقاعد' },
    description: {
      fr: 'Tubes en cuivre avec isolation thermique et acoustique en liège, invisibles derrière les finitions.',
      ar: 'أنابيب نحاسية مع عزل حراري وصوتي بالفلين، تبقى غير مرئية خلف التشطيبات.',
    },
    points: [
      { fr: 'Efficacité thermique', ar: 'كفاءة حرارية عالية' },
      { fr: 'Isolation liège', ar: 'عزل ممتاز' },
      { fr: 'Design moderne', ar: 'تصميم عصري' },
    ],
  },
  {
    id: 'pumping-project',
    image: IMAGES.w5,
    width: IMAGE_DIMENSIONS.w5.width,
    height: IMAGE_DIMENSIONS.w5.height,
    title: { fr: 'Station de pompage & filtration', ar: 'محطة ضخ وتصفية' },
    description: {
      fr: 'Pompes verticales sur socles en béton, réseau PVC étanche et filtres multi-étages.',
      ar: 'مضخات عمودية على قواعد خرسانية، شبكة PVC محكمة الإغلاق وترشيح متعدد المراحل.',
    },
    points: [
      { fr: 'Stabilité béton', ar: 'قواعد خرسانية' },
      { fr: 'Filtration multi-étages', ar: 'ترشيح متعدد' },
      { fr: 'Pression idéale', ar: 'ضغط مثالي' },
    ],
  },
  {
    id: 'pool-project',
    image: IMAGES.w2,
    width: IMAGE_DIMENSIONS.w2.width,
    height: IMAGE_DIMENSIONS.w2.height,
    title: { fr: 'Construction de piscine', ar: 'إنجاز مسبح' },
    description: {
      fr: 'Armature en fer solide et premiers circuits PVC pour garantir la robustesse et prévenir les fuites.',
      ar: 'هيكل حديدي متين وتمديدات سباكة أولى لضمان القوة ومنع التسربات المستقبلية.',
    },
    points: [
      { fr: 'Structure armée', ar: 'تسليح حديدي' },
      { fr: 'Circuit précis', ar: 'شبكة مدروسة' },
      { fr: 'Normes de qualité', ar: 'معايير الجودة' },
    ],
  },
]

export interface Reason {
  icon: LucideIcon
  title: Bilingual
}

export const reasons: Reason[] = [
  {
    icon: Clock3,
    title: {
      fr: 'Interventions rapides et réactives',
      ar: 'تدخلات سريعة وسريعة الاستجابة',
    },
  },
  {
    icon: BadgeCheck,
    title: {
      fr: 'Travail précis, durable et conforme',
      ar: 'عمل دقيق ومتين ومطابق للمعايير',
    },
  },
  {
    icon: ShieldCheck,
    title: {
      fr: 'Matériaux et équipements professionnels',
      ar: 'مواد ومعدات احترافية',
    },
  },
  {
    icon: Timer,
    title: {
      fr: 'Prix transparents, devis gratuit',
      ar: 'أسعار شفافة وعرض سعر مجاني',
    },
  },
]

export interface Testimonial {
  name: string
  location: Bilingual
  text: Bilingual
  initials: string
}

export const testimonials: Testimonial[] = [
  {
    name: 'Karim B.',
    location: { fr: 'Villa · Palmeraie', ar: 'فيلا · النخيل' },
    text: {
      fr: 'Intervention rapide et très propre. La fuite a été réparée en une matinée, avec un devis clair.',
      ar: 'تدخل سريع ونظيف جداً. تم إصلاح التسرب في صباح واحد، مع عرض سعر واضح.',
    },
    initials: 'KB',
  },
  {
    name: 'Salma E.',
    location: { fr: 'Petite villa · Guéliz', ar: 'فيلا صغيرة · كليز' },
    text: {
      fr: 'Une cascade magnifique et parfaitement intégrée à notre patio. Un vrai savoir-faire.',
      ar: 'شلال رائع ومندمج تماماً مع فناء منزلنا. خبرة حقيقية.',
    },
    initials: 'SE',
  },
  {
    name: 'Youssef M.',
    location: { fr: 'Villa · Targa', ar: 'فيلا · تاركة' },
    text: {
      fr: 'Chauffage de surface dans notre salon : résultat impeccable et discret. Je recommande.',
      ar: 'تدفئة سطحية في صالوننا: نتيجة مثالية وأنيقة. أنصح به.',
    },
    initials: 'YM',
  },
]

export interface Stat {
  value: string
  label: Bilingual
}

export const stats: Stat[] = [
  { value: '20+', label: { fr: 'années d’expérience', ar: 'سنوات من الخبرة' } },
  { value: '150+', label: { fr: 'chantiers réalisés', ar: 'مشروع منجز' } },
  { value: '98%', label: { fr: 'clients satisfaits', ar: 'زبون راضٍ' } },
  { value: '24/7', label: { fr: 'assistance WhatsApp', ar: 'مساعدة عبر واتساب' } },
]

export const serviceOptions: { id: string; label: Bilingual }[] = services.map(
  (s) => ({ id: s.id, label: s.title })
)