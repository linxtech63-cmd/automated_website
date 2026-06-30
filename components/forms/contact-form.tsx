"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/content";
import { hasErrors, type FieldErrors, validateContactPayload } from "@/lib/validators";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  serviceNeeded: "",
  message: "",
  website: ""
};

export function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function updateValue(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setMessage("");

    const payload = {
      ...values,
      requestType: "contact",
      sourcePath: "/contact"
    };

    if (values.website) {
      setStatus("success");
      setMessage("Thanks. Your message has been received.");
      setValues(initialValues);
      return;
    }

    const nextErrors = validateContactPayload(payload);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    try {
      setStatus("loading");
      const response = await fetch("/api/estimate-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong.");
      }

      setStatus("success");
      setMessage(result.message || "Thanks. Your message has been received.");
      setValues(initialValues);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={updateValue} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" htmlFor="contact-fullName" error={errors.fullName}>
          <Input id="contact-fullName" name="fullName" value={values.fullName} onChange={updateValue} hasError={Boolean(errors.fullName)} autoComplete="name" />
        </Field>
        <Field label="Email" htmlFor="contact-email" error={errors.email}>
          <Input id="contact-email" name="email" type="email" value={values.email} onChange={updateValue} hasError={Boolean(errors.email)} autoComplete="email" />
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Phone" htmlFor="contact-phone" error={errors.phone}>
          <Input id="contact-phone" name="phone" value={values.phone} onChange={updateValue} hasError={Boolean(errors.phone)} autoComplete="tel" />
        </Field>
        <Field label="Company Name" htmlFor="contact-companyName" error={errors.companyName}>
          <Input id="contact-companyName" name="companyName" value={values.companyName} onChange={updateValue} hasError={Boolean(errors.companyName)} autoComplete="organization" />
        </Field>
      </div>

      <Field label="Service Needed" htmlFor="contact-serviceNeeded" error={errors.serviceNeeded}>
        <select
          id="contact-serviceNeeded"
          name="serviceNeeded"
          value={values.serviceNeeded}
          onChange={updateValue}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message" htmlFor="contact-message" error={errors.message}>
        <Textarea id="contact-message" name="message" rows={5} value={values.message} onChange={updateValue} hasError={Boolean(errors.message)} />
      </Field>

      {message ? (
        <p className={status === "error" ? "text-sm font-medium text-red-600" : "text-sm font-medium text-teal-700"} role="status">
          {message}
        </p>
      ) : null}

      <Button type="submit" isLoading={status === "loading"}>
        Send Message
      </Button>
    </form>
  );
}

function Field({ label, htmlFor, error, children }: { label: string; htmlFor: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-slate-800">
        {label}
      </label>
      {children}
      {error ? <p className="mt-2 text-sm font-medium text-red-600">{error}</p> : null}
    </div>
  );
}
