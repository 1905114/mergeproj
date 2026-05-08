"use client";

import { motion } from "framer-motion";
import React from "react";

interface SectionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  scale?: boolean;
  style?: React.CSSProperties;
}

export const SectionReveal: React.FC<SectionRevealProps> = ({
  children,
  className = "",
  delay = 0,
  scale = true,
  style = {},
}) => (
  <motion.div
    initial={{ opacity: 0, scale: scale ? 0.95 : 1, y: 30 }}
    whileInView={{ opacity: 1, scale: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
    style={style}
  >
    {children}
  </motion.div>
);
