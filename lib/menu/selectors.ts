import { categories, items, cravings } from '../../data/menu';

export const getCategories = () => categories;

export const getVisibleCategories = () => categories.filter(c => c.isActive).sort((a, b) => a.order - b.order);

export const getMenuItems = () => items;

export const getAvailableItems = () => items.filter(i => i.isAvailable);

export const getItemsByCategory = (categoryId: string) => items.filter(i => i.categoryId === categoryId);

export const getFeaturedItems = () => items.filter(i => i.isFeatured);

export const getBestsellers = () => items.filter(i => i.isBestseller);

export const getCravings = () => cravings;

export const getItemsForCraving = (cravingId: string) => items.filter(i => i.cravingIds.includes(cravingId));

export const getMenuItem = (id: string) => items.find(i => i.id === id);
