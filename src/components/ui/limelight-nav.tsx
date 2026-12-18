import React, { useState } from "react";
import { motion } from "framer-motion";
import { Home, FileText, TrendingUp, Cpu, Award, Mail, Layers, GraduationCap } from "lucide-react";

export interface NavItem {
  id: string;
  icon: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
}

export interface LimelightNavProps {
  items?: NavItem[];
  activeId?: string;
  onSelect?: (id: string) => void;
  className?: string;
  spotlightColor?: string;
}

const defaultNavItems: NavItem[] = [
  { id: "hero", icon: <Home className="w-3.5 h-3.5" />, label: "Home", href: "#hero" },
  { id: "research", icon: <FileText className="w-3.5 h-3.5" />, label: "Research", href: "#research" },
  { id: "vrl-logistics", icon: <TrendingUp className="w-3.5 h-3.5" />, label: "VRL Model", href: "#vrl-logistics" },
  { id: "projects", icon: <Cpu className="w-3.5 h-3.5" />, label: "AI Tools", href: "#projects" },
  { id: "skills", icon: <Layers className="w-3.5 h-3.5" />, label: "Skills", href: "#skills" },
  { id: "credentials", icon: <Award className="w-3.5 h-3.5" />, label: "Credentials", href: "#credentials" },
  { id: "education", icon: <GraduationCap className="w-3.5 h-3.5" />, label: "Timeline", href: "#education" },
  { id: "contact", icon: <Mail className="w-3.5 h-3.5" />, label: "Contact", href: "#contact" },
];

/**
 * LimelightNav — Floating monochrome spotlight navigation dock.
 * Features an active luminous beam that tracks the selected item with spring physics.
 */
export const LimelightNav: React.FC<LimelightNavProps> = ({
  items = defaultNavItems,
  activeId,
  onSelect,
  className = "",
  spotlightColor = "rgba(244, 244, 245, 0.2)",
}) => {
  const [internalActive, setInternalActive] = useState<string>(
    activeId || (items[0]?.id ?? "home")
  );

  const currentActive = activeId !== undefined ? activeId : internalActive;

  const handleItemClick = (item: NavItem) => {
    setInternalActive(item.id);
    if (onSelect) onSelect(item.id);
    if (item.onClick) item.onClick();
  };

  return (
    <nav
      aria-label="Portfolio Navigation"
      className={`relative inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#121418]/90 backdrop-blur-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.55)] max-w-full ${className}`}
    >
      {items.map((item) => {
        const isActive = currentActive === item.id;
        const Component = (item.href ? "a" : "button") as "a" | "button";
        const componentProps = item.href
          ? { href: item.href }
          : { type: "button" as const };

        return (
          <Component
            key={item.id}
            {...(componentProps as any)}
            onClick={() => handleItemClick(item)}
            className={`type-label relative group px-2 py-1.5 rounded-xl flex items-center gap-1.5 transition-all duration-200 select-none outline-none focus-visible:ring-1 focus-visible:ring-white/50 whitespace-nowrap shrink-0 ${
              isActive
                ? "text-white"
                : "text-[#A1A1AA] hover:text-white hover:bg-white/[0.04]"
            }`}
          >
            {/* The Limelight Spotlight Beam */}
            {isActive && (
              <motion.div
                layoutId="limelight-spotlight"
                transition={{
                  type: "spring",
                  stiffness: 380,
                  damping: 30,
                }}
                className="absolute inset-0 rounded-xl pointer-events-none"
              >
                {/* Top Spotlight Source Glow */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full blur-[2px]"
                  style={{
                    backgroundColor: "#F4F4F5",
                    boxShadow: "0 0 12px 2px rgba(244, 244, 245, 0.55)",
                  }}
                />

                {/* Light Cone radiating downward */}
                <div
                  className="absolute inset-x-0 -top-3 h-full rounded-xl pointer-events-none opacity-60"
                  style={{
                    background: `radial-gradient(ellipse at 50% -10%, ${spotlightColor} 0%, rgba(244, 244, 245, 0.06) 55%, transparent 80%)`,
                  }}
                />

                {/* Highlight Pill Backdrop */}
                <div className="absolute inset-0 rounded-xl bg-white/10 border border-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]" />
              </motion.div>
            )}

            {/* Icon */}
            <span
              className={`relative z-10 transition-transform duration-200 shrink-0 ${
                isActive ? "text-white scale-110" : "text-[#A1A1AA] group-hover:text-white group-hover:scale-105"
              }`}
            >
              {item.icon}
            </span>

            {/* Label */}
            <span className="relative z-10 whitespace-nowrap">
              {item.label}
            </span>
          </Component>
        );
      })}
    </nav>
  );
};

export default LimelightNav;
