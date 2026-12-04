const STYLES = {
  pending: "bg-amber-100 text-amber-800",
  available: "bg-emerald-100 text-emerald-800",
  rejected: "bg-red-100 text-red-800",
  sold: "bg-gray-200 text-gray-700",
};

const StatusBadge = ({ status }) => {
  return (
    <span
      className={`inline-block rounded-lg px-2.5 py-0.5 font-medium capitalize ${STYLES[status] ?? STYLES.sold}`}
    >
      {status}
    </span>
  );
};

export default StatusBadge;
