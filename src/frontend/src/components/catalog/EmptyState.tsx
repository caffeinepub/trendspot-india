interface EmptyStateProps {
  category: string;
}

export function EmptyState({ category }: EmptyStateProps) {
  return (
    <div
      data-ocid="catalog.empty_state"
      className="flex flex-col items-center justify-center py-32 text-center"
    >
      {/* Decorative element */}
      <div className="w-12 h-px bg-border mb-10" />
      <p className="font-display text-2xl font-light text-foreground/40 mb-3 italic">
        Nothing here yet
      </p>
      <p className="text-xs tracking-editorial uppercase text-muted-foreground">
        {category === "All"
          ? "No products available at the moment"
          : `No ${category} available right now`}
      </p>
      <div className="w-12 h-px bg-border mt-10" />
    </div>
  );
}
