import ListingCard from "./ListingCard";

const ListingGrid = ({
  listings = [],
  className = "grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4",
}) => {
  return (
    <div className={className}>
      {listings.map((listing) => (
        <ListingCard key={listing._id} listing={listing} />
      ))}
    </div>
  );
};

export default ListingGrid;
