import type { LucideIcon } from "lucide-react";
import {
  Box,
  ClipboardCheck,
  Globe,
  Package,
  QrCode,
  Search,
  Shield,
  Truck,
  Warehouse,
} from "lucide-react";
import type { FaqItem } from "@/lib/structured-data";

export type ServiceStep = { title: string; text: string };
export type ServicePriceRow = { label: string; value: string; note?: string };

export type ServiceLandingContent = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  schema: {
    name: string;
    description: string;
    serviceType: string;
    lowPrice: string;
    highPrice?: string;
  };
  badge: string;
  h1: string;
  h1Accent: string;
  subtitle: string;
  benefits: { icon: LucideIcon; title: string; text: string }[];
  steps: ServiceStep[];
  pricingTitle: string;
  pricingIntro: string;
  pricing: ServicePriceRow[];
  faq: FaqItem[];
  formTitle: string;
  relatedHref?: string;
  relatedLabel?: string;
};

export const FULFILLMENT_WB: ServiceLandingContent = {
  slug: "fulfillment-wb",
  metaTitle: "Фулфилмент для Wildberries | БИВРЁСТ",
  metaDescription:
    "Фулфилмент для WB: приёмка, хранение, маркировка Честный ЗНАК, упаковка по стандартам Wildberries и отгрузка на склады. От 30 ₽ за единицу.",
  schema: {
    name: "Фулфилмент для Wildberries",
    description:
      "Фулфилмент полного цикла для Wildberries: приёмка, хранение, маркировка «Честный ЗНАК», упаковка и доставка на склады WB.",
    serviceType: "Фулфилмент для маркетплейсов",
    lowPrice: "30",
    highPrice: "90",
  },
  badge: "Wildberries",
  h1: "Фулфилмент для",
  h1Accent: "Wildberries",
  subtitle:
    "Приёмка, «Честный\u00A0ЗНАК», упаковка по\u00A0стандартам WB и\u00A0отгрузка на\u00A0склады — вы\u00A0занимаетесь продажами, мы\u00A0берём логистику и\u00A0ответственность за\u00A0товар.",
  benefits: [
    {
      icon: Warehouse,
      title: "Склад 500\u00A0м²",
      text: "Собственная площадь в\u00A0МО: хранение, сортировка и\u00A0обработка без\u00A0очередей на\u00A0сторонних площадках.",
    },
    {
      icon: QrCode,
      title: "Маркировка под WB",
      text: "КИЗ, «Честный\u00A0ЗНАК», стикеры поставки — проверяем сканером до\u00A0отгрузки.",
    },
    {
      icon: Package,
      title: "Упаковка без возвратов",
      text: "Пупырка, короб, этикетка — по\u00A0актуальным требованиям Wildberries, чтобы не\u00A0развернули на\u00A0приёмке.",
    },
    {
      icon: Shield,
      title: "Материальная ответственность",
      text: "Договор, страховка, видеонаблюдение и\u00A0фото каждой приёмки.",
    },
    {
      icon: Truck,
      title: "FBS и FBO",
      text: "Сборка заказов FBS в\u00A0день поступления и\u00A0поставки FBO по\u00A0графику.",
    },
    {
      icon: ClipboardCheck,
      title: "Контроль брака",
      text: "Сверка с\u00A0ТЗ клиента. Брак меняем у\u00A0поставщика и\u00A0перепроверяем перед\u00A0упаковкой.",
    },
  ],
  steps: [
    {
      title: "Бриф и расчёт",
      text: "Считаем тариф под\u00A0ваш объём: SKU, средний чек, FBS/FBO, маркировка.",
    },
    {
      title: "Приёмка на склад",
      text: "Принимаем партию, фотофиксация, заносим в\u00A0учёт.",
    },
    {
      title: "Обработка и упаковка",
      text: "Маркировка, комплектация, упаковка по\u00A0стандартам WB.",
    },
    {
      title: "Отгрузка",
      text: "Доставка на\u00A0склад Wildberries или\u00A0отправка FBS покупателю.",
    },
  ],
  pricingTitle: "Ориентиры по тарифам WB",
  pricingIntro: "Точная цена — после брифа. Ниже типовые операции для селлера одежды и\u00A0товаров широкого потребления.",
  pricing: [
    { label: "Приёмка и пересчёт", value: "от 15\u00A0₽/ед." },
    { label: "Хранение", value: "от 3\u00A0₽/ед./сут." },
    { label: "Маркировка КИЗ", value: "от 8\u00A0₽/ед." },
    { label: "Упаковка FBS", value: "от 30\u00A0₽/ед." },
    { label: "Паллетирование FBO", value: "от 500\u00A0₽/паллета" },
    { label: "Комплекс «под ключ»", value: "от 30\u00A0₽/ед.", note: "зависит от объёма" },
  ],
  faq: [
    {
      question: "Работаете только с Wildberries?",
      answer:
        "Нет, работаем со\u00A0всеми крупными площадками. На\u00A0этой странице — процесс под\u00A0требования именно WB.",
    },
    {
      question: "Сколько занимает первая отгрузка?",
      answer:
        "После приёмки партии — 1–3\u00A0рабочих дня до\u00A0отправки на\u00A0склад WB при\u00A0готовых кодах маркировки.",
    },
    {
      question: "Можно привезти товар самостоятельно?",
      answer:
        "Да, склад на\u00A0Варшавском шоссе — приезжайте без\u00A0записи в\u00A0рабочее время.",
    },
  ],
  formTitle: "Рассчитать фулфилмент для\u00A0WB",
  relatedHref: "/services/fulfillment-ozon",
  relatedLabel: "Фулфилмент для Ozon →",
};

