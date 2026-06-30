"use client";

import { useId, useState, type DragEvent } from "react";
import { FileText, Trash2, UploadCloud } from "lucide-react";

import { ALLOWED_UPLOAD_EXTENSIONS, MAX_UPLOAD_BYTES, validateUploadFile } from "@/lib/validators";
import { cn } from "@/lib/utils";

type FileUploadProps = {
  files: File[];
  onFilesChange: (files: File[]) => void;
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function FileUpload({ files, onFilesChange }: FileUploadProps) {
  const inputId = useId();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function addFiles(nextFiles: FileList | File[]) {
    const incoming = Array.from(nextFiles);
    const invalid = incoming.map(validateUploadFile).find(Boolean);

    if (invalid) {
      setError(invalid);
      return;
    }

    setError(null);
    onFilesChange([...files, ...incoming]);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setIsDragging(false);
    addFiles(event.dataTransfer.files);
  }

  function removeFile(index: number) {
    onFilesChange(files.filter((_, fileIndex) => fileIndex !== index));
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "rounded-2xl border border-dashed p-6 text-center transition",
          isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 bg-slate-50"
        )}
      >
        <input
          id={inputId}
          name="files"
          type="file"
          multiple
          className="sr-only"
          accept={ALLOWED_UPLOAD_EXTENSIONS.join(",")}
          onChange={(event) => {
            if (event.target.files) addFiles(event.target.files);
            event.currentTarget.value = "";
          }}
        />
        <UploadCloud className="mx-auto h-9 w-9 text-blue-600" aria-hidden="true" />
        <p className="mt-3 text-sm font-semibold text-slate-900">Drag and drop project files here</p>
        <p className="mt-2 text-sm text-slate-600">Upload plans, blueprints, markups, PDFs, or related project documents.</p>
        <label
          htmlFor={inputId}
          className="mt-4 inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 focus-within:ring-2 focus-within:ring-blue-500"
        >
          Browse files
        </label>
        <p className="mt-4 text-xs leading-5 text-slate-500">
          Allowed extensions: {ALLOWED_UPLOAD_EXTENSIONS.join(", ")}. Max file size: {formatBytes(MAX_UPLOAD_BYTES)} each.
        </p>
      </div>

      {error ? <p className="mt-2 text-sm font-medium text-red-600">{error}</p> : null}

      {files.length > 0 ? (
        <ul className="mt-4 space-y-2">
          {files.map((file, index) => (
            <li key={`${file.name}-${file.size}-${index}`} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <span className="flex min-w-0 items-center gap-3">
                <FileText className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-slate-900">{file.name}</span>
                  <span className="block text-xs text-slate-500">{formatBytes(file.size)}</span>
                </span>
              </span>
              <button
                type="button"
                onClick={() => removeFile(index)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                aria-label={`Remove ${file.name}`}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
