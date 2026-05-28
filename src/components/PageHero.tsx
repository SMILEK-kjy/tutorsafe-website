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
  price: { rail: "bg-goldbrown/70", eyebrow: "text-goldbrown", wash: "bg-butter/45" },
  community: { rail: "bg-olive/70", eyebrow: "text-olive", wash: "bg-sage/45" },
  experience: { rail: "bg-clay/70", eyebrow: "text-clay", wash: "bg-oat/50" },
  teacher: { rail: "bg-mocha/70", eyebrow: "text-mocha", wash: "bg-linen/60" },
  partner: { rail: "bg-taupe/70", eyebrow: "text-taupe", wash: "bg-mist/70" },
  message: { rail: "bg-olive/60", eyebrow: "text-olive", wash: "bg-mist/70" }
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
