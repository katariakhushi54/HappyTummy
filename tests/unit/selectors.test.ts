import { describe, it, expect } from 'vitest';
import { getItemsByCategory, getFeaturedItems, getBestsellers, getItemsForCraving, getMenuItem } from '../../lib/menu/selectors';

describe('Menu Selectors', () => {
  it('should return items by category', () => {
    const items = getItemsByCategory('pizza');
    expect(items.length).toBeGreaterThan(0);
    expect(items[0].categoryId).toBe('pizza');
  });

  it('should return empty array for non-existent category', () => {
    const items = getItemsByCategory('non-existent');
    expect(items).toEqual([]);
  });

  it('should return featured items', () => {
    const items = getFeaturedItems();
    expect(items.length).toBeGreaterThan(0);
    expect(items[0].isFeatured).toBe(true);
  });

  it('should return bestsellers', () => {
    const items = getBestsellers();
    // In our dummy data, we don't have bestsellers yet.
    expect(items).toEqual([]);
  });

  it('should return items for craving', () => {
    const items = getItemsForCraving('cheesy');
    expect(items.length).toBeGreaterThan(0);
    expect(items[0].cravingIds).toContain('cheesy');
  });

  it('should return undefined for non-existent craving', () => {
    const items = getItemsForCraving('non-existent');
    expect(items).toEqual([]);
  });

  it('should return a specific item by ID', () => {
    const item = getMenuItem('cheese-overloaded-pizza');
    expect(item).toBeDefined();
    expect(item?.id).toBe('cheese-overloaded-pizza');
  });

  it('should return undefined for non-existent item ID', () => {
    const item = getMenuItem('non-existent');
    expect(item).toBeUndefined();
  });
});
