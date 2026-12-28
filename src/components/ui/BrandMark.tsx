import Image from "next/image";
import { restaurant } from "@/config/restaurant";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  priority?: boolean;
}

const sizeMap = {
  sm: { box: "h-10 w-10", img: 40 },
  md: { box: "h-12 w-12", img: 48 },
  lg: { box: "h-20 w-20", img: 80 },
  hero: { box: "h-28 w-28 sm:h-36 sm:w-36 lg:h-40 lg:w-40", img: 160 },
};

export function BrandMark({ size = "md", className, priority = false }: BrandMarkProps) {
  const dims = sizeMap[size];

  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border-2 border-gold bg-[#c81014] shadow-md",
        dims.box,
        className
      )}
    >
      <Image
        src={restaurant.logoPath}
        alt={`${restaurant.name} logo`}
        width={dims.img}
        height={dims.img}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
