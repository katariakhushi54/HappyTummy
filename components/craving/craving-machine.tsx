"use client";

import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Craving, MenuItem } from "@/types/menu";
import { Button } from "../ui/button";
import { MenuItemCard } from "../menu/menu-item-card";

interface CravingMachineProps {
  cravings: Craving[];
  items: MenuItem[];
}

export function CravingMachine({ cravings, items }: CravingMachineProps) {
  const [selectedCraving, setSelectedCraving] = React.useState<string | null>(null);

  const filteredItems = React.useMemo(() => {
    if (!selectedCraving) return [];
    return items.filter(item => item.cravingIds.includes(selectedCraving));
  }, [selectedCraving, items]);

  return (
    <div className="w-full">
      {!selectedCraving ? (
        <div className="flex flex-wrap justify-center gap-4">
          {cravings.map(craving => (
            <motion.button
              key={craving.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCraving(craving.id)}
              className="px-6 py-3 border border-surface bg-background-primary rounded-full uppercase tracking-wider font-bold text-sm hover:border-accent-primary hover:text-accent-primary transition-colors cursor-pointer"
            >
              {craving.name}
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <Button 
            variant="outline" 
            onClick={() => setSelectedCraving(null)}
            className="mb-8"
          >
            ← Pick another mood
          </Button>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCraving}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="w-full"
            >
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredItems.map(item => (
                    <MenuItemCard key={item.id} item={item} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-2xl font-bold uppercase mb-4">That craving got away.</h3>
                  <p className="text-text-muted">Try picking something else!</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
