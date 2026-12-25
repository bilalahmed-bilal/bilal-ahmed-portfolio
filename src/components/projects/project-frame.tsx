import Image from "next/image";
import type { ProjectImage } from "@/data/projects";
import { cn } from "@/lib/utils";

/** A real screenshot in a thin frame. All project screenshots are 1440 × 900. */
export function ProjectFrame({
  image,
  sizes,
  className,
  eager = false,
  decorative = false,
}: {
  image: ProjectImage;
  sizes: string;
  className?: string;
  eager?: boolean;
  decorative?: boolean;
}) {
  return (
    <div className={cn("shot-frame", className)}>
      <Image
        src={image.src}
        alt={decorative ? "" : image.alt}
        width={1440}
        height={900}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="block h-auto w-full"
      />
    </div>
  );
}
