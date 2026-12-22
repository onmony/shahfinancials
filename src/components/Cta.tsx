import type { ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";

export const CTA_REASSURANCE = "Free · 15 mins · No sales pitch · Directly with the founders";

interface PrimaryCtaProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  showArrow?: boolean;
  icon?: LucideIcon;
  forceGold?: boolean;
}

export function PrimaryCta({
  children,
  onClick,
  type = "button",
  disabled,
  className = "",
  showArrow = true,
  icon: Icon,
  forceGold = false,
}: PrimaryCtaProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={
        "sf-cta-primary inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold leading-tight " +
        (forceGold ? "sf-cta-primary-gold " : "") +
        className
      }
    >
      {Icon ? <Icon className="size-4 shrink-0" aria-hidden="true" /> : null}
      <span>{children}</span>
      {showArrow ? <ArrowRight className="size-4 shrink-0" aria-hidden="true" /> : null}
    </button>
  );
}

interface SecondaryCtaProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  icon?: LucideIcon;
  className?: string;
  tone?: "auto" | "ondark";
}

export function SecondaryCta({
  children,
  onClick,
  href,
  icon: Icon,
  className = "",
  tone = "auto",
}: SecondaryCtaProps) {
  const classNames =
    "sf-cta-secondary inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold leading-tight " +
    (tone === "ondark" ? "sf-cta-secondary-ondark " : "") +
    className;

  const content = (
    <>
      {Icon ? (
        <Icon
          className="size-4 shrink-0"
          style={{ color: tone === "ondark" ? "#34D399" : "var(--sf-emerald)" }}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classNames}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classNames}>
      {content}
    </button>
  );
}

export function CtaReassurance({
  tone = "auto",
  className = "",
}: {
  tone?: "auto" | "ondark";
  className?: string;
}) {
  return (
    <p
      className={"text-xs leading-relaxed " + className}
      style={{ color: tone === "ondark" ? "rgba(255,255,255,0.82)" : "var(--sf-ink-muted)" }}
    >
      {CTA_REASSURANCE}
    </p>
  );
}
