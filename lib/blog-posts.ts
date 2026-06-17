export type BlogCategory =
  | "Китай"
  | "Маркетплейсы"
  | "Новости"
  | "Кейсы";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  date: string;
  dateTime: string;
  readTime: string;
  /** Cover image in /public/blog */
  coverImage: string;
  /* Decorative gradient — fallback while image loads */
  gradient: string;
  /* Keyword-rich alt text for the cover image (SEO/AEO + a11y) */
  imageAlt: string;
};

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 2): BlogPost[] {
  const current = getPost(slug);
  if (!current) {
    return BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, count);
  }

  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );

  if (sameCategory.length >= count) {
    return sameCategory.slice(0, count);
  }

  const others = BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category !== current.category,
  );

  return [...sameCategory, ...others].slice(0, count);
}

export const BLOG_CATEGORIES = [
  "Все",
  "Китай",
  "Маркетплейсы",
  "Новости",
  "Кейсы",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "kak-vybrat-postavshchika-v-kitae",
    title: "Как выбрать надёжного поставщика в Китае и не потерять деньги",
    excerpt:
      "Где искать фабрики, как проверять образцы и\u00A0какие документы запрашивать — без\u00A0брака и\u00A0срыва сроков.",
    category: "Китай",
    date: "8 июня 2026",
    dateTime: "2026-06-08",
    readTime: "7 мин",
    coverImage: "/blog/kak-vybrat-postavshchika-v-kitae.png",
    gradient: "from-gold-from/40 via-gold-via/20 to-transparent",
    imageAlt: "Байер Биврёст выбирает надёжного поставщика на фабрике в Китае",
  },
  {
    slug: "trebovaniya-marketpleysov-k-upakovke",
    title: "Требования маркетплейсов к упаковке: WB, Ozon и Яндекс Маркет",
    excerpt:
      "Стандарты WB, Ozon и\u00A0Яндекс\u00A0Маркет к\u00A0упаковке в\u00A02026\u00A0году — чтобы поставку не\u00A0развернули на\u00A0приёмке.",
    category: "Маркетплейсы",
    date: "2 июня 2026",
    dateTime: "2026-06-02",
    readTime: "6 мин",
    coverImage: "/blog/trebovaniya-marketpleysov-k-upakovke.png",
    gradient: "from-muted/30 via-muted/10 to-transparent",
    imageAlt: "Упаковка и маркировка товара по требованиям Wildberries, Ozon и Яндекс Маркета",
  },
  {
    slug: "chestnyy-znak-2026-izmeneniya",
    title: "Честный ЗНАК в 2026: что изменилось в маркировке товаров",
    excerpt:
      "Что изменилось в\u00A0«Честном\u00A0ЗНАКе» и\u00A0как подготовить товар без\u00A0штрафов.",
    category: "Новости",
    date: "27 мая 2026",
    dateTime: "2026-05-27",
    readTime: "5 мин",
    coverImage: "/blog/chestnyy-znak-2026-izmeneniya.png",
    gradient: "from-gold-via/25 via-gold-to/10 to-transparent",
    imageAlt: "Маркировка товаров Честный ЗНАК на складе фулфилмента Биврёст",
  },
  {
    slug: "keys-x3-oborot-za-3-mesyatsa",
    title: "Кейс: как селлер увеличил оборот в 3 раза за 3 месяца",
    excerpt:
      "Как аутсорс фулфилмента освободил ресурсы и\u00A0ускорил рост продаж.",
    category: "Кейсы",
    date: "19 мая 2026",
    dateTime: "2026-05-19",
    readTime: "8 мин",
    coverImage: "/blog/keys-x3-oborot-za-3-mesyatsa.png",
    gradient: "from-gold-from/35 via-gold-via/15 to-transparent",
    imageAlt: "Рост оборота селлера на маркетплейсах после передачи фулфилмента Биврёст",
  },
  {
    slug: "kargo-iz-kitaya-skolko-stoit",
    title: "Карго из Китая: сроки, риски и реальная стоимость доставки",
    excerpt:
      "Чем карго отличается от\u00A0белой логистики, как считается цена и\u00A0когда это выгодно селлеру.",
    category: "Китай",
    date: "12 мая 2026",
    dateTime: "2026-05-12",
    readTime: "6 мин",
    coverImage: "/blog/kargo-iz-kitaya-skolko-stoit.png",
    gradient: "from-muted/25 via-gold-via/10 to-transparent",
    imageAlt: "Доставка карго из Китая в Москву на склад фулфилмента Биврёст",
  },
  {
    slug: "samovykupy-2026-rabotaet-ili-net",
    title: "Самовыкупы в 2026: работают ли они и как не получить бан",
    excerpt:
      "Где грань между разгоном карточки и\u00A0риском для\u00A0аккаунта.",
    category: "Маркетплейсы",
    date: "5 мая 2026",
    dateTime: "2026-05-05",
    readTime: "5 мин",
    coverImage: "/blog/samovykupy-2026-rabotaet-ili-net.png",
    gradient: "from-gold-via/20 via-gold-to/10 to-transparent",
    imageAlt: "Стратегия самовыкупов для продвижения карточек товара на маркетплейсах",
  },
];
