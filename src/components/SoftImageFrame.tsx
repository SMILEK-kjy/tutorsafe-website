import ImageSlot from "./ImageSlot";

interface SoftImageFrameProps {
  fileName: string;
  alt: string;
  purpose?: string;
  size?: string;
  variant?: "hero" | "card" | "contentCard" | "banner" | "article" | "pageHero";
  fit?: "cover" | "contain";
  position?: string;
  fade?: "left" | "bottom" | "none";
  overlay?: boolean;
  className?: string;
  imageClassName?: string;
}

const variantClass = {
  hero: "aspect-[5/4] rounded-[32px]",
  card: "aspect-[4/3] rounded-[24px]",
  contentCard: "aspect-[16/10] rounded-[24px]",
  banner: "min-h-[360px] rounded-[30px]",
  article: "aspect-[16/10] rounded-[30px]",
  pageHero: "aspect-[16/11] rounded-[30px]"
};

export default function SoftImageFrame({
  fileName,
  alt,
  purpose,
  size,
  variant = "card",
  fit = "cover",
  position = "object-center",
  fade = "bottom",
  overlay = true,
  className = "",
  imageClassName = ""
}: SoftImageFrameProps) {
  const fadeClass =
    fade === "left"
      ? "bg-[linear-gradient(to_right,rgba(248,241,230,0.86),rgba(248,241,230,0.22),rgba(248,241,230,0))]"
      : fade === "bottom"
        ? "bg-[linear-gradient(to_top,rgba(78,57,42,0.28),rgba(248,241,230,0.08),transparent)]"
        : "";

  return (
    <div
      className={`group relative overflow-hidden bg-[#f4eadc] shadow-[0_24px_70px_rgba(86,62,38,0.10)] ${variantClass[variant]} ${className}`}
    >
      <ImageSlot
        fileName={fileName}
        alt={alt}
        purpose={purpose}
        size={size}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${position} transition duration-700 ease-out`}
        imageClassName={imageClassName}
      />
      {overlay && <div className="pointer-events-none absolute inset-0 bg-[#f5e8d3]/15" />}
      {fade !== "none" && <div className={`pointer-events-none absolute inset-0 ${fadeClass}`} />}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_46px_rgba(255,248,236,0.32)]" />
    </div>
  );
}
