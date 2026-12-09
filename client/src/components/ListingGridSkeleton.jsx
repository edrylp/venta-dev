const ListingGridSkeleton = ({
  count,
  className = "grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4",
}) => {
  return (
    <div className={className} aria-busy="true">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="flex h-full flex-col animate-pulse">
          {/* Image Placeholder */}
          <div className="aspect-square w-full shrink-0 rounded-lg bg-zinc-200" />

          {/* Details Placeholders */}
          <div className="mt-2 flex flex-1 flex-col">
            {/* Price */}
            <div className="h-5 w-2/5 rounded bg-zinc-200" />

            {/* Title */}
            <div className="mt-2 space-y-1.5">
              <div className="h-4 w-full rounded bg-zinc-200" />
              <div className="h-4 w-3/4 rounded bg-zinc-200" />
            </div>

            {/* Seller */}
            <div className="mt-2 h-3 w-1/2 rounded bg-zinc-200" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ListingGridSkeleton;
