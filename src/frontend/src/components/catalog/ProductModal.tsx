import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { Product } from "../../backend";
import { formatPrice, getProductImage } from "../../utils/productImages";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error("Please select a size before adding to cart.");
      return;
    }
    toast.success(`${product?.name} (${selectedSize}) added to cart.`);
  };

  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Modal panel */}
          <motion.div
            key="modal"
            data-ocid="product.dialog"
            aria-label={product.name}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={cn(
              "fixed z-50 inset-x-4 top-[50%] -translate-y-1/2",
              "md:inset-auto md:left-[50%] md:-translate-x-1/2 md:-translate-y-1/2 md:top-[50%]",
              "md:w-[880px] md:max-w-[92vw]",
              "bg-card overflow-hidden shadow-2xl",
            )}
          >
            {/* Close button */}
            <button
              type="button"
              data-ocid="product.close_button"
              onClick={onClose}
              className={cn(
                "absolute top-4 right-4 z-10 p-2",
                "text-muted-foreground hover:text-foreground transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              )}
              aria-label="Close product detail"
            >
              <X size={18} strokeWidth={1.5} />
            </button>

            <div className="grid md:grid-cols-[1fr_1fr] h-full">
              {/* Left: Product image */}
              <div
                className="relative overflow-hidden bg-muted"
                style={{ aspectRatio: "4 / 5" }}
              >
                <img
                  src={getProductImage(product.name)}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              {/* Right: Product details */}
              <div className="flex flex-col justify-between p-8 md:p-10 overflow-y-auto max-h-[80vh] md:max-h-none">
                <div className="space-y-6">
                  {/* Category */}
                  <p className="text-[9px] tracking-wide-editorial uppercase text-muted-foreground font-medium">
                    {product.category}
                  </p>

                  {/* Name */}
                  <div>
                    <h2 className="font-display text-2xl md:text-3xl font-light text-foreground leading-tight">
                      {product.name}
                    </h2>
                    <p className="mt-3 text-lg text-foreground/70 font-medium">
                      {formatPrice(product.price)}
                    </p>
                  </div>

                  {/* Divider */}
                  <div className="w-full h-px bg-border" />

                  {/* Description */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>

                  {/* Sizes */}
                  {product.sizes.length > 0 && (
                    <div className="space-y-2.5">
                      <label
                        htmlFor="size-select"
                        className="text-[9px] tracking-editorial uppercase text-muted-foreground font-medium block"
                      >
                        Size
                      </label>
                      <Select
                        value={selectedSize}
                        onValueChange={setSelectedSize}
                      >
                        <SelectTrigger
                          id="size-select"
                          data-ocid="product.select"
                          className="w-full border-border bg-background text-foreground rounded-none h-10 text-xs tracking-wide"
                        >
                          <SelectValue placeholder="Select a size" />
                        </SelectTrigger>
                        <SelectContent className="rounded-none">
                          {product.sizes.map((size) => (
                            <SelectItem
                              key={size}
                              value={size}
                              className="text-xs tracking-wide"
                            >
                              {size}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}
                </div>

                {/* CTA */}
                <div className="mt-8 space-y-3">
                  <Button
                    data-ocid="product.primary_button"
                    className={cn(
                      "w-full h-11 rounded-none",
                      "bg-foreground text-background hover:bg-foreground/85",
                      "text-[10px] tracking-editorial uppercase font-medium",
                      "transition-all duration-200",
                    )}
                    onClick={handleAddToCart}
                  >
                    Add to Cart
                  </Button>
                  <p className="text-center text-[9px] text-muted-foreground tracking-wide">
                    Free returns · Secure checkout
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
