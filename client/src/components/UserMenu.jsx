import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";
import { PiUserDuotone } from "react-icons/pi";
import Button from "./Button";

const UserMenu = ({ isAdmin, username, onLogout }) => {
  const location = useLocation();
  const ref = useRef(null);

  const [openKey, setOpenKey] = useState(null);
  const open = openKey === location.key;

  const close = () => setOpenKey(null);

  useEffect(() => {
    if (!open) return;

    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) setOpenKey(null);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpenKey(null);
    };

    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpenKey(open ? null : location.key)}
        className="border border-zinc-400 hover:bg-zinc-100"
      >
        <PiUserDuotone className="h-6 w-6" aria-hidden="true" />
      </Button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 rounded-lg border border-zinc-200 bg-white p-1 shadow-lg"
        >
          <p className="px-3 py-2 text-sm text-zinc-500">@{username}</p>

          {!isAdmin && (
            <>
              <Button
                to="/my-listings"
                variant="ghost"
                role="menuitem"
                onClick={close}
                className="w-full justify-start! text-sm hover:bg-zinc-100 lg:hidden"
              >
                My Listings
              </Button>

              <Button
                to="/inbox"
                variant="ghost"
                role="menuitem"
                onClick={close}
                className="w-full justify-start! text-sm hover:bg-zinc-100 lg:hidden"
              >
                Inbox
              </Button>
            </>
          )}

          <Button
            to="/account/password"
            variant="ghost"
            role="menuitem"
            onClick={close}
            className="w-full justify-start! text-sm hover:bg-zinc-100"
          >
            Change password
          </Button>

          <Button
            variant="ghost"
            role="menuitem"
            onClick={() => {
              close();
              onLogout();
            }}
            className="w-full justify-start! text-sm hover:bg-zinc-100"
          >
            Logout
          </Button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;
