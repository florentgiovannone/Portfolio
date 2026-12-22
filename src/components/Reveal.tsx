import { ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li" | "p" | "section";
  variant?: "rise" | "scale";
};

function Reveal({
  children,
  className = "",
  as: Tag = "div",
  variant = "rise",
}: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <Tag
      ref={ref as never}
      className={`reveal reveal-${variant} ${visible ? "is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
