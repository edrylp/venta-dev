import { NavLink as RouterNavLink } from "react-router";

const BASE_CLASSES =
  "font-medium text-zinc-800 tracking-[-0.01em] hover:text-zinc-950 aria-[current=page]:text-brand";

const Navlink = ({ to, children, className = "", ...props }) => {
  return (
    <RouterNavLink
      to={to}
      {...props}
      className={`${BASE_CLASSES} ${className}`.trim()}
    >
      {children}
    </RouterNavLink>
  );
};

export default Navlink;
