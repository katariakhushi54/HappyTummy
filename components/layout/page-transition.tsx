"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { ReactNode, useRef } from "react";
import { LayoutRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";
import React from "react";

const ROUTES = ["/", "/about", "/menu", "/location"];

// Keeps the outgoing page alive during exit
function FrozenRouter({ children }: { children: ReactNode }) {
  const context = React.useContext(LayoutRouterContext);
  const frozen = useRef(context).current;
  return (
    <LayoutRouterContext.Provider value={frozen}>
      {children}
    </LayoutRouterContext.Provider>
  );
}

const peelRightKeyframes = [
  "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
  "polygon(0% 0%, 100% 0%, 100% 100%, 100% 0%)", 
  "polygon(100% 0%, 100% 0%, 100% 0%, 100% 0%)"
];

const peelLeftKeyframes = [
  "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", 
  "polygon(0% 0%, 100% 0%, 0% 0%, 0% 100%)", 
  "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)"
];

const transitionConfig = { 
  duration: 1.2, 
  times: [0, 0.5, 1],
  ease: [0.76, 0, 0.24, 1] as const
};

const pageVariants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, zIndex: 1, position: "relative" as const },
  exit: (dir: string) => {
    // Visually freeze the exiting page exactly where the user scrolled to prevent layout collapse
    const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    return {
      zIndex: 9999, 
      position: "fixed" as const, 
      top: -scrollY, 
      left: 0, 
      right: 0,
      width: "100%",
      pointerEvents: "none" as const
    };
  }
};

const imageLayerVariants = {
  initial: { 
    clipPath: peelRightKeyframes[0],
    visibility: "hidden" as const
  },
  exit: (dir: string) => ({
    clipPath: dir === "left" ? peelLeftKeyframes : peelRightKeyframes,
    visibility: "visible" as const
  })
};

const actualPageVariants = {
  initial: { 
    clipPath: peelRightKeyframes[0],
    opacity: 1 // Instantly fully visible
  },
  exit: (dir: string) => ({
    clipPath: dir === "left" ? peelLeftKeyframes : peelRightKeyframes
  })
};

export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const prevPathRef = useRef(pathname);
  const directionRef = useRef("right");

  if (pathname !== prevPathRef.current) {
    const currentIndex = ROUTES.indexOf(pathname);
    const prevIndex = ROUTES.indexOf(prevPathRef.current);
    directionRef.current = (currentIndex !== -1 && prevIndex !== -1 && currentIndex < prevIndex) ? "left" : "right";
    prevPathRef.current = pathname;
  }

  const direction = directionRef.current;

  return (
    <AnimatePresence mode="popLayout" initial={false} custom={direction}>
      <motion.div
        key={pathname}
        className="w-full origin-top-right"
        custom={direction}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ duration: 1.5 }} // Ensure parent waits for all children
      >
        
        {/* Layer 3: Bottom-most layer (Image 2) */}
        <motion.div
          className="fixed inset-0 bg-cover bg-center shadow-[-20px_20px_60px_rgba(0,0,0,0.5)] z-[-2]"
          style={{ backgroundImage: "url('/images/transition-2.png')", visibility: "hidden" }}
          custom={direction}
          variants={imageLayerVariants}
          initial="initial"
          exit="exit"
          transition={{ ...transitionConfig, delay: 0.3 }}
        />

        {/* Layer 2: Middle layer (Image 1) */}
        <motion.div
          className="fixed inset-0 bg-cover bg-center shadow-[-20px_20px_60px_rgba(0,0,0,0.5)] z-[-1]"
          style={{ backgroundImage: "url('/images/transition-1.png')", visibility: "hidden" }}
          custom={direction}
          variants={imageLayerVariants}
          initial="initial"
          exit="exit"
          transition={{ ...transitionConfig, delay: 0.15 }}
        />

        {/* Layer 1: The Actual Exiting Page */}
        <motion.div
          className="w-full min-h-screen bg-background-primary shadow-[-20px_20px_60px_rgba(0,0,0,0.5)] z-[1] relative"
          custom={direction}
          variants={actualPageVariants}
          initial="initial"
          exit="exit"
          transition={{ ...transitionConfig, delay: 0 }}
        >
          <FrozenRouter>
            {children}
          </FrozenRouter>
        </motion.div>

      </motion.div>
    </AnimatePresence>
  );
}
