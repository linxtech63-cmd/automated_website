"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";

import { FileUpload } from "@/components/forms/file-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { services } from "@/lib/content";
import { hasErrors, type FieldErrors, validateEstimatePayload } from "@/lib/validators";

const projectTypes = ["Residential", "Commercial", "Industrial", "Multi-family", "Tenant Improvement", "Other"];

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  projectType: "",
  serviceNeeded: "",
  projectLocation: "",
  bidDueDate: "",
  message: "",
  website: ""
};

type UploadedFileResult = {
  id: string;
  originalName: string;
  size: number;
  contentType: string;
  extension: string;
  storageKey: string;
  url: string | null;
  provider: "local" | "mock";
};

export function EstimateForm() {
  const [values, setValues] = useState(initialValues);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function updateValue(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  }

  async function uploadFiles() {
    if (files.length === 0) return [] as UploadedFileResult[];

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });
    const result = (await response.json()) as { files?: UploadedFileResult[]; message?: string };

    if (!response.ok) {
      throw new Error(result.message || "Files could not be uploaded.");
    }

    return result.files || [];
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");
    setMessage("");

    const payload = {
      ...values,
      requestType: "estimate",
      sourcePath: "/get-estimate"
    };

    if (values.website) {
      setStatus("success");
      setMessage("Thanks. Your estimate request has been submitted.");
      setValues(initialValues);
      setFiles([]);
      return;
    }

    const nextErrors = validateEstimatePayload(payload);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    try {
      setStatus("loading");
      const uploadedFiles = await uploadFiles();
      const response = await fetch("/api/estimate-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          fileReferences: uploadedFiles
        })
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Your estimate request could not be submitted.");
      }

      setStatus("success");
      setMessage(result.message || "Thanks. Your estimate request has been submitted.");
      setValues(initialValues);
      setFiles([]);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="estimate-website">Website</label>
        <input id="estimate-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={updateValue} />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" htmlFor="estimate-fullName" error={errors.fullName}>
          <Input id="estimate-fullName" name="fullName" value={values.fullName} onChange={updateValue} hasError={Boolean(errors.fullName)} autoComplete="name" />
        </Field>
        <Field label="Email" htmlFor="estimate-email" error={errors.email}>
          <Input id="estimate-email" name="email" type="email" value={values.email} onChange={updateValue} hasError={Boolean(errors.email)} autoComplete="email" />
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Phone" htmlFor="estimate-phone" error={errors.phone}>
          <Input id="estimate-phone" name="phone" value={values.phone} onChange={updateValue} hasError={Boolean(errors.phone)} autoComplete="tel" />
        </Field>
        <Field label="Company Name" htmlFor="estimate-companyName" error={errors.companyName}>
          <Input id="estimate-companyName" name="companyName" value={values.companyName} onChange={updateValue} hasError={Boolean(errors.companyName)} autoComplete="organization" />
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Project Type" htmlFor="estimate-projectType" error={errors.projectType}>
          <select
            id="estimate-projectType"
            name="projectType"
            value={values.projectType}
            onChange={updateValue}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Service Needed" htmlFor="estimate-serviceNeeded" error={errors.serviceNeeded}>
          <select
            id="estimate-serviceNeeded"
            name="serviceNeeded"
            value={values.serviceNeeded}
            onChange={updateValue}
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="">Select service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Project Location" htmlFor="estimate-projectLocation" error={errors.projectLocation}>
          <Input id="estimate-projectLocation" name="projectLocation" value={values.projectLocation} onChange={updateValue} placeholder="City, state, or project market" />
        </Field>
        <Field label="Bid Due Date" htmlFor="estimate-bidDueDate" error={errors.bidDueDate}>
          <Input id="estimate-bidDueDate" name="bidDueDate" type="date" value={values.bidDueDate} onChange={updateValue} />
        </Field>
      </div>

      <Field label="Message" htmlFor="estimate-message" error={errors.message}>
        <Textarea
          id="estimate-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={updateValue}
          hasError={Boolean(errors.message)}
          placeholder="Tell us about the scope, trades, deadline, and any estimate format requirements."
        />
      </Field>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-800">File Upload</label>
        <FileUpload files={files} onFilesChange={setFiles} />
      </div>

      {message ? (
        <p className={status === "error" ? "text-sm font-medium text-red-600" : "text-sm font-medium text-teal-700"} role="status">
          {message}
        </p>
      ) : null}

      <Button type="submit" isLoading={status === "loading"}>
        Submit Estimate Request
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
