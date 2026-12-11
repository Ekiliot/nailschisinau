export type Language = "ru" | "ro";

export type ServiceCategoryKey = "manicure" | "extension" | "extras";

export interface ServiceItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  duration: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  caption: string;
}

export interface TranslationContent {
  hero: {
    name: string;
    subtitle: string;
    badge: string;
    bio: string;
  };
  quickActions: {
    whatsapp: string;
    instagram: string;
    whatsappDefaultMessage: string;
  };
  pricing: {
    sectionTitle: string;
    sectionSubtitle: string;
    tapHint: string;
    tabs: {
      key: ServiceCategoryKey;
      label: string;
    }[];
    services: Record<ServiceCategoryKey, ServiceItem[]>;
    bookingMessagePrefix: string;
  };
  gallery: {
    sectionTitle: string;
    sectionSubtitle: string;
    wantThisButton: string;
    wantThisMessagePrefix: string;
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
    items: GalleryItem[];
  };
  location: {
    sectionTitle: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hours: string;
    landmark: string;
    mapsButton: string;
  };
  stickyCta: {
    label: string;
    message: string;
  };
  footer: {
    note: string;
  };
  extra: {
    cityTag: string;
    heroKicker: string;
    heroLead: string;
    ratingLabel: string;
    stats: { value: string; label: string }[];
    lookbookLabel: string;
    steps: {
      sectionTitle: string;
      items: { title: string; text: string }[];
    };
    reviews: {
      sectionTitle: string;
      items: { name: string; service: string; text: string }[];
    };
  };
}

