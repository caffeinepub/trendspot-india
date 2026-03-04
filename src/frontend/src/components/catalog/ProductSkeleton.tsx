import { Skeleton } from "@/components/ui/skeleton";

export function ProductSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div
      data-ocid="catalog.loading_state"
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10"
    >
      {Array.from({ length: count }, (_, i) => `skeleton-${i}`).map((key) => (
        <div key={key} className="space-y-3">
          <Skeleton
            className="w-full bg-muted"
            style={{ aspectRatio: "4 / 5" }}
          />
          <div className="space-y-1.5 px-0.5">
            <Skeleton className="h-2.5 w-14 bg-muted" />
            <Skeleton className="h-3.5 w-3/4 bg-muted" />
            <Skeleton className="h-3.5 w-16 bg-muted" />
          </div>
        </div>
      ))}
    </div>
  );
}
