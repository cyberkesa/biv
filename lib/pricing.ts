export type PriceRow = {
  label: string;
  value: string;
  valueSecondary?: string;
  icon?: string; // lucide-react icon name
};

export type PriceSection = {
  id: string;
  title: string;
  subtitle?: string;
  footnote?: string;
  columnLabels?: [string, string];
  rows: PriceRow[];
};

export type PriceCategory = {
  id: string;
  title: string;
  sections: PriceSection[];
};

export const PRICING_NAV: { id: string; label: string }[] = [
  { id: "packaging", label: "Упаковка" },
  { id: "bags", label: "Пакеты" },
  { id: "bubble-stretch", label: "ВПП и стрейч" },
  { id: "qc", label: "Проверка брака" },
  { id: "extra", label: "Доп. услуги" },
  { id: "fbs", label: "FBS" },
  { id: "fbo", label: "FBO" },
  { id: "wb-logistics", label: "Логистика WB" },
];

export const PRICING_CATEGORIES: PriceCategory[] = [
  {
    id: "packaging",
    title: "Упаковка товара",
    sections: [
      {
        id: "pack-base",
        title: "Базовые операции",
        rows: [
          { label: "Приёмка товара (количество, отсутствие внешнего брака, сортировка)", value: "5 ₽", icon: "CheckSquare2" },
          { label: "Маркировка товара", value: "5 ₽", icon: "Tag" },
          { label: "Маркировка поставки (WB)", value: "6 ₽", icon: "Tag" },
          { label: "Маркировка «Честный\u00A0ЗНАК»", value: "6 ₽", icon: "Tag" },
          { label: "Скотч с одной стороны", value: "от 3 ₽", icon: "Package" },
          { label: "Скотч с двух сторон", value: "от 5 ₽", icon: "Package" },
          { label: "Скотч с трёх сторон", value: "от 10 ₽", icon: "Package" },
          { label: "Упаковка в пакет клиента", value: "11 ₽", icon: "Package" },
          { label: "Упаковка в короб клиента (сборка и упаковка короба)", value: "13 ₽", icon: "Box" },
          {
            label: "Сборка комплекта, вложение товара и доп. продукции (до 1\u00A0ед., каждая след. — 3\u00A0₽)",
            value: "от 4 ₽",
            icon: "Package"
          },
          { label: "Сортировка товара по коробам (микс-короба)", value: "4 ₽", icon: "Filter" },
          { label: "Сборка короба (грузоместа)", value: "30 ₽", icon: "Box" },
          { label: "Снятие / прикрепление бирки", value: "от 4 ₽", icon: "Tag" },
          { label: "Наклейка дополнительного стикера", value: "от 3 ₽", icon: "Sticker" },
        ],
      },
    ],
  },
  {
    id: "bags",
    title: "Упаковка в пакеты",
    sections: [
      {
        id: "courier-bags",
        title: "Курьер-пакет",
        rows: [
          { label: "Пакет 10×15", value: "2 ₽", icon: "Mail" },
          { label: "Пакет 11×21 / 12×24 / 15×21", value: "3 ₽", icon: "Mail" },
          { label: "Пакет 17×24 / 19×24", value: "4 ₽", icon: "Mail" },
          { label: "Пакет 22×32", value: "6 ₽", icon: "Mail" },
          { label: "Пакет 24×32", value: "7 ₽", icon: "Mail" },
          { label: "Пакет 30×40", value: "8 ₽", icon: "Mail" },
          { label: "Пакет 40×50", value: "15 ₽", icon: "Mail" },
          { label: "Пакет 50×60", value: "20 ₽", icon: "Mail" },
          { label: "Пакет 50×70", value: "30 ₽", icon: "Mail" },
          { label: "Пакет 60×60", value: "28 ₽", icon: "Mail" },
          { label: "Пакет 80×60", value: "36 ₽", icon: "Mail" },
        ],
      },
      {
        id: "zip-bags",
        title: "ZIP-пакет",
        rows: [
          { label: "Пакет 10×15", value: "4 ₽", icon: "Lock" },
          { label: "Пакет 15×20", value: "6 ₽", icon: "Lock" },
          { label: "Пакет 18×25", value: "6 ₽", icon: "Lock" },
          { label: "Пакет 20×20", value: "7 ₽", icon: "Lock" },
          { label: "Пакет 20×25", value: "6 ₽", icon: "Lock" },
          { label: "Пакет 20×30", value: "7 ₽", icon: "Lock" },
          { label: "Пакет 24×32", value: "8 ₽", icon: "Lock" },
          { label: "Пакет 25×25", value: "8 ₽", icon: "Lock" },
          { label: "Пакет 25×30", value: "8 ₽", icon: "Lock" },
          { label: "Пакет 25×35", value: "10 ₽", icon: "Lock" },
          { label: "Пакет 30×35", value: "11 ₽", icon: "Lock" },
          { label: "Пакет 30×40", value: "12 ₽", icon: "Lock" },
          { label: "Пакет 35×40", value: "13 ₽", icon: "Lock" },
          { label: "Пакет 35×45", value: "14 ₽", icon: "Lock" },
          { label: "Пакет 40×50", value: "16 ₽", icon: "Lock" },
          { label: "Пакет 40×60", value: "18 ₽", icon: "Lock" },
          { label: "Пакет 45×65", value: "23 ₽", icon: "Lock" },
          { label: "Пакет 50×60", value: "22 ₽", icon: "Lock" },
          { label: "Пакет 50×70", value: "28 ₽", icon: "Lock" },
          { label: "Пакет 60×70", value: "36 ₽", icon: "Lock" },
        ],
      },
    ],
  },
  {
    id: "bubble-stretch",
    title: "ВПП и стрейч",
    sections: [
      {
        id: "vpp",
        title: "Упаковка ВПП",
        rows: [
          { label: "ВПП до 20\u00A0см", value: "15 ₽", icon: "Layers" },
          { label: "ВПП до 30\u00A0см", value: "20 ₽", icon: "Layers" },
          { label: "ВПП до 40\u00A0см", value: "25 ₽", icon: "Layers" },
          { label: "ВПП до 50\u00A0см", value: "28 ₽", icon: "Layers" },
          { label: "ВПП до 60\u00A0см", value: "33 ₽", icon: "Layers" },
          { label: "ВПП до 70\u00A0см", value: "38 ₽", icon: "Layers" },
          { label: "ВПП до 80\u00A0см", value: "43 ₽", icon: "Layers" },
          { label: "ВПП до 90\u00A0см", value: "48 ₽", icon: "Layers" },
          { label: "ВПП до 100\u00A0см", value: "53 ₽", icon: "Layers" },
          { label: "ВПП индивидуального размера", value: "договорная", icon: "Layers" },
        ],
      },
      {
        id: "stretch",
        title: "Упаковка стрейч",
        rows: [
          { label: "Стрейч до 20\u00A0см", value: "11 ₽", icon: "Layers" },
          { label: "Стрейч до 30\u00A0см", value: "14 ₽", icon: "Layers" },
          { label: "Стрейч до 40\u00A0см", value: "16 ₽", icon: "Layers" },
          { label: "Стрейч до 50\u00A0см", value: "18 ₽", icon: "Layers" },
          { label: "Стрейч до 60\u00A0см", value: "20 ₽", icon: "Layers" },
          { label: "Стрейч до 70\u00A0см", value: "23 ₽", icon: "Layers" },
          { label: "Стрейч до 80\u00A0см", value: "25 ₽", icon: "Layers" },
          { label: "Стрейч до 90\u00A0см", value: "26 ₽", icon: "Layers" },
          { label: "Стрейч до 100\u00A0см", value: "30 ₽", icon: "Layers" },
        ],
      },
    ],
  },
  {
    id: "qc",
    title: "Проверка брака",
    sections: [
      {
        id: "qc-list",
        title: "Проверка",
        footnote:
          "Стоимость зависит от сложности проверки и количества комплектующих. Услуги проверки брака также относятся к возвратным товарам.",
        rows: [
          { label: "Проверка на брак визуальная", value: "от 10 ₽", icon: "Eye" },
          { label: "Проверка на брак и удаление видимых дефектов", value: "от 12 ₽", icon: "Eye" },
          { label: "Проверка на комплектность", value: "от 10 ₽", icon: "CheckSquare2" },
          { label: "Проверка на брак и комплектность", value: "от 13 ₽", icon: "CheckSquare2" },
          { label: "Проверка на брак по личному ТЗ", value: "от 28 ₽", icon: "FileText" },
          { label: "Проверка на брак электроприборов", value: "от 23 ₽", icon: "Zap" },
        ],
      },
    ],
  },
  {
    id: "extra",
    title: "Дополнительные услуги",
    sections: [
      {
        id: "extra-list",
        title: "Услуги и хранение",
        rows: [
          { label: "Снятие замеров товара (вес и размер)", value: "35 ₽", icon: "Ruler" },
          { label: "Фото на белом фоне", value: "50 ₽", icon: "Camera" },
          { label: "Создание ШК товара", value: "500 ₽", icon: "Barcode" },
          { label: "Оформление поставки товара (1 заявка)", value: "500 ₽", icon: "FileText" },
          { label: "Услуги типографии", value: "от 20 ₽", icon: "Printer" },
          { label: "Создание макета индивидуального стикера", value: "250 ₽", icon: "Sticker" },
          { label: "Хранение: 1 короб (60×40×40), сутки", value: "50 ₽", icon: "Archive" },
          { label: "Хранение: до 1\u00A0м³, сутки", value: "75 ₽", icon: "Archive" },
          { label: "Хранение: паллет (до 2\u00A0м³), сутки", value: "150 ₽", icon: "Archive" },
        ],
      },
    ],
  },
  {
    id: "fbs",
    title: "Логистика FBS",
    sections: [
      {
        id: "fbs-pickup-pvz",
        title: "Забор товара с ПВЗ (возвраты / доставка)",
        rows: [
          { label: "До 5\u00A0ед. (до 40\u00A0см по большей стороне)", value: "30 ₽/ед.", icon: "Truck" },
          { label: "До 5\u00A0ед. (до 100\u00A0см по большей стороне)", value: "50 ₽/ед.", icon: "Truck" },
          { label: "До 0,5\u00A0м³ (до 5 коробов 60×40×40)", value: "250 ₽", icon: "Box" },
          { label: "До 1\u00A0м³ (до 10 коробов 60×40×40)", value: "500 ₽", icon: "Box" },
          { label: "Паллет (2\u00A0м³)", value: "1\u00A0000 ₽", icon: "Package" },
        ],
      },
      {
        id: "fbs-pickup-market",
        title: "Забор товара с оптового рынка",
        rows: [
          { label: "До 5\u00A0ед. (до 40\u00A0см по большей стороне)", value: "60 ₽/ед.", icon: "Truck" },
          { label: "До 5\u00A0ед. (до 100\u00A0см по большей стороне)", value: "100 ₽/ед.", icon: "Truck" },
          { label: "До 0,5\u00A0м³ (до 5 коробов 60×40×40)", value: "1\u00A0000 ₽", icon: "Box" },
          { label: "До 1\u00A0м³ (до 10 коробов 60×40×40)", value: "1\u00A0500 ₽", icon: "Box" },
          { label: "Паллет (2\u00A0м³)", value: "2\u00A0800 ₽", icon: "Package" },
        ],
      },
      {
        id: "fbs-other",
        title: "Забор и отгрузка",
        rows: [
          { label: "Забор товара с площадки карго", value: "от 3\u00A0500 ₽", icon: "Truck" },
          { label: "Забор товара по Москве и МО", value: "договорная", icon: "MapPin" },
          { label: "Отгрузка WB (склад Коледино): до 30\u00A0см", value: "60 ₽", icon: "Send" },
          { label: "Отгрузка WB (склад Коледино): до 40\u00A0см", value: "80 ₽", icon: "Send" },
          { label: "Отгрузка WB (склад Коледино): до 50\u00A0см", value: "100 ₽", icon: "Send" },
          { label: "Отгрузка WB (склад Коледино): до 100\u00A0см", value: "150 ₽", icon: "Send" },
          { label: "Отгрузка WB (склад Коледино): свыше 100\u00A0см", value: "индивидуально", icon: "Send" },
          { label: "Отгрузка Ozon/WB (ПВЗ): от 1 до 10\u00A0ед.", value: "50 ₽", icon: "Send" },
          { label: "Отгрузка Ozon/WB (ПВЗ): от 10 до 30\u00A0ед.", value: "35 ₽", icon: "Send" },
          { label: "Отгрузка Ozon/WB (ПВЗ): от 30\u00A0ед.", value: "20 ₽", icon: "Send" },
        ],
        footnote: "Логистика мелкогабаритных товаров рассчитывается индивидуально.",
      },
    ],
  },
  {
    id: "fbo",
    title: "Логистика FBO",
    sections: [
      {
        id: "fbo-pickup",
        title: "Забор и возврат",
        rows: [
          { label: "Забор с оптового рынка: Южные ворота", value: "1\u00A0500 ₽/м³", icon: "Truck" },
          { label: "Забор с оптового рынка: ТЯК / Садовод", value: "2\u00A0000 ₽/м³", icon: "Truck" },
          { label: "Забор с площадки карго", value: "от 3\u00A0500 ₽", icon: "Truck" },
          { label: "Забор по Москве и МО", value: "договорная", icon: "MapPin" },
          { label: "Возврат брака поставщику: до 0,5\u00A0м³", value: "500 ₽", icon: "RotateCw" },
          { label: "Возврат брака поставщику: до 1\u00A0м³", value: "1\u00A0000 ₽", icon: "RotateCw" },
          { label: "Возврат брака поставщику: паллет (2\u00A0м³)", value: "2\u00A0000 ₽", icon: "RotateCw" },
          { label: "Разгрузка / погрузка (самостоятельная доставка клиентом)", value: "500 ₽/м³", icon: "Download" },
          { label: "Паллет", value: "350 ₽", icon: "Package" },
          { label: "Упаковка паллета (стрейч)", value: "500 ₽", icon: "Layers" },
        ],
        footnote: "Въезд машины на территорию площадки карго оплачивается отдельно.",
      },
      {
        id: "fbo-ozon-vnukovo",
        title: "Отгрузка Ozon ВРЦ Внуково 2 ХАБ",
        rows: [
          { label: "До 5 коробов 60×40×40 или 0,5\u00A0м³", value: "1\u00A0150 ₽", icon: "Package" },
          { label: "До 1\u00A0м³", value: "2\u00A0300 ₽", icon: "Package" },
          { label: "Паллет (2\u00A0м³)", value: "3\u00A0800 ₽", icon: "Package" },
        ],
      },
      {
        id: "fbo-ozon-pushkino",
        title: "Отгрузка Ozon (Пушкино / Гривно)",
        rows: [
          { label: "До 5 коробов 60×40×40 или 0,5\u00A0м³", value: "1\u00A0300 ₽", icon: "Package" },
          { label: "До 1\u00A0м³", value: "2\u00A0600 ₽", icon: "Package" },
          { label: "Паллет (2\u00A0м³)", value: "4\u00A0500 ₽", icon: "Package" },
        ],
      },
    ],
  },
  {
    id: "wb-logistics",
    title: "Логистика WB",
    sections: [
      {
        id: "wb-routes",
        title: "Отгрузки на склады Wildberries",
        subtitle: "Отгрузки осуществляются в соответствии с конкретным графиком.",
        columnLabels: ["Короб", "Паллет"],
        rows: [
          { label: "Алексин (Тула)", value: "700 ₽", valueSecondary: "4\u00A0000 ₽", icon: "Truck" },
          { label: "Воронеж", value: "900 ₽", valueSecondary: "6\u00A0500 ₽", icon: "Truck" },
          { label: "Екатеринбург", value: "1\u00A0800 ₽", valueSecondary: "10\u00A0500 ₽", icon: "Truck" },
          { label: "Казань", value: "900 ₽", valueSecondary: "7\u00A0000 ₽", icon: "Truck" },
          { label: "Коледино", value: "600 ₽", valueSecondary: "3\u00A0500 ₽", icon: "Truck" },
          { label: "Котовск", value: "850 ₽", valueSecondary: "5\u00A0500 ₽", icon: "Truck" },
          { label: "Краснодар", value: "950 ₽", valueSecondary: "7\u00A0500 ₽", icon: "Truck" },
          { label: "Невинномысск", value: "1\u00A0050 ₽", valueSecondary: "8\u00A0500 ₽", icon: "Truck" },
          { label: "Новосемейкино", value: "950 ₽", valueSecondary: "7\u00A0500 ₽", icon: "Truck" },
          { label: "Новосибирск*", value: "2\u00A0500 ₽", valueSecondary: "12\u00A0500 ₽", icon: "Truck" },
          { label: "Обухово", value: "700 ₽", valueSecondary: "4\u00A0500 ₽", icon: "Truck" },
          { label: "Подольск / Подольск-3 / Подольск-4", value: "700 ₽", valueSecondary: "4\u00A0500 ₽", icon: "Truck" },
          { label: "Рязань", value: "650 ₽", valueSecondary: "4\u00A0000 ₽", icon: "Truck" },
          { label: "Челябинск*", value: "2\u00A0500 ₽", valueSecondary: "10\u00A0500 ₽", icon: "Truck" },
          { label: "Электросталь", value: "600 ₽", valueSecondary: "3\u00A0500 ₽", icon: "Truck" },
        ],
        footnote:
          "* Перед бронированием согласуйте дату отгрузки с менеджером. Отгрузка от 2 коробов.",
      },
    ],
  },
];

export const SERVICE_LANDING_LINKS = [
  { href: "/services/fulfillment-wb", label: "Фулфилмент Wildberries" },
  { href: "/services/fulfillment-ozon", label: "Фулфилмент Ozon" },
  { href: "/services/china-sourcing", label: "Байер в Китае" },
];
