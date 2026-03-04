import { cn } from "@/lib/utils";
import { motion } from "motion/react";
import type { Product } from "../../backend";
import { formatPrice, getProductImage } from "../../utils/productImages";

interface ProductCardProps {
  product: Product;
  index: number;
  onView: (product: Product) => void;
}

export function ProductCard({ product, index, onView }: ProductCardProps) {
  const imageUrl = getProductImage(product.name);
  const markerIndex = index + 1;

  return (
    <motion.article
      data-ocid={`catalog.item.${markerIndex}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: index * 0.08,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group relative cursor-pointer"
      onClick={() => onView(product)}
    >
      {/* Image wrapper — 4:5 aspect ratio */}
      <div
        className="product-img-wrap relative overflow-hidden bg-muted"
        style={{ aspectRatio: "4 / 5" }}
      >
        <img
          src={imageUrl}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />

        {/* Hover overlay */}
        <div
          className={cn(
            "absolute inset-0 flex items-end justify-center pb-6",
            "opacity-0 group-hover:opacity-100 transition-opacity duration-300",
            "bg-gradient-to-t from-foreground/20 via-transparent to-transparent",
          )}
        >
          <button
            type="button"
            data-ocid="product.open_modal_button"
            className={cn(
              "px-7 py-2.5 text-[10px] tracking-editorial uppercase",
              "bg-background/95 text-foreground backdrop-blur-sm",
              "transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            )}
            onClick={(e) => {
              e.stopPropagation();
              onView(product);
            }}
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Card info */}
      <div className="mt-3 space-y-0.5 px-0.5">
        <p className="text-[9px] tracking-editorial uppercase text-muted-foreground font-medium">
          {product.category}
        </p>
        <h2 className="text-sm text-foreground font-normal leading-snug line-clamp-1">
          {product.name}
        </h2>
        <p className="text-sm text-foreground/80 font-medium mt-0.5">
          {formatPrice(product.price)}
        </p>
      </div>
    </motion.article>
  );
}
