interface LogoProps {
  inverted?: boolean;
  compact?: boolean;
}

function LogoMark({ inverted = false }: { inverted?: boolean }) {
  const stroke = inverted ? "#fbf7ef" : "#4f4237";
  const fill = inverted ? "#b58a52" : "#f2dfc3";
  const accent = inverted ? "#dbe2cf" : "#6f7d5b";

  return (
    <svg className="h-11 w-11 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M24 4.8l15 5.5v12.2c0 9.2-5.7 16.6-15 20.8C14.7 39.1 9 31.7 9 22.5V10.3l15-5.5z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M16 17.3c3.3-.8 5.9-.3 8 1.5 2.1-1.8 4.7-2.3 8-1.5v15.2c-3.3-.8-5.9-.3-8 1.5-2.1-1.8-4.7-2.3-8-1.5V17.3z" fill="#fbf7ef" stroke={stroke} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M24 19v14" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17.8 13.3h12.8a4.8 4.8 0 014.8 4.8v2.4" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <path d="M31.2 13.3l4.2-3.1v5.9" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.8 23.2h3.1M26.1 23.2h3.1M18.8 27.6h3.1M26.1 27.6h3.1" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ inverted = false, compact = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <LogoMark inverted={inverted} />
      {!compact && (
        <span>
          <span className={`block font-display text-xl leading-none ${inverted ? "text-paper" : "text-umber"}`}>TutorSafe</span>
          <span className={`text-xs ${inverted ? "text-paper/70" : "text-coffee/70"}`}>家教信息透明化平台</span>
        </span>
      )}
    </div>
  );
}
