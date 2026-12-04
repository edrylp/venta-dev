import { useId } from "react";

const Input = ({ label, id, className = "", ...props }) => {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className="space-y-1">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand disabled:bg-gray-100 ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;
