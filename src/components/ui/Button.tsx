import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
};

/* A link that looks like a button. Use it for every call to action. */
export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: ButtonProps) {
  const base =
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium transition-all duration-300 active:scale-[0.97]";
  const styles =
    variant === "primary"
      ? "bg-amber text-ink hover:bg-amber-soft hover:shadow-[0_0_40px_-8px_var(--amber)]"
      : "border border-line-strong text-text hover:border-text/40 hover:bg-white/[0.04]";

  return (
    <a
      href={href}
      className={`${base} ${styles} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
