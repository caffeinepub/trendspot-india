import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { Category } from "../../backend";

type FilterCategory = "All" | Category;

const CATEGORIES: FilterCategory[] = [
  "All",
  Category.Tops,
  Category.Bottoms,
  Category.Outerwear,
  Category.Dresses,
];

interface HeaderProps {
  activeCategory: FilterCategory;
  onCategoryChange: (cat: FilterCategory) => void;
}

export function Header({ activeCategory, onCategoryChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-xs"
          : "bg-background border-b border-border",
      )}
    >
      {/* Top bar: brand name */}
      <div className="flex items-center justify-center py-5 px-6">
        <h1 className="font-display text-xl tracking-wide-editorial text-foreground uppercase font-light">
          Atelier
        </h1>
      </div>

      {/* Category nav */}
      <nav
        className="flex items-center justify-center gap-0 border-t border-border overflow-x-auto scrollbar-none"
        aria-label="Product categories"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            data-ocid="catalog.tab"
            onClick={() => onCategoryChange(cat)}
            className={cn(
              "relative px-6 py-3 text-[10px] tracking-editorial uppercase transition-all duration-300 whitespace-nowrap",
              "font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
              activeCategory === cat
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {cat}
            {activeCategory === cat && (
              <span className="absolute bottom-0 left-6 right-6 h-px bg-foreground" />
            )}
          </button>
        ))}
      </nav>
    </header>
  );
}

export type { FilterCategory };
