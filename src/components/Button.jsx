import Link from "next/link";

const variants = {
  primary:
    "bg-navy-900 text-white hover:bg-navy-800 border border-navy-900",
  gold:
    "bg-gold-500 text-navy-950 hover:bg-gold-400 border border-gold-500",
  outline:
    "bg-transparent text-navy-900 border border-navy-900/30 hover:border-navy-900 hover:bg-navy-50",
  outlineLight:
    "bg-transparent text-white border border-white/50 hover:bg-white/10 hover:border-white",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...rest}>
      {children}
    </button>
  );
}
