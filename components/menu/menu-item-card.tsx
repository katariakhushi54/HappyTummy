import * as React from "react";
import { MenuItem } from "@/types/menu";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

interface MenuItemCardProps {
  item: MenuItem;
}

export function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <div className="flex flex-col border border-surface bg-background-primary rounded-xl overflow-hidden hover:border-accent-primary transition-colors">
      <div className="aspect-[4/3] bg-surface relative flex items-center justify-center text-text-muted">
        [FOOD IMAGE]
        {item.isFeatured && (
          <Badge className="absolute top-4 left-4" variant="default">Featured</Badge>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2 gap-4">
          <h3 className="font-bold text-lg leading-tight uppercase tracking-tight">{item.name}</h3>
          <span className="font-black text-accent-primary shrink-0">₹{item.price}</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {item.cravingIds.map(tag => (
            <Badge key={tag} variant="secondary" className="uppercase text-[10px] tracking-wider">{tag}</Badge>
          ))}
        </div>
        
        <p className="text-sm text-text-secondary mb-6 flex-1">
          {item.description}
        </p>
        
        <Button 
          className="w-full uppercase tracking-wider font-bold" 
          disabled={!item.isAvailable}
        >
          {item.isAvailable ? 'Add to Order' : 'Sold Out'}
        </Button>
      </div>
    </div>
  );
}
