import { Camera } from "lucide-react";

type PhotoPlaceholderProps = {
  eyebrow: string;
  title: string;
  brief: string;
  className?: string;
  tone?: "warm" | "light" | "dark";
};

export default function PhotoPlaceholder({
  eyebrow,
  title,
  brief,
  className,
  tone = "warm",
}: PhotoPlaceholderProps) {
  const toneClass =
    tone === "light"
      ? "photo-placeholder-light"
      : tone === "dark"
        ? "photo-placeholder-dark"
        : "";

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
