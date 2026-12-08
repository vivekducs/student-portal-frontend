"use client";

import Image from "next/image";

const OPTIMIZABLE_HOST_PATTERN = /(^|\/\/)(?:[^/]+\.)?(?:r2\.dev|maarula\.in)$|^https?:\/\/res\.cloudinary\.com\//i;

function shouldBypassOptimization(src) {
  if (!src || typeof src !== "string") return true;
  if (src.startsWith("/")) return src.toLowerCase().endsWith(".svg");
  if (src.startsWith("data:") || src.startsWith("blob:")) return true;
  return !OPTIMIZABLE_HOST_PATTERN.test(src) || src.toLowerCase().endsWith(".svg");
}

export default function SmartImage({
  src,
  alt = "",
  width = 800,
  height = 450,
  fill = false,
  ...rest
}) {
  if (!src) return null;
  const unoptimized = shouldBypassOptimization(src);

  if (fill) {
    return <Image src={src} alt={alt} fill unoptimized={unoptimized} {...rest} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized={unoptimized}
      {...rest}
    />
  );
}
