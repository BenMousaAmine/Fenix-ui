import { FileUpload } from "@/registry/fenix-ui/ui/file-upload";

export default function FileUploadDemo() {
  return (
    <FileUpload
      className="w-full max-w-md"
      accept={["image/*", ".pdf"]}
      maxSize={5 * 1024 * 1024}
      maxFiles={6}
      hint="PNG, JPG or PDF, up to 5 MB. Nothing leaves your browser: the upload is simulated, and a file with “error” in its name fails."
    />
  );
}