export const FULFILLMENT_OZON: ServiceLandingContent = {
  slug: "fulfillment-ozon",
  metaTitle: "Фулфилмент для Ozon | БИВРЁСТ",
  metaDescription:
    "Фулфилмент для Ozon: FBO и FBS, маркировка, упаковка по стандартам площадки, доставка на склады Ozon. Склад в Московской области.",
  schema: {
    name: "Фулфилмент для Ozon",
    description:
      "Фулфилмент для Ozon: приёмка, хранение, маркировка, упаковка по стандартам площадки и отгрузка FBO/FBS.",
    serviceType: "Фулфилмент для маркетплейсов",
    lowPrice: "30",
    highPrice: "95",
  },
  badge: "Ozon",
  h1: "Фулфилмент для",
  h1Accent: "Ozon",
  subtitle:
    "FBO и\u00A0FBS под\u00A0контролем: приёмка, «Честный\u00A0ЗНАК», упаковка по\u00A0правилам Ozon и\u00A0своевременная отгрузка — без\u00A0штрафов за\u00A0просрочку.",
  benefits: [
    {
      icon: Box,
      title: "FBO-поставки",
      text: "Сборка, паллетирование, документы и\u00A0доставка на\u00A0склады Ozon по\u00A0слотам.",
    },
    {
      icon: Truck,
      title: "FBS за 24 часа",
      text: "Сборка и\u00A0передача в\u00A0доставку в\u00A0день заказа при\u00A0поступлении до\u00A016:00.",
    },
    {
      icon: QrCode,
      title: "Маркировка и этикетки",
      text: "Штрихкоды Ozon, «Честный\u00A0ЗНАК», проверка сканером перед\u00A0отгрузкой.",
    },
    {
      icon: Package,
      title: "Упаковка под приёмку",
      text: "Соответствие карточке, комплектация, защита хрупкого — по\u00A0чек‑листу площадки.",
    },
    {
      icon: Shield,
      title: "Ответственность за товар",
      text: "Договор, страховка, видеофиксация — ваши остатки под\u00A0контролем.",
    },
    {
      icon: Warehouse,
      title: "Склад рядом с МКАД",
      text: "МО, Варшавское шоссе — удобная выгрузка и\u00A0быстрая логистика по\u00A0Москве.",
    },
  ],
  steps: [
    {
      title: "Аудит карточек",
      text: "Сверяем требования Ozon к\u00A0упаковке и\u00A0маркировке под\u00A0ваши SKU.",
    },
    {
      title: "Приёмка",
      text: "Пересчёт, фото, занесение в\u00A0учёт.",
    },
    {
      title: "Подготовка",
      text: "Маркировка, комплектация, упаковка.",
    },
    {
      title: "Отгрузка FBO/FBS",
      text: "Передача в\u00A0Ozon или\u00A0курьерскую службу в\u00A0срок.",
    },
  ],
  pricingTitle: "Ориентиры по тарифам Ozon",
  pricingIntro: "Финальный тариф зависит от категории, габаритов и\u00A0объёма заказов.",
  pricing: [
    { label: "Приёмка", value: "от 15\u00A0₽/ед." },
    { label: "Хранение", value: "от 3\u00A0₽/ед./сут." },
    { label: "Сборка FBS", value: "от 32\u00A0₽/ед." },
    { label: "FBO-поставка", value: "от 45\u00A0₽/ед." },
    { label: "Маркировка", value: "от 8\u00A0₽/ед." },
    { label: "Комплекс", value: "от 30\u00A0₽/ед." },
  ],
  faq: [
    {
      question: "Чем FBO отличается от FBS в вашем тарифе?",
      answer:
        "FBO — паллеты и\u00A0поставки на\u00A0склад Ozon. FBS — сборка под\u00A0каждый заказ покупателя. Считаем отдельно или\u00A0комплексом.",
    },
    {
      question: "Помогаете с возвратами?",
      answer:
        "Да, принимаем возвраты на\u00A0склад, проверяем состояние и\u00A0готовим к\u00A0повторной продаже.",
    },
    {
      question: "Есть интеграция с кабинетом Ozon?",
      answer:
        "Работаем по\u00A0выгрузкам заказов и\u00A0остатков — детали согласуем на\u00A0брифе.",
    },
  ],
  formTitle: "Рассчитать фулфилмент для\u00A0Ozon",
  relatedHref: "/services/fulfillment-wb",
  relatedLabel: "Фулфилмент для Wildberries →",
};

