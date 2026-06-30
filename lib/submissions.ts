import { randomUUID } from "node:crypto";
import { mkdir, appendFile } from "node:fs/promises";
import path from "node:path";

import type { ContactRequestPayload, EstimateRequestPayload } from "@/lib/email";

export type LeadPayload = ContactRequestPayload | EstimateRequestPayload;

export type StoredSubmission = LeadPayload & {
  id: string;
  notificationTo: string;
  storedAt: string;
};

function resolveSubmissionsDirectory() {
  const configured = process.env.SUBMISSIONS_DIR || ".submissions/devigital";
  return path.isAbsolute(configured) ? configured : path.join(process.cwd(), configured);
}

function getSubmissionFileName(requestType: LeadPayload["requestType"]) {
  const date = new Date().toISOString().slice(0, 10);
  return `${date}-${requestType}-submissions.jsonl`;
}

export async function saveSubmission(payload: LeadPayload) {
  const submission: StoredSubmission = {
    ...payload,
    id: randomUUID(),
    notificationTo: process.env.NOTIFICATION_TO || "devigitalsystemsllc@gmail.com",
    storedAt: new Date().toISOString()
  };
  const directory = resolveSubmissionsDirectory();
  const filePath = path.join(directory, getSubmissionFileName(payload.requestType));

  await mkdir(directory, { recursive: true });
  await appendFile(filePath, `${JSON.stringify(submission)}\n`, "utf8");

  return {
    id: submission.id,
    provider: "local-jsonl" as const,
    storageKey: path.relative(process.cwd(), filePath)
  };
}
