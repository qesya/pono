"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { content } from "@/lib/content";

/* ─── Schema Zod ────────────────────────────────────────────────────── */

const v = content.emailCapture.validation;

const subscribeSchema = z.object({
  name: z.string().optional(),
  email: z
    .string()
    .min(1, v.emailRequired)
    .email(v.emailInvalid),
  category: z.enum(
    ["business_owner", "restaurant_operator", "certifier"] as const,
    { message: v.categoryRequired }
  ),
  privacy: z
    .boolean()
    .refine((val) => val === true, { message: v.privacyRequired }),
});

type FormValues = z.infer<typeof subscribeSchema>;

/* ─── Tipi di stato del form ─────────────────────────────────────────── */

type FormState = "idle" | "loading" | "success" | "error" | "duplicate";

/* ─── Componente ─────────────────────────────────────────────────────── */

export default function EmailCapture() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [serverMessage, setServerMessage] = useState<string>("");

  const ec = content.emailCapture;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(subscribeSchema),
  });

  const onSubmit = async (data: FormValues) => {
    setFormState("loading");
    setServerMessage("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (res.status === 409) {
        setFormState("duplicate");
        return;
      }

      if (!res.ok) {
        setServerMessage(json?.message ?? ec.error.generic);
        setFormState("error");
        return;
      }

      setFormState("success");
    } catch {
      setServerMessage(ec.error.generic);
      setFormState("error");
    }
  };

  /* ─── Stato success ───────────────────────────────────────────────── */

  if (formState === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-4 rounded-2xl border border-accent-light bg-accent-light px-8 py-12 text-center"
      >
        <span className="text-4xl" aria-hidden="true">
          🎉
        </span>
        <h3 className="font-display text-2xl text-accent-dark">
          {ec.success.title}
        </h3>
        <p className="text-muted max-w-sm">{ec.success.message}</p>
      </div>
    );
  }

  /* ─── Stato duplicate ─────────────────────────────────────────────── */

  if (formState === "duplicate") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-4 rounded-2xl border border-brand-light bg-brand-light px-8 py-12 text-center"
      >
        <span className="text-4xl" aria-hidden="true">
          👋
        </span>
        <p className="text-brand-dark font-medium">{ec.error.duplicate}</p>
      </div>
    );
  }

  /* ─── Form ────────────────────────────────────────────────────────── */

  const isLoading = formState === "loading";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Modulo iscrizione lista d'attesa PONO"
      className="flex flex-col gap-6 w-full max-w-lg mx-auto"
    >
      {/* Nome (opzionale) */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name" className="text-sm font-medium text-pono-text">
          {ec.fields.name}
        </label>
        <input
          id="name"
          type="text"
          autoComplete="given-name"
          {...register("name")}
          disabled={isLoading}
          className="rounded-lg border border-border bg-surface px-4 py-3 text-sm text-pono-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent disabled:opacity-50 transition"
          placeholder="Mario"
        />
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-pono-text">
          {ec.fields.email}
          <span className="text-brand ml-0.5" aria-hidden="true">
            *
          </span>
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          {...register("email")}
          disabled={isLoading}
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`rounded-lg border px-4 py-3 text-sm text-pono-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent disabled:opacity-50 transition ${
            errors.email ? "border-red-400 bg-red-50" : "border-border bg-surface"
          }`}
          placeholder="mario@esempio.it"
        />
        {errors.email && (
          <p id="email-error" role="alert" className="text-xs text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Categoria */}
      <fieldset>
        <legend className="text-sm font-medium text-pono-text mb-3">
          {ec.fields.category}
          <span className="text-brand ml-0.5" aria-hidden="true">
            *
          </span>
        </legend>
        <div
          className="flex flex-col gap-3 sm:flex-row sm:gap-4"
          aria-invalid={errors.category ? "true" : "false"}
          aria-describedby={errors.category ? "category-error" : undefined}
        >
          {ec.categories.map((cat) => (
            <label
              key={cat.value}
              className="flex items-center gap-3 flex-1 cursor-pointer rounded-xl border border-border bg-surface px-4 py-3 text-sm text-pono-text has-[:checked]:border-brand has-[:checked]:bg-brand-light transition"
            >
              <input
                type="radio"
                value={cat.value}
                {...register("category")}
                disabled={isLoading}
                className="accent-brand h-4 w-4 shrink-0"
              />
              {cat.label}
            </label>
          ))}
        </div>
        {errors.category && (
          <p
            id="category-error"
            role="alert"
            aria-live="polite"
            className="mt-1.5 text-xs text-red-600"
          >
            {errors.category.message}
          </p>
        )}
      </fieldset>

      {/* Privacy */}
      <div className="flex flex-col gap-1.5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("privacy")}
            disabled={isLoading}
            aria-invalid={errors.privacy ? "true" : "false"}
            aria-describedby={errors.privacy ? "privacy-error" : undefined}
            className="accent-brand mt-0.5 h-4 w-4 shrink-0"
          />
          <span className="text-xs text-muted leading-relaxed">
            Ho letto e accetto la{" "}
            <a
              href="/privacy-policy"
              className="text-brand underline underline-offset-2 hover:text-brand-dark"
            >
              Privacy Policy
            </a>
            . Acconsento al trattamento dei miei dati per essere ricontattato/a
            in merito al lancio di PONO.
          </span>
        </label>
        {errors.privacy && (
          <p
            id="privacy-error"
            role="alert"
            aria-live="polite"
            className="text-xs text-red-600"
          >
            {errors.privacy.message}
          </p>
        )}
      </div>

      {/* Errore server */}
      {formState === "error" && serverMessage && (
        <p
          role="alert"
          aria-live="assertive"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {serverMessage}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className="rounded-full bg-brand px-8 py-3.5 text-base font-semibold text-white shadow-md transition-all hover:bg-brand-dark hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="h-4 w-4 animate-spin"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            {ec.submitting}
          </span>
        ) : (
          ec.submit
        )}
      </button>
    </form>
  );
}
