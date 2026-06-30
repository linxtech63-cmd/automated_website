import {
  sendContactNotification,
  sendEstimateRequestNotification,
  type ContactRequestPayload,
  type EstimateRequestPayload
} from "@/lib/email";
import { saveSubmission } from "@/lib/submissions";
import type { UploadedFileMetadata } from "@/lib/storage";
import { hasErrors, validateContactPayload, validateEstimatePayload } from "@/lib/validators";

function valueAsString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function collectFormData(formData: FormData) {
  const payload: Record<string, unknown> = {};

  for (const [key, value] of formData.entries()) {
    if (value instanceof File) continue;
    if (payload[key]) {
      payload[key] = Array.isArray(payload[key]) ? [...payload[key], value] : [payload[key], value];
    } else {
      payload[key] = value;
    }
  }

  return payload;
}

async function parseRequestBody(req: Request) {
  const contentType = req.headers.get("content-type") || "";

  if (contentType.includes("multipart/form-data")) {
    return collectFormData(await req.formData());
  }

  if (contentType.includes("application/json")) {
    return (await req.json()) as Record<string, unknown>;
  }

  if (contentType.includes("application/x-www-form-urlencoded")) {
    return Object.fromEntries(new URLSearchParams(await req.text()));
  }

  return {};
}

function parseFileReferences(value: unknown): UploadedFileMetadata[] {
  if (Array.isArray(value)) return value as UploadedFileMetadata[];
  if (typeof value !== "string" || !value) return [];

  try {
    const parsed = JSON.parse(value) as unknown;
    return Array.isArray(parsed) ? (parsed as UploadedFileMetadata[]) : [];
  } catch {
    return [];
  }
}

export async function POST(req: Request) {
  try {
    const payload = await parseRequestBody(req);

    if (valueAsString(payload.website)) {
      return Response.json({ success: true, message: "Request submitted." });
    }

    const requestType = payload.requestType === "contact" ? "contact" : "estimate";
    const submittedAt = new Date().toISOString();

    if (requestType === "contact") {
      const errors = validateContactPayload(payload);
      if (hasErrors(errors)) {
        return Response.json({ success: false, message: "Please review the highlighted fields.", errors }, { status: 400 });
      }

      const contactPayload: ContactRequestPayload = {
        requestType,
        fullName: valueAsString(payload.fullName),
        email: valueAsString(payload.email),
        phone: valueAsString(payload.phone),
        companyName: valueAsString(payload.companyName),
        serviceNeeded: valueAsString(payload.serviceNeeded),
        message: valueAsString(payload.message),
        sourcePath: valueAsString(payload.sourcePath),
        submittedAt
      };

      const storedSubmission = await saveSubmission(contactPayload);
      await sendContactNotification(contactPayload);
      return Response.json({
        success: true,
        message: "Thanks. Your message has been received.",
        submissionId: storedSubmission.id
      });
    }

    const errors = validateEstimatePayload(payload);
    if (hasErrors(errors)) {
      return Response.json({ success: false, message: "Please review the highlighted fields.", errors }, { status: 400 });
    }

    const estimatePayload: EstimateRequestPayload = {
      requestType,
      fullName: valueAsString(payload.fullName),
      email: valueAsString(payload.email),
      phone: valueAsString(payload.phone),
      companyName: valueAsString(payload.companyName),
      projectType: valueAsString(payload.projectType),
      serviceNeeded: valueAsString(payload.serviceNeeded),
      projectLocation: valueAsString(payload.projectLocation),
      bidDueDate: valueAsString(payload.bidDueDate),
      message: valueAsString(payload.message),
      fileReferences: parseFileReferences(payload.fileReferences),
      sourcePath: valueAsString(payload.sourcePath),
      submittedAt
    };

    const storedSubmission = await saveSubmission(estimatePayload);
    await sendEstimateRequestNotification(estimatePayload);
    return Response.json({
      success: true,
      message: "Estimate request submitted. We will review your scope and follow up with quote and timeline details.",
      submissionId: storedSubmission.id
    });
  } catch {
    return Response.json(
      {
        success: false,
        message: "Request could not be submitted. Please try again or contact Devigital Systems LLC by phone."
      },
      { status: 500 }
    );
  }
}
