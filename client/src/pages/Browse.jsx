import { useSearchParams } from "react-router";
import { useEffect, useId, useRef, useState } from "react";
import useFetch from "../hooks/useFetch";
import { getListings } from "../api/listings";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";
import ListingGrid from "../components/ListingGrid";
import ListingGridSkeleton from "../components/ListingGridSkeleton";
import Button from "../components/Button";
import SearchBar from "../components/SearchBar";
import { IoChevronBack, IoChevronForward } from "react-icons/io5";

const LIMIT = 20;
const parsePage = (raw) => (raw && /^[1-9]\d*$/.test(raw) ? Number(raw) : 1);
const CATEGORIES = [
  "Desktop",
  "Processor",
  "GPU",
  "Motherboard",
  "RAM",
  "Storage",
  "PSU",
  "Cooler",
  "Case",
];

const SORTS = [
  { value: "newest", label: "Newest", ariaLabel: "Sort by newest" },
  {
    value: "price_asc",
    label: "Lowest price",
    ariaLabel: "Sort by price, low to high",
  },
  {
    value: "price_desc",
    label: "Highest price",
    ariaLabel: "Sort by price, high to low",
  },
];

const SortControl = ({ sort, onChange }) => {
  const labelId = useId();
  const activeSort = sort ?? "newest";

  return (
    <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5 lg:shrink-0">
      <span
        id={labelId}
        className="text-xs font-semibold text-zinc-500 sm:whitespace-nowrap"
      >
        Sort by
      </span>
      <div
        role="group"
        aria-labelledby={labelId}
        className="grid grid-cols-3 rounded-xl border border-zinc-200 bg-zinc-100/90 p-1 sm:inline-flex"
      >
        {SORTS.map((option) => {
          const isActive = activeSort === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isActive}
              aria-label={option.ariaLabel}
              onClick={() =>
                onChange(option.value === "newest" ? "" : option.value)
              }
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-center text-xs whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:px-3 sm:text-[13px] ${
                isActive
                  ? "bg-white font-semibold text-zinc-950 shadow-xs ring-1 ring-zinc-950/8"
                  : "font-medium text-zinc-600 hover:text-zinc-950"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const CategoryControl = ({ activeCategory, onSelect }) => {
  const railRef = useRef(null);
  const [scrollEdges, setScrollEdges] = useState({ left: false, right: false });

  useEffect(() => {
    const el = railRef.current;
    if (!el) return;

    const updateEdges = () => {
      setScrollEdges({
        left: el.scrollLeft > 4,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      });
    };

    updateEdges();
    el.addEventListener("scroll", updateEdges, { passive: true });
    window.addEventListener("resize", updateEdges);
    return () => {
      el.removeEventListener("scroll", updateEdges);
      window.removeEventListener("resize", updateEdges);
    };
  }, []);

  const scrollByAmount = (direction) => {
    railRef.current?.scrollBy({ left: direction * 220, behavior: "smooth" });
  };

  const items = [
    { value: "", label: "All categories" },
    ...CATEGORIES.map((c) => ({ value: c, label: c })),
  ];

  return (
    <div className="relative mt-4 border-b border-zinc-200">
      <div
        ref={railRef}
        role="group"
        aria-label="Filter by category"
        className="flex items-center gap-1 overflow-x-auto pr-8 scrollbar-none md:pr-0 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => {
          const isActive = (activeCategory ?? "") === item.value;
          const isFirst = index === 0;
          return (
            <button
              key={item.label}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect(item.value)}
              className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-t-md pt-2 pb-3 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-inset ${
                isFirst ? "pr-3 pl-0.5" : "px-3"
              } ${
                isActive
                  ? `font-semibold text-zinc-950 after:absolute after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand ${
                      isFirst ? "after:right-2 after:left-0" : "after:inset-x-2"
                    }`
                  : "font-medium text-zinc-600 hover:text-zinc-950"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {scrollEdges.left && (
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Scroll categories left"
          className="absolute inset-y-0 left-0 flex w-11 cursor-pointer items-center justify-start bg-linear-to-r from-white via-white/95 via-55% to-transparent pb-1 pl-0.5 text-zinc-600 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <IoChevronBack className="h-4 w-4" aria-hidden="true" />
        </button>
      )}

      {scrollEdges.right && (
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Scroll categories right"
          className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-end bg-linear-to-l from-white via-white/95 via-55% to-transparent pr-0.5 pb-1 text-zinc-600 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <IoChevronForward className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

const Browse = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get("page"));
  const rawCategory = searchParams.get("category");
  const category = CATEGORIES.includes(rawCategory) ? rawCategory : undefined;
  const rawSort = searchParams.get("sort");
  const sort = SORTS.some((s) => s.value === rawSort) ? rawSort : undefined;
  const q = searchParams.get("q")?.trim().slice(0, 100) || undefined;

  const {
    data: body,
    loading,
    error,
    refetch,
  } = useFetch(
    (signal) => getListings({ page, limit: LIMIT, category, sort, q }, signal),
    [page, category, sort, q],
  );

  const updateParams = (updates) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      for (const [name, value] of Object.entries(updates)) {
        if (value) next.set(name, value);
        else next.delete(name);
      }
      next.delete("page");
      return next;
    });
  };

  const total = body?.pagination?.total;
  const hasFilters = Boolean(category || q || sort);
  const resetFilters = () => setSearchParams(new URLSearchParams());

  const goToPage = (n) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (n <= 1) next.delete("page");
      else next.set("page", String(n));
      return next;
    });
    window.scrollTo({ top: 0 });
  };

  const renderContent = () => {
    if (loading) {
      return <ListingGridSkeleton count={LIMIT} />;
    }

    if (error) {
      return <ErrorMessage message={error.message} onRetry={refetch} />;
    }

    const listings = body?.data ?? [];

    // API returns 200 with data: [] when page is past the last page
    if (listings.length === 0 && page > 1) {
      const firstPageParams = new URLSearchParams(searchParams);
      firstPageParams.delete("page");
      const query = firstPageParams.toString();

      return (
        <EmptyState
          title="No listings on this page"
          description="There aren't any listings this far back. Head back to the first page to keep browsing."
        >
          <Button
            to={query ? `/listings?${query}` : "/listings"}
            variant="primary"
          >
            <span>Back to listings</span>
          </Button>
        </EmptyState>
      );
    }

    if (listings.length === 0 && (category || q)) {
      const details = [
        q ? `matching "${q}"` : null,
        category ? `in ${category}` : null,
      ]
        .filter(Boolean)
        .join(" ");

      return (
        <EmptyState
          title="No listings match your filters"
          description={`Nothing found ${details}. Try broadening your search or switching categories.`}
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {q && category && (
              <Button
                type="button"
                variant="secondary"
                onClick={() => updateParams({ q: "" })}
              >
                Clear search
              </Button>
            )}
            <Button
              type="button"
              variant="primary"
              onClick={() => updateParams({ q: "", category: "" })}
            >
              Reset filters
            </Button>
          </div>
        </EmptyState>
      );
    }

    if (listings.length === 0) {
      return (
        <EmptyState
          title="No listings available yet"
          description="Check back again soon or list your own gear to get started."
        >
          <Button to="/listings/new" variant="primary">
            <span>List an item</span>
          </Button>
        </EmptyState>
      );
    }

    return (
      <>
        <ListingGrid listings={listings} />
        <Pagination
          page={body?.pagination?.page ?? page}
          totalPages={body?.pagination?.totalPages ?? 1}
          onChange={goToPage}
        />
      </>
    );
  };

  return (
    <>
      <h1 className="mb-6 text-lg lg:text-2xl font-semibold text-zinc-950">
        Browse listings
      </h1>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full lg:max-w-2xl">
          <SearchBar />
        </div>
        <SortControl
          sort={sort}
          onChange={(value) => updateParams({ sort: value })}
        />
      </div>

      <CategoryControl
        activeCategory={category}
        onSelect={(value) => updateParams({ category: value })}
      />

      <div className="my-4 flex min-h-9 items-center justify-between gap-3">
        <p className="text-sm text-zinc-600" aria-live="polite">
          {total !== undefined &&
            `${total} ${total === 1 ? "listing" : "listings"}`}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer text-sm font-semibold text-brand hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
          >
            Reset filters
          </button>
        )}
      </div>
      {renderContent()}
    </>
  );
};

export default Browse;
