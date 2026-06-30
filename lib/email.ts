import type { UploadedFileMetadata } from "@/lib/storage";

export type BaseLeadPayload = {
  requestType: "contact" | "estimate";
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  serviceNeeded?: string;
  message: string;
  submittedAt: string;
  sourcePath?: string;
};

export type EstimateRequestPayload = BaseLeadPayload & {
  requestType: "estimate";
  projectType: string;
  projectLocation?: string;
  bidDueDate?: string;
  fileReferences?: UploadedFileMetadata[];
};

export type ContactRequestPayload = BaseLeadPayload & {
  requestType: "contact";
};

function safeLogPayload(payload: ContactRequestPayload | EstimateRequestPayload) {
  return {
    ...payload,
    notificationTo: process.env.NOTIFICATION_TO || "devigitalsystemsllc@gmail.com",
    fileReferences:
      "fileReferences" in payload
        ? payload.fileReferences?.map((file) => ({
            id: file.id,
            originalName: file.originalName,
            size: file.size,
            contentType: file.contentType,
            storageKey: file.storageKey,
            provider: file.provider
          }))
        : undefined
  };
}

async function postToConfiguredEndpoint(payload: ContactRequestPayload | EstimateRequestPayload) {
  const endpoint = process.env.FORM_SUBMIT_ENDPOINT || process.env.NOTIFICATION_WEBHOOK_URL;

  if (!endpoint) {
    return { accepted: true, provider: "console" };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(safeLogPayload(payload))
  });

  if (!response.ok) {
    throw new Error(`Form submit endpoint returned ${response.status}.`);
  }

  return { accepted: true, provider: process.env.FORM_SUBMIT_ENDPOINT ? "form-submit-endpoint" : "webhook" };
}

export async function sendEstimateRequestNotification(payload: EstimateRequestPayload) {
  // Set FORM_SUBMIT_ENDPOINT or NOTIFICATION_WEBHOOK_URL to forward leads to a production form/email service.
  const result = await postToConfiguredEndpoint(payload);
  console.info("Estimate request submitted", safeLogPayload(payload));
  return {
    accepted: result.accepted,
    provider: process.env.EMAIL_PROVIDER || result.provider,
    notificationTo: process.env.NOTIFICATION_TO || "devigitalsystemsllc@gmail.com"
  };
}

export async function sendContactNotification(payload: ContactRequestPayload) {
  // Set FORM_SUBMIT_ENDPOINT or NOTIFICATION_WEBHOOK_URL to forward leads to a production form/email service.
  const result = await postToConfiguredEndpoint(payload);
  console.info("Contact request submitted", safeLogPayload(payload));
  return {
    accepted: result.accepted,
    provider: process.env.EMAIL_PROVIDER || result.provider,
    notificationTo: process.env.NOTIFICATION_TO || "devigitalsystemsllc@gmail.com"
  };
}
