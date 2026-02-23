"use client";

import { ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  children: ReactNode;
}

export function PageTransition({ children }: Props) {
  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={(children as any)?.key ?? "page"}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="min-h-screen"
      >
        {children}
      </motion.main>
    </AnimatePresence>
  );
}

