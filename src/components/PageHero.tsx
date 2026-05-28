import { ReactNode } from "react";
import SoftImageFrame from "./SoftImageFrame";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  fileName: string;
  imageAlt: string;
  purpose?: string;
  size?: string;
  tone?: "default" | "price" | "community" | "experience" | "teacher" | "partner" | "message";
  children?: ReactNode;
}

const toneStyle = {
  default: { rail: "bg-moss/50", eyebrow: "text-moss", wash: "bg-sage/30" },
  price: { rail: "bg-goldbrown/70", eyebrow: "text-goldbrown", wash: "bg-[#f6e6b8]/45" },
  community: { rail: "bg-[#879169]/70", eyebrow: "text-[#879169]", wash: "bg-sage/45" },
  experience: { rail: "bg-[#c98c65]/70", eyebrow: "text-[#c98c65]", wash: "bg-[#ead8be]/50" },
  teacher: { rail: "bg-[#8b6548]/70", eyebrow: "text-[#8b6548]", wash: "bg-linen/60" },
  partner: { rail: "bg-[#8c7b67]/70", eyebrow: "text-[#8c7b67]", wash: "bg-[#eef0e8]/70" },
  message: { rail: "bg-[#879169]/60", eyebrow: "text-[#879169]", wash: "bg-[#eef0e8]/70" }
};

export default function PageHero({
  eyebrow,
  title,
  description,
  fileName,
  imageAlt,
  purpose,
  size = "1600 × 1050",
  tone = "default",
  children
}: PageHeroProps) {
  const style = toneStyle[tone];

  return (
    <div className="relative grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
      <div className={`pointer-events-none absolute -left-4 top-10 hidden h-28 w-1 rounded-full ${style.rail} lg:block`} />
      <div className="relative">
        <div className={`pointer-events-none absolute -left-5 -top-5 h-24 w-24 rounded-full ${style.wash} blur-2xl`} />
        <p className={`eyebrow relative ${style.eyebrow}`}>{eyebrow}</p>
        <h1 className="title-display mt-3">{title}</h1>
        <p className="mt-5 max-w-2xl leading-8 text-coffee">{description}</p>
        {children && <div className="mt-7">{children}</div>}
      </div>
      <SoftImageFrame
        fileName={fileName}
        alt={imageAlt}
        purpose={purpose}
        size={size}
        variant="pageHero"
        fade="left"
      />
    </div>
  );
}
