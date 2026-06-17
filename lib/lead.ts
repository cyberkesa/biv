export type LeadPayload = {
  name: string;
  phone: string;
  source: string;
  consent: boolean;
};

export type LeadValidationResult =
  | { ok: true; data: LeadPayload }
  | { ok: false; error: string };

const PHONE_DIGITS_MIN = 10;
const PHONE_DIGITS_MAX = 11;

export function normalizePhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");

  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
    return `+7${digits.slice(1)}`;
  }

  if (digits.length === 10) {
    return `+7${digits}`;
  }

  return null;
}

export function validateLeadInput(input: {
  name?: string;
  phone?: string;
  source?: string;
  consent?: boolean;
}): LeadValidationResult {
  const name = input.name?.trim() ?? "";
  const phoneRaw = input.phone?.trim() ?? "";
  const source = input.source?.trim() ?? "unknown";

  if (!input.consent) {
    return { ok: false, error: "Необходимо согласие на обработку данных" };
  }

  if (name.length < 2) {
    return { ok: false, error: "Укажите имя" };
  }

  const phone = normalizePhone(phoneRaw);
  if (!phone) {
    return { ok: false, error: "Укажите корректный номер телефона" };
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (digitCount < PHONE_DIGITS_MIN || digitCount > PHONE_DIGITS_MAX) {
    return { ok: false, error: "Укажите корректный номер телефона" };
  }

  return {
    ok: true,
    data: { name, phone, source, consent: true },
  };
}
