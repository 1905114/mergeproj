import React from "react";
import { useTextAnimation } from "@/hooks/use-text-animation";

interface AnimatedTextProps {
  text: string;
  as?: React.ElementType;
  className?: string;
  wordDelay?: number;
  baseDelay?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  as: Tag = "h2",
  className = "",
  wordDelay = 80,
  baseDelay = 0,
}) => {
  const { ref, isInView } = useTextAnimation(baseDelay);
  
  // Split by whitespace but keep the whitespace characters (including newlines)
  const segments = text.split(/(\s+)/);

  return (
    <Tag
      ref={ref}
      className={`scroll-animate-heading ${className} ${isInView ? "animate-in" : ""}`}
      style={{ whiteSpace: 'pre-wrap' }}
    >
      {segments.map((segment, index) => {
        if (/^\s+$/.test(segment)) {
          return <span key={index}>{segment}</span>;
        }

        return (
          <span
            key={index}
            className="scroll-word inline-block"
            style={{ animationDelay: `${Math.floor(index / 2) * wordDelay}ms` }}
          >
            {segment}
          </span>
        );
      })}
    </Tag>
  );
};
