import { useState } from "react";
import { Link, useParams } from "react-router";
import useFetch from "../hooks/useFetch";
import { useAuthStore } from "../store/authStore";
import { getListing } from "../api/listings";
import StatusBadge from "../components/StatusBadge";
import EmptyState from "../components/EmptyState";
import ErrorMessage from "../components/ErrorMessage";
import ListingDetailsSkeleton from "../components/ListingDetailsSkeleton";
import { BsExclamationCircleFill } from "react-icons/bs";
import Button from "../components/Button";
import { FiTag, FiCalendar, FiMapPin, FiUser } from "react-icons/fi";

const formatPrice = (amount) => {
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
  }).format(amount);
};

const dateFormat = new Intl.DateTimeFormat("en-PH", { dateStyle: "medium" });

const Gallery = ({ urls, title }) => {
  const [active, setActive] = useState(0);

  if (!urls.length) {
    return <div className="aspect-square rounded-xl bg-zinc-100" />;
  }

  return (
    <div>
      <div className="aspect-square overflow-hidden rounded-xl bg-zinc-100">
        <img
          src={urls[active]}
          alt={`${title}, photo ${active + 1} of ${urls.length}`}
          className="h-full w-full object-contain"
        />
      </div>

      {urls.length > 1 && (
        <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6">
          {urls.map((url, i) => (
            <li key={url}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === active || undefined}
                className={`block aspect-square w-full cursor-pointer overflow-hidden rounded-lg bg-zinc-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
                  i === active
                    ? "outline-2 outline-offset-2 outline-zinc-950"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <img src={url} alt="" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

const Fact = ({ icon, label, children }) => (
  <div className="flex justify-between gap-4 py-3">
    <dt className="flex gap-2 items-center text-zinc-600">
      {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
      <span>{label}</span>
    </dt>
    <dd className="text-right font-medium text-zinc-950">{children}</dd>
  </div>
);

const ListingDetails = () => {
  const { id } = useParams();
  const user = useAuthStore((s) => s.user);
  const isAdmin = user?.role === "admin";

  // user?._id is a dependency so logging in or out refetches with the right view.
  const { data, loading, error, refetch } = useFetch(
    (signal) => getListing(id, signal),
    [id, user?._id],
  );

  if (loading) {
    return (
      <main>
        <ListingDetailsSkeleton />
      </main>
    );
  }

  if (error) {
    const notFound = error.status === 404 || error.status === 400;

    return (
      <main>
        {notFound ? (
          <EmptyState
            title="Listing not found"
            description="This listing may have been sold or removed, or the link is incorrect."
          >
            <Button to="/listings">Browse listings</Button>
          </EmptyState>
        ) : (
          <ErrorMessage message={error.message} onRetry={refetch} />
        )}
      </main>
    );
  }

  const listing = data.data;
  const isHidden = listing.status !== "available";
  const isOwner = Boolean(user && listing.userId?._id === user._id);
  const isPrivilegedViewer = isAdmin || isOwner;

  return (
    <main className="mx-auto w-full">
      <nav aria-label="Breadcrumb" className="text-sm text-zinc-600">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link to="/listings" className="hover:text-zinc-950">
              Listings
            </Link>
          </li>
          <li aria-hidden="true">{">"}</li>
          <li>
            <Link
              to={`/listings?category=${encodeURIComponent(listing.category)}`}
              className="hover:text-zinc-950"
            >
              {listing.category}
            </Link>
          </li>
        </ol>
      </nav>

      {isHidden && (
        <div className="mb-5">
          {listing.status === "pending" && !isAdmin && (
            <div className="flex gap-2 items-center text-amber-900 mt-4 bg-amber-50 border border-amber-200 rounded-lg p-4">
              <BsExclamationCircleFill className="text-lg mb-auto" />
              <p className="text-sm font-semibold">
                This listing is pending review. Pending listings are only visible to you and
              admins.
              </p>
            </div>
          )}
          {listing.status === "rejected" && listing.rejectionReason && !isAdmin && (
            <div className="flex gap-2 items-center text-red-900 mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
              <BsExclamationCircleFill className="text-lg mb-auto" />
              <div>
                <p className="text-sm font-semibold">
                  This listing was rejected and only visible to you and admins.
                </p>
                <div className="flex gap-1 mt-1 whitespace-pre-line text-sm">
                  <p className="font-semibold">Rejection reason:</p>
                  <p>{listing.rejectionReason}</p>
                </div>
              </div>
            </div>
          )}
          {listing.status === "sold" && !isAdmin && (
            <div className="flex gap-2 items-center text-gray-900 mt-4 bg-gray-50 border border-gray-200 rounded-lg p-4">
              <BsExclamationCircleFill className="text-lg mb-auto" />
              <p className="text-sm font-semibold">
                This listing has been marked as sold.
              </p>
            </div>
          )}
        </div>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          <Gallery
            key={listing._id}
            urls={listing.imageUrls ?? []}
            title={listing.title}
          />
        </div>

        <section
          aria-label="Listing summary"
          className="lg:sticky lg:top-6 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1 lg:self-start"
        >
          {isPrivilegedViewer && (
            <div className="flex items-center justify-between mb-4">
              <StatusBadge status={listing.status} />
              <time dateTime={listing.updatedAt} className="text-sm font-medium">
                Last Updated: {dateFormat.format(new Date(listing.updatedAt))}
              </time>
            </div>
          )}
          
          <h1 className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
            {listing.title}
          </h1>
          <p className="mt-5 text-2xl font-extrabold tracking-tight tabular-nums text-brand sm:text-4xl">
            {formatPrice(listing.price)}
          </p>

          <dl className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 text-sm">
            <Fact icon={<FiTag className="h-4 w-4"/>} label="Category">
              <Link to={`/listings?category=${encodeURIComponent(listing.category)}`}>
              {listing.category}
              </Link>
            </Fact>
            <Fact icon={<FiUser className="h-4 w-4"/>} label="Seller">
              {listing.userId?.username ?? "Unknown seller"}
            </Fact>
            <Fact icon={<FiMapPin className="h-4 w-4"/>} label="Location">{listing.location}</Fact>
            <Fact icon={<FiCalendar className="h-4 w-4"/>} label="Date Listed">
              <time dateTime={listing.createdAt} className="text-sm font-medium">
                {dateFormat.format(new Date(listing.createdAt))}
              </time>
            </Fact>
          </dl>
        </section>

        <section
          aria-labelledby="description-heading"
          className="lg:col-span-7 lg:row-start-2"
        >
          <h2
            id="description-heading"
            className="text-lg font-semibold text-zinc-950"
          >
            Description
          </h2>
          <p className="mt-3 max-w-prose whitespace-pre-line leading-relaxed text-zinc-700">
            {listing.description}
          </p>
        </section>
      </div>
    </main>
  );
};

export default ListingDetails;
