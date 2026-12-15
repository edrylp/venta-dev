const ListingDetailsSkeleton = () => {
  return (
    <div className="mx-auto w-full animate-pulse" aria-busy="true">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5">
        <div className="h-5 w-14 rounded bg-zinc-200" />
        <div className="h-3 w-2 rounded bg-zinc-200" />
        <div className="h-5 w-24 rounded bg-zinc-200" />
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        {/* Gallery */}
        <div className="lg:col-span-7">
          <div className="aspect-square w-full rounded-xl bg-zinc-200" />
          <div className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="aspect-square w-full rounded-lg bg-zinc-200"
              />
            ))}
          </div>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-6 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-start">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-7 w-20 rounded-lg bg-zinc-200" />
            <div className="h-5 w-32 rounded bg-zinc-200" />
          </div>

          {/* Title */}
          <div className="space-y-2">
            <div className="h-7 w-full rounded bg-zinc-200 sm:h-8" />
            <div className="h-7 w-2/3 rounded bg-zinc-200 sm:h-8" />
          </div>

          {/* Price */}
          <div className="mt-5 h-8 w-2/5 rounded bg-zinc-200 sm:h-10" />

          {/* Facts */}
          <div className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="flex justify-between gap-4 py-3">
                <div className="h-5 w-20 rounded bg-zinc-200" />
                <div className="h-5 w-28 rounded bg-zinc-200" />
              </div>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className="lg:col-span-7 lg:row-start-2">
          <div className="h-7 w-28 rounded bg-zinc-200" />
          <div className="mt-3 max-w-prose space-y-2.5">
            <div className="h-4 w-full rounded bg-zinc-200" />
            <div className="h-4 w-full rounded bg-zinc-200" />
            <div className="h-4 w-11/12 rounded bg-zinc-200" />
            <div className="h-4 w-3/4 rounded bg-zinc-200" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetailsSkeleton;
