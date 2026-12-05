import { MenuItem } from '../../types/menu';

export const items: MenuItem[] = [
  {
    id: 'cheese-overloaded-pizza',
    name: 'Cheese Overloaded Pizza',
    categoryId: 'pizza',
    description: '[CONTENT_REQUIRED]',
    price: 199,
    isAvailable: true,
    cravingIds: ['cheesy', 'comforting'],
    isFeatured: true,
  },
  {
    id: 'peri-peri-fries',
    name: 'Peri Peri Fries',
    categoryId: 'snacky',
    description: '[CONTENT_REQUIRED]',
    price: 99,
    isAvailable: true,
    cravingIds: ['spicy', 'snacky', 'crispy'],
  },
  {
    id: 'paneer-paratha',
    name: 'Paneer Paratha',
    categoryId: 'paratha',
    description: '[CONTENT_REQUIRED]',
    price: 120,
    isAvailable: true,
    cravingIds: ['desi', 'heavy'],
  },
  {
    id: 'masala-cheese-maggi',
    name: 'Masala Cheese Maggi',
    categoryId: 'maggi',
    description: '[CONTENT_REQUIRED]',
    price: 89,
    isAvailable: true,
    cravingIds: ['cheesy', 'desi', 'comforting'],
  }
];
