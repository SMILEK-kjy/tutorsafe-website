import { useEffect, useState } from "react";
import ImagePlaceholder from "./ImagePlaceholder";

interface ImageSlotProps {
  fileName: string;
  alt?: string;
  purpose?: string;
  size?: string;
  className?: string;
  imageClassName?: string;
}

export default function ImageSlot({
  fileName,
  alt = "",
  purpose,
  size = "1600 × 1000",
  className = "",
  imageClassName = ""
}: ImageSlotProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [fileName]);

  if (failed || !fileName) {
    return (
      <ImagePlaceholder
        filename={fileName || "missing-image.jpg"}
        purpose={purpose}
        suggestedSize={size}
        className={`min-h-full rounded-none ${className}`}
      />
    );
  }

  return (
    <img
      className={`${className} ${imageClassName}`}
      src={`/tutorsafe-images/${fileName}`}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}
