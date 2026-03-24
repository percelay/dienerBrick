import Image from "next/image";
import { Camera } from "lucide-react";

type PhotoPlaceholderProps = {
  eyebrow: string;
  title: string;
  brief: string;
  className?: string;
  tone?: "warm" | "light" | "dark";
  imageSrc?: string;
  imageAlt?: string;
  priority?: boolean;
  sizes?: string;
};

export default function PhotoPlaceholder({
  eyebrow,
  title,
  brief,
  className,
  tone = "warm",
  imageSrc,
  imageAlt,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw",
}: PhotoPlaceholderProps) {
  const toneClass =
    tone === "light"
      ? "photo-placeholder-light"
      : tone === "dark"
        ? "photo-placeholder-dark"
        : "";

  if (imageSrc) {
    return (
      <div
        className={[
          "photo-placeholder",
          toneClass,
          "flex h-full flex-col justify-between",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <Image
          src={imageSrc}
          alt={imageAlt ?? title}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
        <div className="relative z-10 flex h-full flex-col justify-between p-6 text-white sm:p-8">
          <span className="inline-flex self-start rounded-full border border-white/20 bg-black/20 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.24em] backdrop-blur-sm">
            {eyebrow}
          </span>
          <div className="max-w-xl">
            <h3 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              {title}
            </h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={[
        "photo-placeholder",
        toneClass,
        "flex h-full flex-col justify-between p-6 sm:p-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow opacity-80">Photo Placement</span>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/15 bg-black/10 backdrop-blur-sm">
          <Camera className="h-4 w-4" />
        </span>
      </div>

      <div className="max-w-xl">
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 max-w-2xl text-base leading-7 opacity-85 sm:text-lg">
          {brief}
        </p>
      </div>
    </div>
  );
}
