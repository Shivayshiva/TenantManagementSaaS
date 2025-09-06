import * as React from "react";
import { useDropzone } from "react-dropzone";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ImageIcon, UploadIcon } from "lucide-react";

interface ImageUploadProps extends React.InputHTMLAttributes<HTMLInputElement> {
  onImageChange?: (file: File | null) => void;
  maxSize?: number;
}

export function ImageUpload({
  onImageChange,
  maxSize = 5 * 1024 * 1024, // 5MB default
  className,
  ...props
}: ImageUploadProps) {
  const [preview, setPreview] = React.useState<string | null>(null);

  const onDrop = React.useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles?.[0]) {
        const file = acceptedFiles[0];
        const imageUrl = URL.createObjectURL(file);
        setPreview(imageUrl);
        onImageChange?.(file);
      }
    },
    [onImageChange]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".gif"],
    },
    maxSize,
    multiple: false,
  });

  const removeImage = () => {
    setPreview(null);
    onImageChange?.(null);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-lg p-4 text-center cursor-pointer transition-colors",
          isDragActive
            ? "border-primary bg-primary/5"
            : "border-border hover:border-primary/50"
        )}
      >
        <input {...getInputProps()} {...props} />
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Preview"
              className="max-h-48 mx-auto rounded-lg object-contain"
            />
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="absolute top-2 right-2"
              onClick={(e) => {
                e.stopPropagation();
                removeImage();
              }}
            >
              Remove
            </Button>
          </div>
        ) : (
          <div className="space-y-2 py-4">
            <div className="flex justify-center">
              {isDragActive ? (
                <UploadIcon className="h-10 w-10 text-primary" />
              ) : (
                <ImageIcon className="h-10 w-10 text-muted-foreground" />
              )}
            </div>
            <div className="text-sm text-muted-foreground">
              {isDragActive ? (
                <p>Drop the image here</p>
              ) : (
                <p>
                  Drag & drop an image here, or click to select
                  <br />
                  <span className="text-xs">
                    PNG, JPG, GIF up to {Math.round(maxSize / 1024 / 1024)}MB
                  </span>
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
