import { FileUpload } from "@/registry/fenix-ui/ui/file-upload";

export default function FileUploadSingle() {
  return <FileUpload className="w-full max-w-sm" multiple={false} accept={["image/png", "image/jpeg"]} maxSize={2 * 1024 * 1024} label="Drop a profile photo" />;
}
