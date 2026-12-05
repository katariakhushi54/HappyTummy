import { Section } from "@/components/layout/section";
import { Container } from "@/components/layout/container";
import { getVisibleCategories, getMenuItems } from "@/lib/menu/selectors";
import { MenuCategoryNav } from "@/components/menu/menu-category-nav";
import { MenuItemCard } from "@/components/menu/menu-item-card";

export default function MenuPage() {
  const categories = getVisibleCategories();
  const items = getMenuItems();

  return (
    <>
      <MenuCategoryNav categories={categories} />
      <Section>
        <Container>
          <div className="space-y-24">
            {categories.map(category => {
              const categoryItems = items.filter(item => item.categoryId === category.id);
              if (categoryItems.length === 0) return null;

              return (
                <div key={category.id} id={category.id} className="scroll-mt-32">
                  <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-8 pb-4 border-b border-surface">
                    {category.name}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categoryItems.map(item => (
                      <MenuItemCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>
    </>
  );
}
