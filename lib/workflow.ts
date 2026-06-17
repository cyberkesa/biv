import type { LucideIcon } from "lucide-react";
import {
  ClipboardCheck,
  Package,
  QrCode,
  RefreshCw,
  Search,
  Send,
  ShoppingBag,
  Truck,
  Warehouse,
} from "lucide-react";

export type WorkflowStep = {
  icon: LucideIcon;
  title: string;
  text: string;
};

/** Полный цикл работы — от поиска товара до отгрузки на площадки */
export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    icon: Search,
    title: "Поиск товара",
    text: "Подбираем позиции под\u00A0вашу нишу — на\u00A0рынках Москвы или\u00A0у\u00A0фабрик в\u00A0Китае.",
  },
  {
    icon: ShoppingBag,
    title: "Выкуп",
    text: "Покупаем партию на\u00A0рынке или\u00A0заказываем в\u00A0Китае — торгуемся и\u00A0фиксируем условия.",
  },
  {
    icon: Truck,
    title: "Забор груза",
    text: "Забираем товар с\u00A0рынков, у\u00A0поставщика или\u00A0из\u00A0карго — везём на\u00A0склад фулфилмента.",
  },
  {
    icon: Warehouse,
    title: "Приёмка на складе",
    text: "Принимаем партию, пересчитываем каждую единицу, фиксируем на\u00A0фото и\u00A0в\u00A0учёте.",
  },
  {
    icon: ClipboardCheck,
    title: "Проверка по\u00A0ТЗ",
    text: "Сверяем с\u00A0вашим техзаданием: комплектация, внешний вид, брак.",
  },
  {
    icon: RefreshCw,
    title: "Обмен брака",
    text: "Если нашли дефект — меняем у\u00A0поставщика на\u00A0исправный товар и\u00A0перепроверяем.",
  },
  {
    icon: Package,
    title: "Упаковка",
    text: "Упаковываем по\u00A0вашему ТЗ и\u00A0требованиям площадки — без\u00A0повреждений в\u00A0пути.",
  },
  {
    icon: QrCode,
    title: "Маркировка",
    text: "«Честный\u00A0ЗНАК», штрихкоды и\u00A0стикеры WB, Ozon, Яндекс\u00A0Маркет, Авито, М.Видео.",
  },
  {
    icon: Send,
    title: "Отгрузка",
    text: "Доставляем на\u00A0склады маркетплейсов — в\u00A0срок и\u00A0по\u00A0правилам приёмки.",
  },
];
