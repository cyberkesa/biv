export const PHONE_DISPLAY = "+7 (985) 461-88-00";
export const PHONE_HREF = "tel:+79854618800";
export const PHONE_E164 = "+79854618800";
export const WHATSAPP_HREF = "https://wa.me/79854618800";
export const TELEGRAM_HREF = "https://t.me/bivrest";
export const EMAIL = "info@bivrest.ru";
export const EMAIL_HREF = "mailto:info@bivrest.ru";

/** Склад и офис — фактический адрес для клиентов */
export const ADDRESS_FULL =
  "Московская область, Ленинский городской округ, Варшавское шоссе, 21-й километр, с26";

export const ADDRESS_SHORT =
  "МО, Ленинский г.о., Варшавское шоссе, 21-й\u00A0км, с26";

export const ADDRESS_REGION =
  "Московская область, Ленинский городской округ";

export const ADDRESS_STREET = "Варшавское шоссе, 21-й\u00A0километр, с26";

export const WAREHOUSE_AREA = "500\u00A0м²";

export const WORK_HOURS = "ПН–ВС 10:00–20:00";

/** Координаты склада — для карты и schema.org */
export const GEO_LAT = 55.6017;
export const GEO_LNG = 37.7167;

export const YANDEX_MAPS_URL = `https://yandex.ru/maps/?text=${encodeURIComponent(ADDRESS_FULL)}&z=16`;

export const YANDEX_MAPS_ROUTE = `https://yandex.ru/maps/?rtext=~${encodeURIComponent(ADDRESS_FULL)}`;

export const YANDEX_MAP_EMBED = `https://yandex.ru/map-widget/v1/?ll=${GEO_LNG}%2C${GEO_LAT}&z=16&pt=${GEO_LNG}%2C${GEO_LAT},pm2orgl&text=${encodeURIComponent(ADDRESS_FULL)}`;
