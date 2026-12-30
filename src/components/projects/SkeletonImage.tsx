"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils/cn";

/**
 * `next/image` with a pulsing placeholder behind it until the file arrives.
 *
 * The placeholder sits behind the image rather than the image being hidden, so
 * the image still appears if JavaScript never runs. The parent must be
 * positioned.
 */
export function SkeletonImage({ alt, className, ...props }: ImageProps) {
  const [settled, setSettled] = useState(false);

  return (
    <>
      {settled ? null : (
        <span
          aria-hidden="true"
          data-skeleton=""
          className="absolute inset-0 animate-pulse bg-line-strong motion-reduce:animate-none"
        />
      )}
      <Image
        {...props}
        alt={alt}
        // Positioned, so it paints above the placeholder.
        className={cn(!props.fill && "relative", className)}
        onLoad={() => setSettled(true)}
        onError={() => setSettled(true)}
      />
    </>
  );
}
