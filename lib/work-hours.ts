import { WORK_HOURS } from "./contacts";

export const WORK_TIMEZONE = "Europe/Moscow";
export const WORK_OPEN = { hour: 10, minute: 0 };
export const WORK_CLOSE = { hour: 20, minute: 0 };

export type WorkHoursStatus = {
  isOpen: boolean;
  scheduleLabel: string;
  statusLabel: string;
  nextChangeLabel: string;
};

function getMoscowMinutes(now: Date): number {
  const formatter = getMoscowTimeFormatter();
  const parts = Object.fromEntries(
    formatter.formatToParts(now).map((part) => [part.type, part.value]),
  );

  return Number(parts.hour) * 60 + Number(parts.minute);
}

let moscowTimeFormatter: Intl.DateTimeFormat | undefined;

function getMoscowTimeFormatter(): Intl.DateTimeFormat {
  if (!moscowTimeFormatter) {
    moscowTimeFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: WORK_TIMEZONE,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  }
  return moscowTimeFormatter;
}

function formatClock(hour: number, minute: number): string {
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/** Статус «открыто / закрыто» по московскому времени (ПН–ВС 10:00–20:00). */
export function getWorkHoursStatus(now = new Date()): WorkHoursStatus {
  const nowMinutes = getMoscowMinutes(now);
  const openMinutes = WORK_OPEN.hour * 60 + WORK_OPEN.minute;
  const closeMinutes = WORK_CLOSE.hour * 60 + WORK_CLOSE.minute;
  const openTime = formatClock(WORK_OPEN.hour, WORK_OPEN.minute);
  const closeTime = formatClock(WORK_CLOSE.hour, WORK_CLOSE.minute);

  if (nowMinutes >= openMinutes && nowMinutes < closeMinutes) {
    return {
      isOpen: true,
      scheduleLabel: WORK_HOURS,
      statusLabel: "Сейчас открыто",
      nextChangeLabel: `Закроемся в\u00A0${closeTime}`,
    };
  }

  if (nowMinutes < openMinutes) {
    return {
      isOpen: false,
      scheduleLabel: WORK_HOURS,
      statusLabel: "Сейчас закрыто",
      nextChangeLabel: `Откроемся сегодня в\u00A0${openTime}`,
    };
  }

  return {
    isOpen: false,
    scheduleLabel: WORK_HOURS,
    statusLabel: "Сейчас закрыто",
    nextChangeLabel: `Откроемся завтра в\u00A0${openTime}`,
  };
}
