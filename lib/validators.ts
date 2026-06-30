export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024;

export const ALLOWED_UPLOAD_EXTENSIONS = [
  ".pdf",
  ".dwg",
  ".dxf",
  ".jpg",
  ".jpeg",
  ".png",
  ".tif",
  ".tiff",
  ".zip",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".csv"
] as const;

export type FieldErrors = Record<string, string>;

export type UploadValidationTarget = {
  name: string;
  size: number;
  type?: string;
};

export function getFileExtension(fileName: string) {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex < 0) return "";
  return fileName.slice(dotIndex).toLowerCase();
}

export function validateUploadFile(file: UploadValidationTarget) {
  const extension = getFileExtension(file.name);

  if (!extension || !ALLOWED_UPLOAD_EXTENSIONS.includes(extension as (typeof ALLOWED_UPLOAD_EXTENSIONS)[number])) {
    return `Unsupported file type for ${file.name}.`;
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return `${file.name} is larger than the 25 MB file limit.`;
  }

  if (file.size <= 0) {
    return `${file.name} appears to be empty.`;
  }

  return null;
}

function valueAsString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateContactPayload(payload: Record<string, unknown>) {
  const errors: FieldErrors = {};
  const fullName = valueAsString(payload.fullName);
  const email = valueAsString(payload.email);
  const phone = valueAsString(payload.phone);
  const message = valueAsString(payload.message);

  if (!fullName) errors.fullName = "Please enter your full name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (!phone) errors.phone = "Please enter your phone number.";
  if (!message || message.length < 10) errors.message = "Please share a short message so we can help.";

  return errors;
}

export function validateEstimatePayload(payload: Record<string, unknown>) {
  const errors: FieldErrors = {};
  const fullName = valueAsString(payload.fullName);
  const email = valueAsString(payload.email);
  const phone = valueAsString(payload.phone);
  const projectType = valueAsString(payload.projectType);
  const serviceNeeded = valueAsString(payload.serviceNeeded);
  const message = valueAsString(payload.message);

  if (!fullName) errors.fullName = "Please enter your full name.";
  if (!email) errors.email = "Please enter your email address.";
  else if (!isValidEmail(email)) errors.email = "Please enter a valid email address.";
  if (!phone) errors.phone = "Please enter your phone number.";
  if (!projectType) errors.projectType = "Please select a project type.";
  if (!serviceNeeded) errors.serviceNeeded = "Please select the service you need.";
  if (!message || message.length < 10) errors.message = "Please share a few details about the scope.";

  return errors;
}

export function hasErrors(errors: FieldErrors) {
  return Object.keys(errors).length > 0;
}
