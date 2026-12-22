"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface RecipeImageProps {
  src?: string | null;
  alt: string;
  sizes?: string;
  priority?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
}

const FALLBACK = "/recipe-placeholder.svg";

export default function RecipeImage({
  src,
  alt,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  fetchPriority,
  className = "",
}: RecipeImageProps) {
  const safeInitial =
    src && !/ytimg\.com|youtube\.com|youtu\.be/i.test(src) ? src : FALLBACK;
  const [imgSrc, setImgSrc] = useState<string>(safeInitial);

  useEffect(() => {
    setImgSrc(
      src && !/ytimg\.com|youtube\.com|youtu\.be/i.test(src) ? src : FALLBACK
    );
  }, [src]);

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      fetchPriority={fetchPriority}
      unoptimized={imgSrc.endsWith(".svg")}
      onError={() => {
        if (imgSrc !== FALLBACK) {
          setImgSrc(FALLBACK);
        }
      }}
      className={`object-cover ${className}`.trim()}
    />
  );
}
