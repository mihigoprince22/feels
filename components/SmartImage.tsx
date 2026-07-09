import Image from "next/image";
import type { SiteImage } from "@/data/images";

interface Props {
  image: SiteImage;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fill?: boolean;
}

/**
 * All site imagery renders through this component so the manifest
 * (data/images.ts) stays the single source of truth.
 */
export default function SmartImage({ image, className = "", sizes, priority = false, fill = false }: Props) {
  if (fill) {
    return (
      <Image
        src={image.path}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className={className}
      />
    );
  }
  return (
    <Image
      src={image.path}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      priority={priority}
      className={className}
    />
  );
}
