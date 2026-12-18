import React from "react";

export interface RadialGlowButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  download?: string | boolean;
  as?: "button" | "a";
  "data-accent"?: string;
}

/**
 * Radial Glow Button — monochrome institutional CTA button.
 * Neutral monochrome by default; allows explicit accent overrides via className.
 */
export const RadialGlowButton: React.FC<RadialGlowButtonProps> = ({
  children,
  className = "",
  href,
  target,
  rel,
  download,
  as,
  onClick,
  ...props
}) => {
  const isLink = !!href || as === "a";
  const Tag = isLink ? "a" : "button";

  const hasCustomBg = /\bbg-/.test(className);
  const defaultSurface = hasCustomBg
    ? "border"
    : "bg-[#202024] text-[#F4F4F5] border border-white/15 hover:bg-[#27272A] hover:border-white/30";

  const tagProps = isLink
    ? { href, target, rel, download, ...props }
    : { onClick, type: "button" as const, ...props };

  return (
    <div className="relative inline-block">
      <Tag
        {...(tagProps as any)}
        className={`type-body inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl shadow-lg cursor-pointer transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F5] ${defaultSurface} ${className}`}
        onClick={onClick}
      >
        {children}
      </Tag>
    </div>
  );
};