export const CHINA_SOURCING: ServiceLandingContent = {
  slug: "china-sourcing",
  metaTitle: "Байер и выкуп товаров в Китае | БИВРЁСТ",
  metaDescription:
    "Байер в Китае под ключ: поиск фабрики, проверка образца, выкуп партии и карго до склада в Московской области. Без языкового барьера.",
  schema: {
    name: "Байер в Китае",
    description:
      "Услуги байера в Китае: поиск поставщиков, проверка качества, выкуп и доставка карго до склада.",
    serviceType: "Байер и закупки в Китае",
    lowPrice: "5000",
    highPrice: "50000",
  },
  badge: "Китай → РФ",
  h1: "Байер в",
  h1Accent: "Китае",
  subtitle:
    "Поиск фабрики, проверка образца, выкуп партии и\u00A0карго до\u00A0склада — один подрядчик от\u00A0переговоров в\u00A0Гуанчжоу до\u00A0приёмки в\u00A0МО.",
  benefits: [
    {
      icon: Search,
      title: "Поиск поставщика",
      text: "1688, Alibaba, выставки — отбираем 3–5 фабрик под\u00A0ваше техзадание.",
    },
    {
      icon: ClipboardCheck,
      title: "Контроль качества",
      text: "Образец, инспекция на\u00A0фабрике, фото и\u00A0видеоотчёт до\u00A0отправки.",
    },
    {
      icon: Globe,
      title: "Переговоры и выкуп",
      text: "Цена, MOQ, сроки, упаковка под\u00A0маркетплейс — на\u00A0китайском, без\u00A0посредников-сюрпризов.",
    },
    {
      icon: Truck,
      title: "Карго и белая логистика",
      text: "Подбираем схему под\u00A0объём: авиа 7–12\u00A0дней, авто 18–25\u00A0дней.",
    },
    {
      icon: Warehouse,
      title: "Приёмка в России",
      text: "Сверка с\u00A0образцом на\u00A0складе Биврёст — сразу в\u00A0фулфилмент.",
    },
    {
      icon: Shield,
      title: "Прозрачность",
      text: "Инвойс, спецификация, трек — на\u00A0каждом этапе.",
    },
  ],
  steps: [
    {
      title: "Техзадание",
      text: "Фото, размерная сетка, материал, тираж, бюджет.",
    },
    {
      title: "Подбор фабрик",
      text: "Shortlist, образцы, сравнение условий.",
    },
    {
      title: "Производство и QC",
      text: "Контроль партии, упаковка под\u00A0РФ.",
    },
    {
      title: "Доставка и приёмка",
      text: "Карго до\u00A0склада, проверка, передача в\u00A0фулфилмент.",
    },
  ],
  pricingTitle: "Стоимость услуг байера",
  pricingIntro: "Комиссия байера и\u00A0логистика считаются отдельно — озвучим до\u00A0оплаты партии.",
  pricing: [
    { label: "Поиск и переговоры", value: "от 5\u00A0000\u00A0₽/проект" },
    { label: "Инспекция на фабрике", value: "от 8\u00A0000\u00A0₽/визит" },
    { label: "Сопровождение заказа", value: "3–8% от суммы инвойса" },
    { label: "Карго авиа", value: "от $4/кг", note: "7–12 дней" },
    { label: "Карго авто", value: "от $2/кг", note: "18–25 дней" },
    { label: "Консолидация", value: "от 500\u00A0₽/место" },
  ],
  faq: [
    {
      question: "Можно заказать только карго без байера?",
      answer:
        "Да, если поставщик уже найден — заберём, проверим упаковку и\u00A0доставим на\u00A0склад.",
    },
    {
      question: "Какие категории возите?",
      answer:
        "Одежда, аксессуары, товары для дома, косметика — уточняем на\u00A0брифе под\u00A0сертификацию.",
    },
    {
      question: "Сразу можно на фулфилмент?",
      answer:
        "Да, принимаем партию на\u00A0склад и\u00A0готовим к\u00A0отгрузке на\u00A0площадки без\u00A0лишних перевозок.",
    },
  ],
  formTitle: "Заявка на байера в\u00A0Китае",
  relatedHref: "/services/fulfillment-wb",
  relatedLabel: "Фулфилмент для Wildberries →",
};
