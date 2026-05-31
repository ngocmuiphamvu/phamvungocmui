/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const MARQUEE_ITEMS = [
  "Web & App Development",
  "AI Automation",
  "Dashboard Design",
  "Internal Management System",
  "Mobile App",
  "Data Analysis",
  "Tech Consulting",
  "Chess Thinking",
  "Finance Mindset",
  "Product Builder",
  "Fast MVP"
];

export default function Marquee() {
  // We duplicate the list to make a seamless continuous loop
  const duplicatedItems = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="w-full bg-neutral-100 dark:bg-[#161616] border-y border-neutral-200 dark:border-neutral-800 py-6 overflow-hidden relative select-none">
      {/* Soft gradient blur on edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-neutral-100 to-transparent dark:from-[#161616] dark:to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-neutral-100 to-transparent dark:from-[#161616] dark:to-transparent z-10 pointer-events-none" />
      
      <div className="flex w-max">
        <motion.div
          className="flex items-center gap-16 whitespace-nowrap pr-16"
          animate={{ x: [0, "-33.333%"] }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
        >
          {duplicatedItems.map((item, idx) => (
            <div key={idx} className="flex items-center gap-8">
              <span className="text-sm sm:text-base font-display font-medium tracking-wide text-neutral-700 dark:text-neutral-300">
                {item}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 block shrink-0" />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
