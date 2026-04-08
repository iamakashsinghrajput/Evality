import { type ButtonHTMLAttributes, type AnchorHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

type BaseProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  children: React.ReactNode;
};

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<Variant, string> = {
  primary:
    "text-white bg-gradient-to-r from-[#7B6FE0] via-[#6357D9] to-[#4A3FC0] hover:shadow-[0_4px_20px_rgba(99,87,217,0.3)]",
  secondary:
    "text-[#6357D9] bg-[#6357D9]/10 hover:bg-[#6357D9]/15",
  outline:
    "text-gray-700 bg-white border border-gray-200 hover:border-[#6357D9]/30 hover:text-[#6357D9]",
  ghost:
    "text-gray-600 hover:text-gray-900 hover:bg-gray-50",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-[13px] rounded-full gap-1.5",
  md: "px-6 py-2.5 text-[14px] rounded-full gap-2",
  lg: "px-7 py-3 text-[15px] rounded-full gap-2",
};

export default function Button({
  variant = "primary",
  size = "md",
  withArrow = false,
  children,
  ...props
}: ButtonProps) {
  const classes = [
    "group/btn relative inline-flex items-center justify-center font-semibold transition-all duration-300 active:scale-[0.98] cursor-pointer select-none",
    variantClasses[variant],
    sizeClasses[size],
  ].join(" ");

  const arrow = withArrow && (
    <svg
      className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );

  if ("href" in props && props.href) {
    const { href, className, ...rest } = props as ButtonAsLink;
    return (
      <a href={href} className={`${classes} ${className ?? ""}`} {...rest}>
        {children}
        {arrow}
      </a>
    );
  }

  const { className, ...buttonRest } = props as ButtonAsButton;
  return (
    <button className={`${classes} ${className ?? ""}`} {...buttonRest}>
      {children}
      {arrow}
    </button>
  );
}
