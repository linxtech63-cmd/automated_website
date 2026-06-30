import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { getFileExtension } from "@/lib/validators";

export type UploadedFileMetadata = {
  id: string;
  originalName: string;
  size: number;
  contentType: string;
  extension: string;
  storageKey: string;
  url: string | null;
  provider: "local" | "mock";
};

export interface StorageAdapter {
  store(file: File): Promise<UploadedFileMetadata>;
}

export class StorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "StorageError";
  }
}

function sanitizeFileName(fileName: string) {
  const extension = getFileExtension(fileName);
  const baseName = fileName
    .replace(extension, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

  return `${baseName || "upload"}${extension}`;
}

function resolveUploadDirectory() {
  const configured = process.env.UPLOAD_DIR || ".uploads/devigital";
  return path.isAbsolute(configured) ? configured : path.join(process.cwd(), configured);
}

export const localStorageAdapter: StorageAdapter = {
  async store(file) {
    try {
      const id = randomUUID();
      const safeName = sanitizeFileName(file.name);
      const extension = getFileExtension(file.name);
      const storageKey = `${id}-${safeName}`;
      const directory = resolveUploadDirectory();
      const destination = path.join(directory, storageKey);
      const buffer = Buffer.from(await file.arrayBuffer());

      await mkdir(directory, { recursive: true });
      await writeFile(destination, buffer);

      return {
        id,
        originalName: file.name,
        size: file.size,
        contentType: file.type || "application/octet-stream",
        extension,
        storageKey,
        url: null,
        provider: "local"
      };
    } catch (error) {
      throw new StorageError(
        "The local upload adapter could not store this file. Configure S3, Vercel Blob, Cloudinary, R2, or another persistent provider for production."
      );
    }
  }
};

export const mockStorageAdapter: StorageAdapter = {
  async store(file) {
    const id = randomUUID();
    const safeName = sanitizeFileName(file.name);

    return {
      id,
      originalName: file.name,
      size: file.size,
      contentType: file.type || "application/octet-stream",
      extension: getFileExtension(file.name),
      storageKey: `mock/${id}-${safeName}`,
      url: null,
      provider: "mock"
    };
  }
};

export function getStorageAdapter(): StorageAdapter {
  if (process.env.STORAGE_PROVIDER === "mock") {
    return mockStorageAdapter;
  }

  // TODO: Swap this factory for S3, Vercel Blob, Cloudinary, R2, or another durable provider.
  return localStorageAdapter;
}
