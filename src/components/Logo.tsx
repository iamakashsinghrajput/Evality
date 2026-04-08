export default function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const textSize = {
    sm: "text-[18px]",
    md: "text-[20px] md:text-[22px]",
    lg: "text-[24px] md:text-[28px]",
  }[size];

  const iconSize = { sm: 22, md: 26, lg: 30 }[size];

  return (
    <span
      className={`font-display ${textSize} font-bold tracking-tight text-gray-900 inline-flex items-center gap-2`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
      >
        <circle cx="16" cy="16" r="16" fill="#1a1a2e" />
        <path
          d="M10 12l4 4-4 4M17 20h5"
          stroke="#6357D9"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Evality
    </span>
  );
}
