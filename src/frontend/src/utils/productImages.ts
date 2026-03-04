const PRODUCT_IMAGE_MAP: Record<string, string> = {
  "Slim-Fit Indigo Denim Jeans":
    "/assets/generated/jeans-catalog.dim_800x1000.jpg",
  "Classic Linen Button-Down Shirt":
    "/assets/generated/linen-shirt-catalog.dim_800x1000.jpg",
  "Tailored Camel Wool Blazer":
    "/assets/generated/blazer-catalog.dim_800x1000.jpg",
  "Sage Satin Midi Slip Dress":
    "/assets/generated/dress-catalog.dim_800x1000.jpg",
};

export function getProductImage(name: string): string {
  return (
    PRODUCT_IMAGE_MAP[name] ??
    "/assets/generated/jeans-catalog.dim_800x1000.jpg"
  );
}

export function formatPrice(cents: bigint): string {
  const dollars = Number(cents) / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(dollars);
}
