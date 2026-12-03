import { useId, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { IoClose, IoSearch } from "react-icons/io5";
import Button from "./Button";

const SearchBar = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const inputRef = useRef(null);
  const inputId = useId();
  const urlQ = searchParams.get("q") ?? "";

  const [value, setValue] = useState(urlQ);
  const [prevUrlQ, setPrevUrlQ] = useState(urlQ);

  if (urlQ !== prevUrlQ) {
    setPrevUrlQ(urlQ);
    setValue(urlQ);
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    const q = value.trim();
    setValue(q); 
    const params = new URLSearchParams();

    const category = searchParams.get("category");
    const sort = searchParams.get("sort");
    if (category) params.set("category", category);
    if (sort) params.set("sort", sort);

    // Never send an empty q (the API returns 400 for q="")
    if (q) params.set("q", q);

    const qs = params.toString();
    navigate(qs ? `/listings?${qs}` : "/listings"); // push, so back works
  };

  const handleClear = () => {
    setValue("");
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex h-10 w-full items-center gap-2 rounded-[11px] border border-zinc-300 bg-zinc-100 p-[3px] pl-3 transition-colors duration-150 focus-within:border-brand focus-within:bg-white focus-within:ring-2 focus-within:ring-brand/15"
    >
      <label htmlFor={inputId} className="sr-only">
        Search listings
      </label>
      <IoSearch
        className="h-4 w-4 shrink-0 text-gray-500"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id={inputId}
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={100}
        placeholder="Search your next upgrade"
        className="w-full min-w-0 bg-transparent text-sm text-zinc-950 placeholder:text-gray-500 focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md text-gray-500 transition-colors duration-150 hover:bg-zinc-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <IoClose className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
      <Button
        type="submit"
        variant="primary"
        size="sm"
        aria-label="Search listings"
        className="shrink-0"
      >
        <span className="hidden sm:inline">Search</span>
        <IoSearch className="h-3.5 w-3.5 sm:hidden" aria-hidden="true" />
      </Button>
    </form>
  );
};

export default SearchBar;
