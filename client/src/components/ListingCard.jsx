import { Link } from "react-router";
import { useState } from "react";
import { FiImage } from "react-icons/fi";

const ListingCard = ({ listing = {} }) => {
  const [failed, setFailed] = useState(false);
  const { _id, title, price, imageUrls, userId } = listing;

  const formatPrice = (amount) => {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
    }).format(amount);
  };

  return (
    <Link to={`/listings/${_id}`} className="group flex h-full flex-col">
      {/* Photo */}
      <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-lg bg-zinc-200">
        {imageUrls?.[0] && !failed ? (
          <img
            src={imageUrls[0]}
            alt=""
            onError={() => setFailed(true)}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-400">
            <FiImage className="h-10 w-10" aria-hidden="true" />
          </div>
        )}

        <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-200 group-hover:bg-black/5" />
      </div>

      {/* Details */}
      <div className="mt-2 flex flex-1 flex-col">
        <p className="text-[17px] font-extrabold leading-tight text-brand">
          {formatPrice(price)}
        </p>

        {/* Title */}
        <h3
          className="mt-0.5 line-clamp-2 min-h-[2.75em] text-[15px] font-bold leading-snug text-zinc-800"
          title={title}
        >
          {title}
        </h3>

        {/* Seller username */}
        <p className="mt-0.5 truncate text-[13px]  font-semibold text-zinc-500">
          {userId?.username || "\u00A0"}
        </p>
      </div>
    </Link>
  );
};

export default ListingCard;
