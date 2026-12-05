import { Link } from "react-router";

const BASE_CLASSES =
  "inline-flex items-center justify-center font-medium tracking-[-0.01em] whitespace-nowrap cursor-pointer select-none transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50";

const VARIANT_CLASSES = {
  primary: "border border-zinc-950 rounded-lg bg-zinc-950 text-white hover:bg-neutral-700",
  secondary: "border border-zinc-300 rounded-lg bg-white text-black hover:bg-gray-200",
  accent:
    "border border-brand rounded-lg bg-brand text-white hover:bg-brand-dark hover:border-brand-dark",
  ghost: "text-zinc-800 hover:text-zinc-950",
};

const SIZE_CLASSES = {
  sm: "h-8 px-3 gap-1.5",
  md: "h-10 px-3 sm:px-3.5 gap-1.5",
  icon: "h-10 w-10 rounded-full",
};

const Button = ({
  variant = "primary",
  size = "md",
  to,
  type = "button",
  className = "",
  disabled = false,
  children,
  ...props
}) => {
  const variantClasses = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const sizeClasses = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;

  const classes = [BASE_CLASSES, variantClasses, sizeClasses, className]
    .filter(Boolean)
    .join(" ");

  if (to) {
    return (
      <Link
        to={to}
        {...props}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : props.tabIndex}
        className={`${classes}${disabled ? " pointer-events-none opacity-50" : ""}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
