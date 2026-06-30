import { getStorageAdapter, StorageError } from "@/lib/storage";
import { validateUploadFile } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const files = formData.getAll("files").filter((item): item is File => item instanceof File);

    if (files.length === 0) {
      return Response.json({ success: false, message: "Please attach at least one file." }, { status: 400 });
    }

    const validationError = files.map(validateUploadFile).find(Boolean);

    if (validationError) {
      return Response.json({ success: false, message: validationError }, { status: 400 });
    }

    const storage = getStorageAdapter();
    const uploadedFiles = await Promise.all(files.map((file) => storage.store(file)));

    return Response.json(
      {
        success: true,
        files: uploadedFiles,
        note:
          uploadedFiles[0]?.provider === "local"
            ? "Files were stored with the local development adapter. Configure durable object storage before production launch."
            : "Files were accepted by the mock adapter. Configure durable object storage before production launch."
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof StorageError) {
      return Response.json({ success: false, message: error.message }, { status: 501 });
    }

    return Response.json(
      {
        success: false,
        message: "Upload could not be completed. Please try again or contact Devigital Systems LLC by phone."
      },
      { status: 500 }
    );
  }
}
