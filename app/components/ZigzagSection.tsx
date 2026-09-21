import type { LucideIcon } from "lucide-react";

type ZigzagSectionProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  reverse?: boolean;
  tone?: "emerald" | "slate";
};

export default function ZigzagSection({
  icon: Icon,
  title,
  description,
  reverse = false,
  tone = "emerald",
}: ZigzagSectionProps) {
  const toneClasses =
    tone === "emerald"
      ? "bg-[#059669]/10 text-[#059669]"
      : "bg-[#0f1712]/5 text-[#0f1712]";

  return (
    <div
      className={`flex flex-col items-center gap-8 sm:gap-10 ${
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      <div className="w-full text-center lg:w-1/2 lg:text-left">
        <h3 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h3>
        <p className="mx-auto mt-4 max-w-[42ch] text-base leading-relaxed text-muted lg:mx-0">
          {description}
        </p>
      </div>
      <div className="flex w-full justify-center lg:w-1/2">
        <div
          className={`flex h-28 w-28 items-center justify-center rounded-3xl sm:h-32 sm:w-32 ${toneClasses}`}
        >
          <Icon className="h-12 w-12 sm:h-14 sm:w-14" strokeWidth={1.5} />
        </div>
      </div>
    </div>
  );
}
