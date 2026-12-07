import { useSearchParams } from "react-router";
import useFetch from "../hooks/useFetch";
import { getListings } from "../api/listings";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import Pagination from "../components/Pagination";
import ListingGrid from "../components/ListingGrid";
import ListingGridSkeleton from "../components/ListingGridSkeleton";
import Button from "../components/Button";

const LIMIT = 20;
const parsePage = (raw) => (raw && /^[1-9]\d*$/.test(raw) ? Number(raw) : 1);

const Browse = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parsePage(searchParams.get("page"));

  const {
    data: body,
    loading,
    error,
    refetch,
  } = useFetch((signal) => getListings({ page, limit: LIMIT }, signal), [page]);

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
      {renderContent()}
    </>
  );
};

export default Browse;
