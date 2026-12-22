"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  getFallbackIngredientImage,
  isAllowedIngredientImageUrl,
  resolveIngredientImage,
} from "@/lib/ingredientImage";

export type IngredientImageSize = "xs" | "sm" | "md" | "lg";

interface IngredientImageProps {
  name: string;
  size?: IngredientImageSize;
  className?: string;
  alt?: string;
  srcOverride?: string | null;
}

const SIZE_CONFIG: Record<IngredientImageSize, { px: number; box: string }> = {
  xs: { px: 20, box: "w-5 h-5 rounded-md" },
  sm: { px: 28, box: "w-7 h-7 rounded-lg" },
  md: { px: 36, box: "w-9 h-9 rounded-lg" },
  lg: { px: 48, box: "w-12 h-12 rounded-xl" },
};

export default function IngredientImage({
  name,
  size = "sm",
  className = "",
  alt,
  srcOverride,
}: IngredientImageProps) {
  const resolved = resolveIngredientImage(name);
  const useOverride = isAllowedIngredientImageUrl(srcOverride);
  const initialUrl = useOverride && srcOverride ? srcOverride : resolved.url;
  const initialKind: "cutout" | "photo" =
    useOverride && srcOverride && !srcOverride.includes("www.themealdb.com/images/ingredients/")
      ? "photo"
      : resolved.kind;

  const [imgSrc, setImgSrc] = useState<string>(initialUrl);
  const [imgKind, setImgKind] = useState<"cutout" | "photo">(initialKind);

  useEffect(() => {
    setImgSrc(initialUrl);
    setImgKind(initialKind);
  }, [initialUrl, initialKind]);

  const { px, box } = SIZE_CONFIG[size];

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-raised border border-border ${box} ${className}`.trim()}
    >
      <Image
        src={imgSrc}
        alt={alt ?? name}
        width={px}
        height={px}
        sizes={`${px}px`}
        onError={() => {
          const fb = getFallbackIngredientImage();
          if (fb && imgSrc !== fb.url) {
            setImgSrc(fb.url);
            setImgKind(fb.kind);
          }
        }}
        className={
          imgKind === "photo"
            ? "w-full h-full object-cover"
            : "w-full h-full object-contain p-0.5"
        }
      />
    </span>
  );
}
