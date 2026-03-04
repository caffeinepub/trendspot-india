import { motion } from "motion/react";
import { useState } from "react";
import { Category, type Product } from "../backend";
import { EmptyState } from "../components/catalog/EmptyState";
import { type FilterCategory, Header } from "../components/catalog/Header";
import { ProductCard } from "../components/catalog/ProductCard";
import { ProductModal } from "../components/catalog/ProductModal";
import { ProductSkeleton } from "../components/catalog/ProductSkeleton";
import { useGetProductsByCategory } from "../hooks/useQueries";

export function CatalogPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsByCategory(activeCategory);

  const handleCategoryChange = (cat: FilterCategory) => {
    setActiveCategory(cat);
  };

  return (
    <>
      <Header
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />

      <main className="max-w-screen-xl mx-auto px-5 md:px-10 lg:px-16">
        {/* Editorial hero bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-end justify-between py-10 md:py-14 border-b border-border mb-10 md:mb-14"
        >
          <div>
            <p className="text-[9px] tracking-wide-editorial uppercase text-muted-foreground mb-2 font-medium">
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
              })}{" "}
              Collection
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-light text-foreground italic leading-tight">
              {activeCategory === "All" ? "New Arrivals" : activeCategory}
            </h2>
          </div>
          {!isLoading && products && products.length > 0 && (
            <p className="text-[10px] tracking-editorial text-muted-foreground uppercase hidden sm:block">
              {products.length} {products.length === 1 ? "piece" : "pieces"}
            </p>
          )}
        </motion.div>

        {/* Content area */}
        {isLoading && <ProductSkeleton count={4} />}

        {isError && (
          <div
            data-ocid="catalog.error_state"
            className="flex flex-col items-center py-24 text-center"
          >
            <div className="w-12 h-px bg-border mb-8" />
            <p className="text-xs tracking-editorial uppercase text-muted-foreground">
              Something went wrong loading the collection
            </p>
          </div>
        )}

        {!isLoading && !isError && products && products.length === 0 && (
          <EmptyState category={activeCategory} />
        )}

        {!isLoading && !isError && products && products.length > 0 && (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10 pb-20"
          >
            {products.map((product, index) => (
              <ProductCard
                key={String(product.id)}
                product={product}
                index={index}
                onView={setSelectedProduct}
              />
            ))}
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-auto">
        <div className="max-w-screen-xl mx-auto px-5 md:px-10 lg:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-xs tracking-editorial text-muted-foreground italic">
            Atelier — Curated Fashion
          </p>
          <p className="text-[10px] tracking-wide text-muted-foreground">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </div>
      </footer>

      {/* Product detail modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </>
  );
}
