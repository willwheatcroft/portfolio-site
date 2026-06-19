"use client";

import { useState } from "react";

type Field = {
  name: string;
  email: string;
  subject: string;
  message: string;
  telephone: string;
};

type FieldErrors = Partial<Record<keyof Field, string>>;

type Status = "idle" | "loading" | "success" | "error";

const LIMITS = {
  name: 50,
  email: 254,
  subject: 100,
  message: 1000,
  telephone: 15,
};

const INITIAL: Field = {
  name: "",
  email: "",
  subject: "",
  message: "",
  telephone: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(fields: Field): FieldErrors {
  const errors: FieldErrors = {};

  if (!fields.name.trim()) {
    errors.name = "Name is required.";
  }
  if (!fields.email.trim()) {
    errors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(fields.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!fields.subject.trim()) {
    errors.subject = "Subject is required.";
  }
  if (!fields.message.trim()) {
    errors.message = "Message is required.";
  }

  return errors;
}

export default function ContactForm() {
  const [fields, setFields] = useState<Field>(INITIAL);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    const limit = LIMITS[name as keyof typeof LIMITS];
    if (value.length <= limit) {
      setFields((prev) => ({ ...prev, [name]: value }));
      if (fieldErrors[name as keyof Field]) {
        setFieldErrors((prev) => {
          const next = { ...prev };
          delete next[name as keyof Field];
          return next;
        });
      }
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    const errors = validateFields(fields);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatus("error");
      setErrorMsg("Please fix the errors below.");
      return;
    }

    setFieldErrors({});
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      setFields(INITIAL);
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const inputClass =
    "w-full rounded-lg bg-white/5 border border-white/10 px-4 py-3 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:border-white/30 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-200";

  const labelClass = "block text-xs uppercase tracking-[0.2em] text-zinc-500 mb-1.5";

  function fieldDescribedBy(field: keyof Field, hasCount: boolean) {
    const ids = [`${field}-error`];
    if (hasCount) ids.unshift(`${field}-count`);
    return ids.join(" ");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="relative space-y-5">

      {/* Row: Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={fields.name}
            onChange={handleChange}
            placeholder=""
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldDescribedBy("name", true)}
            className={inputClass}
          />
          <CharCount id="name-count" current={fields.name.length} max={LIMITS.name} />
          {fieldErrors.name && (
            <p id="name-error" className="mt-1 text-xs text-red-400">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={fields.email}
            onChange={handleChange}
            placeholder=""
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={inputClass}
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1 text-xs text-red-400">
              {fieldErrors.email}
            </p>
          )}
        </div>
      </div>

      {/* Row: Subject + Telephone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="subject" className={labelClass}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={fields.subject}
            onChange={handleChange}
            placeholder=""
            aria-invalid={Boolean(fieldErrors.subject)}
            aria-describedby={fieldDescribedBy("subject", true)}
            className={inputClass}
          />
          <CharCount id="subject-count" current={fields.subject.length} max={LIMITS.subject} />
          {fieldErrors.subject && (
            <p id="subject-error" className="mt-1 text-xs text-red-400">
              {fieldErrors.subject}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="telephone" className={labelClass}>
            Telephone <span className="text-zinc-500">(optional)</span>
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            value={fields.telephone}
            onChange={handleChange}
            placeholder=""
            className={inputClass}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={fields.message}
          onChange={handleChange}
          placeholder=""
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldDescribedBy("message", true)}
          className={`${inputClass} resize-none`}
        />
        <CharCount id="message-count" current={fields.message.length} max={LIMITS.message} />
        {fieldErrors.message && (
          <p id="message-error" className="mt-1 text-xs text-red-400">
            {fieldErrors.message}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="flex items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={status === "loading"}
          className="shrink-0 rounded-lg px-6 py-3 text-sm font-medium bg-white/10 border border-white/15 text-zinc-200 hover:bg-white/15 hover:text-white transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>

        <div role="status" aria-live="polite" aria-atomic="true">
          {status === "success" && (
            <p className="text-sm text-teal-400">Message sent - I'll be in touch!</p>
          )}
          {status === "error" && errorMsg && (
            <p className="text-sm text-red-400">{errorMsg}</p>
          )}
        </div>
      </div>
    </form>
  );
}

function CharCount({
  id,
  current,
  max,
}: {
  id: string;
  current: number;
  max: number;
}) {
  const near = current >= max * 0.8;
  return (
    <p
      id={id}
      className={`mt-1 text-right text-xs ${near ? "text-amber-500" : "text-zinc-500"}`}
    >
      {current}/{max}
    </p>
  );
}