export const CONTACT = {
  whatsappPhone: "37369123456",
  instagramUrl: "https://instagram.com/auranails.chisinau",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=str.+Pu%C8%99kin+32,+Chi%C8%99in%C4%83u,+Moldova",
  avatarUrl:
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=85",
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

const GALLERY_IMAGES = [
  "/gallery/pearl-glaze.jpg",
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=85",
  "/gallery/silk-french.jpg",
  "/gallery/warm-cashmere.jpg",
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85",
];

export const translations: Record<Language, TranslationContent> = {
  ru: {
    hero: {
      name: "Aura Nails",
      subtitle: "Маникюр и гель-лак • Центр, Кишинёв",
      badge: "Стерилизация 100% • Запись на декабрь",
      bio: "Эстетичный чистый маникюр, тонкое покрытие и забота о здоровье ногтей в спокойной приватной студии.",
    },
    quickActions: {
      whatsapp: "Записаться в WhatsApp",
      instagram: "Instagram",
      whatsappDefaultMessage:
        "Здравствуйте! Хочу записаться на маникюр в Aura Nails. Подскажите, пожалуйста, свободные окошки.",
    },
    pricing: {
      sectionTitle: "Прайс-лист",
      sectionSubtitle: "Нажмите на услугу, чтобы сразу написать в WhatsApp",
      tapHint: "Записаться",
      tabs: [
        { key: "manicure", label: "Маникюр" },
        { key: "extension", label: "Наращивание" },
        { key: "extras", label: "Дополнительно" },
      ],
      services: {
        manicure: [
          {
            id: "manicure-gel",
            name: "Маникюр + покрытие гель-лак",
            description: "Комбинированный маникюр, выравнивание базой, тонкое покрытие под кутикулу",
            price: "450 MDL",
            duration: "90 мин",
          },
          {
            id: "manicure-hard-gel",
            name: "Маникюр + укрепление гелем",
            description: "Архитектура жёстким гелем для идеальной носки без сколов до 4 недель",
            price: "520 MDL",
            duration: "105 мин",
          },
          {
            id: "manicure-clean",
            name: "Комбинированный маникюр",
            description: "Бережная обработка кутикулы, придание формы и уходовое масло",
            price: "250 MDL",
            duration: "45 мин",
          },
          {
            id: "manicure-japanese",
            name: "Японский эко-маникюр",
            description: "Глубокое питание и натуральный жемчужный блеск без гель-лака",
            price: "350 MDL",
            duration: "60 мин",
          },
        ],
        extension: [
          {
            id: "ext-short",
            name: "Наращивание гелем (длина 1–2)",
            description: "Натуральная форма миндаль или мягкий квадрат, однотонное покрытие",
            price: "650 MDL",
            duration: "120 мин",
          },
          {
            id: "ext-long",
            name: "Наращивание гелем (длина 3–4)",
            description: "Тонкая архитектура, идеальная геометрия и однотонное покрытие",
            price: "750 MDL",
            duration: "150 мин",
          },
          {
            id: "ext-correction",
            name: "Коррекция наращённых ногтей",
            description: "Обновление архитектуры, поднятие клюющих ногтей и новое покрытие",
            price: "550 MDL",
            duration: "110 мин",
          },
        ],
        extras: [
          {
            id: "extra-removal",
            name: "Снятие чужого покрытия",
            description: "Бережное аппаратное снятие материала другого мастера",
            price: "50 MDL",
            duration: "15 мин",
          },
          {
            id: "extra-french",
            name: "Френч / минималистичный дизайн",
            description: "Тонкий микрофренч, жемчужная втирка или деликатные акценты",
            price: "100 MDL",
            duration: "20 мин",
          },
          {
            id: "extra-repair",
            name: "Ремонт одного ногтя",
            description: "Достраивание уголка или восстановление трещины полигелем",
            price: "40 MDL",
            duration: "10 мин",
          },
          {
            id: "extra-spa",
            name: "Тёплая SPA-парафинотерапия",
            description: "Интенсивное увлажнение и бархатная кожа рук в холодный сезон",
            price: "150 MDL",
            duration: "20 мин",
          },
        ],
      },
      bookingMessagePrefix: "Здравствуйте! Хочу записаться на услугу:",
    },
    gallery: {
      sectionTitle: "Галерея работ",
      sectionSubtitle: "Нажмите на фото для детального просмотра",
      wantThisButton: "Хочу такой же",
      wantThisMessagePrefix: "Здравствуйте! Мне очень понравилась работа из портфолио:",
      closeLabel: "Закрыть",
      prevLabel: "Предыдущее фото",
      nextLabel: "Следующее фото",
      items: [
        {
          id: "work-1",
          src: GALLERY_IMAGES[0],
          title: "Pearl Glaze",
          caption: "Жемчужная втирка на молочной базе • мягкий миндаль",
        },
        {
          id: "work-2",
          src: GALLERY_IMAGES[1],
          title: "Soft Nude",
          caption: "Нежный пудрово-нюдовый глянец • чистая кутикула",
        },
        {
          id: "work-3",
          src: GALLERY_IMAGES[2],
          title: "Silk French",
          caption: "Тонкий микрофренч • короткий мягкий квадрат",
        },
        {
          id: "work-4",
          src: GALLERY_IMAGES[3],
          title: "Warm Cashmere",
          caption: "Тёплый бежевый гель • естественный овал и глянец",
        },
        {
          id: "work-5",
          src: GALLERY_IMAGES[4],
          title: "Tortoise & Noir",
          caption: "Черепаховый акцент и глубокий чёрный глянец",
        },
        {
          id: "work-6",
          src: GALLERY_IMAGES[5],
          title: "Milky Architecture",
          caption: "Наращивание и тонкая архитектура молочным гелем",
        },
      ],
    },
    location: {
      sectionTitle: "Как добраться",
      addressLabel: "Адрес студии",
      address: "str. Pușkin 32, Chișinău",
      hoursLabel: "График работы",
      hours: "Пн–Сб, 10:00–20:00",
      landmark: "Центр, 3 минуты от парка Штефан чел Маре • Вход со двора, 2 этаж",
      mapsButton: "Открыть в Google Maps",
    },
    stickyCta: {
      label: "Записаться на удобное время",
      message:
        "Здравствуйте! Хочу подобрать удобное время для записи в Aura Nails Chișinău.",
    },
    footer: {
      note: "Aura Nails Chișinău • Сухожар ГП-10 • Одноразовые расходники",
    },
    extra: {
      cityTag: "Кишинёв • Центр",
      heroKicker: "Студия маникюра",
      heroLead: "Тихая роскошь в деталях: чистая работа, бережная обработка и покрытие, которое держится до 4 недель.",
      ratingLabel: "Рейтинг",
      stats: [
        { value: "4.9", label: "средняя оценка" },
        { value: "6 лет", label: "в профессии" },
        { value: "1200+", label: "довольных клиенток" },
      ],
      lookbookLabel: "Лукбук",
      steps: {
        sectionTitle: "Как проходит запись",
        items: [
          { title: "Напишите в WhatsApp", text: "Выберите услугу в прайсе или просто напишите удобные дни." },
          { title: "Подтверждаем время", text: "Отвечаю в течение часа и закрепляю за вами окошко." },
          { title: "Приходите отдохнуть", text: "Стерильные инструменты, тишина и аккуратный результат." },
        ],
      },
      reviews: {
        sectionTitle: "Отзывы",
        items: [
          { name: "Ирина М.", service: "Маникюр + гель-лак", text: "Покрытие держится больше трёх недель, кутикула идеальная. Очень спокойная атмосфера." },
          { name: "Алина К.", service: "Наращивание", text: "Форма получилась именно такой, как я показывала. Теперь хожу только сюда." },
          { name: "Диана С.", service: "Френч", text: "Стерильность на высоте, всё аккуратно и без спешки. Рекомендую!" },
        ],
      },
    },
  },
  ro: {
    hero: {
      name: "Aura Nails",
      subtitle: "Manichiură și ojă semipermanentă • Centru, Chișinău",
      badge: "Sterilizare 100% • Programări pentru decembrie",
      bio: "Manichiură estetică curată, aplicare fină și grijă pentru sănătatea unghiilor într-un studio privat și liniștit.",
    },
    quickActions: {
      whatsapp: "Programare pe WhatsApp",
      instagram: "Instagram",
      whatsappDefaultMessage:
        "Bună ziua! Doresc o programare la Aura Nails. Îmi puteți spune ce ore libere aveți?",
    },
    pricing: {
      sectionTitle: "Lista de prețuri",
      sectionSubtitle: "Apasă pe un serviciu pentru programare rapidă pe WhatsApp",
      tapHint: "Programează-te",
      tabs: [
        { key: "manicure", label: "Manichiură" },
        { key: "extension", label: "Alungire" },
        { key: "extras", label: "Suplimentar" },
      ],
      services: {
        manicure: [
          {
            id: "manicure-gel",
            name: "Manichiură + ojă semipermanentă",
            description: "Manichiură combinată, nivelare cu bază și aplicare fină sub cuticulă",
            price: "450 MDL",
            duration: "90 min",
          },
          {
            id: "manicure-hard-gel",
            name: "Manichiură + întărire cu gel",
            description: "Arhitectură cu gel dur pentru rezistență impecabilă până la 4 săptămâni",
            price: "520 MDL",
            duration: "105 min",
          },
          {
            id: "manicure-clean",
            name: "Manichiură combinată",
            description: "Curățare delicată a cuticulei, modelarea formei și ulei hidratant",
            price: "250 MDL",
            duration: "45 min",
          },
          {
            id: "manicure-japanese",
            name: "Manichiură japoneză eco",
            description: "Îngrijire profundă și luciu natural perlat, fără ojă semipermanentă",
            price: "350 MDL",
            duration: "60 min",
          },
        ],
        extension: [
          {
            id: "ext-short",
            name: "Alungire cu gel (lungime 1–2)",
            description: "Formă naturală migdală sau pătrat moale, culoare uniformă",
            price: "650 MDL",
            duration: "120 min",
          },
          {
            id: "ext-long",
            name: "Alungire cu gel (lungime 3–4)",
            description: "Arhitectură subțire, geometrie precisă și finisaj lucios",
            price: "750 MDL",
            duration: "150 min",
          },
          {
            id: "ext-correction",
            name: "Corecție unghii cu gel",
            description: "Refacerea arhitecturii, ridicarea vârfurilor și aplicare nouă",
            price: "550 MDL",
            duration: "110 min",
          },
        ],
        extras: [
          {
            id: "extra-removal",
            name: "Îndepărtarea materialului din alt salon",
            description: "Îndepărtare delicată cu freza, fără deteriorarea plăcii unghiale",
            price: "50 MDL",
            duration: "15 min",
          },
          {
            id: "extra-french",
            name: "French / design minimalist",
            description: "Micro-french fin, pudră perlată sau accente discrete",
            price: "100 MDL",
            duration: "20 min",
          },
          {
            id: "extra-repair",
            name: "Reparație unghie (1 buc.)",
            description: "Reconstrucția unui colț sau repararea fisurii cu polygel",
            price: "40 MDL",
            duration: "10 min",
          },
          {
            id: "extra-spa",
            name: "Tratament SPA cu parafină caldă",
            description: "Hidratare intensă și piele catifelată pentru sezonul rece",
            price: "150 MDL",
            duration: "20 min",
          },
        ],
      },
      bookingMessagePrefix: "Bună ziua! Doresc să mă programez pentru serviciul:",
    },
    gallery: {
      sectionTitle: "Galerie lucrări",
      sectionSubtitle: "Apasă pe fotografie pentru vizualizare detaliată",
      wantThisButton: "Vreau la fel",
      wantThisMessagePrefix: "Bună ziua! Mi-a plăcut foarte mult această lucrare din portofoliu:",
      closeLabel: "Închide",
      prevLabel: "Fotografia anterioară",
      nextLabel: "Fotografia următoare",
      items: [
        {
          id: "work-1",
          src: GALLERY_IMAGES[0],
          title: "Pearl Glaze",
          caption: "Luciu perlat pe bază lăptoasă • migdală fină",
        },
        {
          id: "work-2",
          src: GALLERY_IMAGES[1],
          title: "Soft Nude",
          caption: "Nude pudrat lucios • cuticulă perfect curată",
        },
        {
          id: "work-3",
          src: GALLERY_IMAGES[2],
          title: "Silk French",
          caption: "Micro-french fin • pătrat scurt și delicat",
        },
        {
          id: "work-4",
          src: GALLERY_IMAGES[3],
          title: "Warm Cashmere",
          caption: "Bej cald cașmir • oval natural și luciu intens",
        },
        {
          id: "work-5",
          src: GALLERY_IMAGES[4],
          title: "Tortoise & Noir",
          caption: "Accent tortoise și negru lucios minimalist",
        },
        {
          id: "work-6",
          src: GALLERY_IMAGES[5],
          title: "Milky Architecture",
          caption: "Alungire și arhitectură fină cu gel lăptos",
        },
      ],
    },
    location: {
      sectionTitle: "Cum ajungi la noi",
      addressLabel: "Adresa studioului",
      address: "str. Pușkin 32, Chișinău",
      hoursLabel: "Program de lucru",
      hours: "Lun–Sâm, 10:00–20:00",
      landmark: "Centru, la 3 minute de parcul Ștefan cel Mare • Intrare din curte, et. 2",
      mapsButton: "Deschide în Google Maps",
    },
    stickyCta: {
      label: "Programează-te la o oră comodă",
      message:
        "Bună ziua! Aș dori să aleg o oră comodă pentru o programare la Aura Nails Chișinău.",
    },
    footer: {
      note: "Aura Nails Chișinău • Sterilizare medicală • Consumabile de unică folosință",
    },
    extra: {
      cityTag: "Chișinău • Centru",
      heroKicker: "Studio de manichiură",
      heroLead: "Eleganță discretă în detalii: lucru curat, îngrijire delicată și o aplicare care ține până la 4 săptămâni.",
      ratingLabel: "Rating",
      stats: [
        { value: "4.9", label: "notă medie" },
        { value: "6 ani", label: "în meserie" },
        { value: "1200+", label: "cliente mulțumite" },
      ],
      lookbookLabel: "Lookbook",
      steps: {
        sectionTitle: "Cum te programezi",
        items: [
          { title: "Scrie pe WhatsApp", text: "Alege serviciul din listă sau spune-mi zilele comode." },
          { title: "Confirmăm ora", text: "Răspund în cel mult o oră și îți rezerv intervalul." },
          { title: "Vino să te relaxezi", text: "Instrumente sterile, liniște și un rezultat îngrijit." },
        ],
      },
      reviews: {
        sectionTitle: "Recenzii",
        items: [
          { name: "Irina M.", service: "Manichiură + semipermanent", text: "Ojă rezistentă peste trei săptămâni, cuticulă impecabilă. Atmosferă foarte liniștită." },
          { name: "Alina C.", service: "Alungire", text: "Forma a ieșit exact cum am arătat. De acum vin doar aici." },
          { name: "Diana S.", service: "French", text: "Sterilizare ireproșabilă, totul fără grabă. Recomand!" },
        ],
      },
    },
  },
};
