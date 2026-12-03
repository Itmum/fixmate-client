"use client";

import { useState } from "react";
import Image from "next/image";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";

type ImageUploadProps = {
  name: string; // the form field name, e.g. "image" → the form reads form.get("image")
  defaultValue?: string | null; // the current image link (when editing)
  required?: boolean;
};

// A file picker that uploads the chosen photo to ImgBB (through our /api/upload route)
// and keeps the returned link in a hidden input — so the form around it
// gets a normal link in form.get(name), exactly like the old "Image URL" box.
export function ImageUpload({ name, defaultValue, required }: ImageUploadProps) {
  const [url, setUrl] = useState(defaultValue ?? ""); // the ImgBB link
  const [uploading, setUploading] = useState(false);

  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Send the file to our server, which sends it to ImgBB
    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const result = await res.json();
    setUploading(false);

    if (!res.ok) {
      toast.error(result.message || "Upload failed");
      return;
    }

    setUrl(result.url); // e.g. https://i.ibb.co/abc123/phone.jpg
    toast.success("Image uploaded");
  }

  return (
    <div className="space-y-3">
      {/* The link the form will save */}
      <input type="hidden" name={name} value={url} />

      {/* Preview of the current image */}
      {url && (
        <div className="relative h-40 w-full max-w-xs overflow-hidden rounded-lg border bg-muted">
          <Image src={url} alt="Preview" fill sizes="320px" className="object-cover" />
        </div>
      )}

      {/* No "name" here: the file itself is not sent with the form, only the link above.
          required only while there is no image yet */}
      <Input
        type="file"
        accept="image/*"
        onChange={handleChange}
        disabled={uploading}
        required={required && !url}
      />

      {uploading && <p className="text-sm text-muted-foreground">Uploading...</p>}
    </div>
  );
}
