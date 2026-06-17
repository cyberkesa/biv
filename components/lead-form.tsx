"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { validateLeadInput } from "@/lib/lead";

type LeadFormProps = {
  title?: string;
  source?: string;
};

export function LeadForm({ title, source = "website" }: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const nameId = useId();
  const phoneId = useId();
  const consentId = useId();

  const canSubmit =
    consent && name.trim() !== "" && phone.trim() !== "" && !submitting;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const validation = validateLeadInput({
      name,
      phone,
      source,
      consent,
    });

    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });

      const data = (await response.json().catch(() => null)) as
        | { error?: string }
        | null;

      if (!response.ok) {
        setError(data?.error ?? "Не удалось отправить заявку");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("Сеть недоступна. Попробуйте позвонить нам.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="glass-card rounded-4xl card-p text-center">
        <p className="font-heading text-xl font-semibold text-foreground">
          Спасибо! Заявка принята
        </p>
        <p className="mt-2 text-sm text-muted">
          Мы свяжемся с&nbsp;вами в&nbsp;ближайшее время.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card flex flex-col gap-4 rounded-4xl card-p"
    >
      {title && (
        <h3 className="font-heading text-xl font-semibold text-foreground">
          {title}
        </h3>
      )}

      <label htmlFor={nameId} className="sr-only">
        Ваше имя
      </label>
      <input
        id={nameId}
        name="name"
        type="text"
        autoComplete="name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Ваше имя"
        className="glass rounded-2xl px-4 py-3 text-foreground placeholder:text-muted focus:border-gold focus:outline-none"
      />
      <label htmlFor={phoneId} className="sr-only">
        Телефон
      </label>
      <input
        id={phoneId}
        name="phone"
        type="tel"
        autoComplete="tel"
        inputMode="tel"
        required
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Телефон"
        className="glass rounded-2xl px-4 py-3 text-foreground placeholder:text-muted focus:border-gold focus:outline-none"
      />

      <label
        htmlFor={consentId}
        className="flex cursor-pointer items-start gap-3 text-xs leading-snug text-muted sm:text-sm"
      >
        <input
          id={consentId}
          name="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
        />
        <span>
          Я&nbsp;согласен на&nbsp;обработку персональных данных
          в&nbsp;соответствии с&nbsp;
          <Link
            href="/privacy-policy"
            className="text-gold underline-offset-4 hover:underline"
          >
            Политикой конфиденциальности
          </Link>
        </span>
      </label>

      {error && (
        <p className="text-sm text-gold" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={!canSubmit}
        className="btn-gold rounded-full px-6 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
      >
        {submitting ? "Отправляем…" : "Отправить заявку"}
      </button>
    </form>
  );
}
