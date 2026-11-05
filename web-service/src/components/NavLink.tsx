import Link from "next/link";
import type { ReactNode } from "react";

type NavLinkProps = {
  href: string;
  isActive: boolean;
  variant: "desktop" | "mobile";
  onClick?: () => void;
  children: ReactNode;
};

const variantClasses = {
  desktop: {
    link: "block rounded-lg px-4 py-1.5",
    underline: "inset-x-4 bottom-0.5",
  },
  mobile: {
    link: "inline-block",
    underline: "inset-x-0 -bottom-0.5",
  },
};

export default function NavLink({
  href,
  isActive,
  variant,
  onClick,
  children,
}: NavLinkProps) {
  const classes = variantClasses[variant];

  return (
    <Link
      href={href}
      aria-current={isActive ? "location" : undefined}
      onClick={onClick}
      className={`relative text-base font-medium transition-colors hover:text-secondary ${
        isActive ? "text-secondary" : "text-text"
      } ${classes.link}`}
    >
      {children}
      <span
        aria-hidden="true"
        className={`absolute h-0.5 origin-left rounded-full bg-secondary transition-transform duration-300 ${
          classes.underline
        } ${isActive ? "scale-x-100" : "scale-x-0"}`}
      />
    </Link>
  );
}
