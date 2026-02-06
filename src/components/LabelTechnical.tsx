import type { ReactNode } from "react";

interface LabelTechnicalProps {
  children: ReactNode;
  className?: string;
}

export const LabelTechnical = ({
  children,
  className = "",
}: LabelTechnicalProps) => (
  <div
    className={`text-[9px] uppercase tracking-[0.3em] text-starlight opacity-90 font-bold mb-6 flex items-center gap-2.5 ${className}`}>
    {children}
  </div>
);
