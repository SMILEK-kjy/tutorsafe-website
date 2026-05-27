import { ReactNode } from "react";
import { getImageSrc } from "../utils/images";
import SoftImageFrame from "./SoftImageFrame";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  imageName: string;
  imageAlt: string;
  children?: ReactNode;
}

export default function PageHero({ eyebrow, title, description, imageName, imageAlt, children }: PageHeroProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="title-display mt-3">{title}</h1>
        <p className="mt-5 max-w-2xl leading-8 text-coffee">{description}</p>
        {children && <div className="mt-7">{children}</div>}
      </div>
      <SoftImageFrame
        src={getImageSrc(imageName)}
        alt={imageAlt}
        placeholderName={imageName}
        suggestedSize="1600 × 1050"
        variant="pageHero"
        fade="left"
      />
    </div>
  );
}
