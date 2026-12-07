interface RoofingLogoProps {
  light?: boolean;
}

export function RoofingLogo({ light = false }: RoofingLogoProps) {
  const textColor = light ? 'text-[#F3F4EF]' : 'text-[#18261D]';
  const roofStroke = light ? '#F3F4EF' : '#18261D';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="30"
        height="24"
        viewBox="0 0 30 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M2 15.5L15 4.5L28 15.5"
          stroke={roofStroke}
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M7.5 19L15 12.5L22.5 19"
          stroke="#B8862B"
          strokeWidth="2.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <rect x="20.5" y="6" width="3" height="5.5" fill="#B8862B" />
      </svg>
      <span
        className={`font-display text-[23px] font-bold tracking-[0.02em] leading-none ${textColor}`}
      >
        S &amp; S Roofing
      </span>
    </span>
  );
}
