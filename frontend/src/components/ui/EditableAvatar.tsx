"use client";

import { useId, useRef, useState } from "react";
import { Avatar, type AvatarProps } from "./Avatar";
import { IconButton } from "./IconButton";

export interface EditableAvatarProps
  extends Omit<AvatarProps, "size"> {
  size?: AvatarProps["size"];
  onFileSelect: (file: File) => void;
}

export function EditableAvatar({
  name,
  src,
  size = 112,
  className = "",
  onFileSelect,
}: EditableAvatarProps) {
  const errorId = `editable-avatar-error-${useId()}`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Choose an image file.");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError("Choose an image smaller than 2 MB.");
      return;
    }

    setError("");
    onFileSelect(file);
  };

  return (
    <div className={`grid justify-items-center gap-2 ${className}`}>
      <div className="relative">
        <Avatar name={name} src={src} size={size} />
        <IconButton
          label="Change profile picture"
          variant="outline"
          size="xs"
          className="absolute -bottom-1 -right-1 border-[3px] border-surface bg-surface text-primary-mid shadow-md hover:bg-neutral-soft"
          onClick={() => inputRef.current?.click()}
          aria-describedby={error ? errorId : undefined}
        >
          <svg
            aria-hidden="true"
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 5 4 4" />
            <path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" />
          </svg>
        </IconButton>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          tabIndex={-1}
          aria-label="Choose a profile picture"
          className="sr-only"
          onChange={handleFileChange}
        />
      </div>
      {error && (
        <p id={errorId} role="alert" className="text-xs text-input-error">
          {error}
        </p>
      )}
    </div>
  );
}
