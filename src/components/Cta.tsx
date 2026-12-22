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
}

export function PrimaryCta({
  children,
  onClick,
  type = "button",
  disabled,
  className = "",
  showArrow = true,
  icon: Icon,
}: PrimaryCtaProps) {
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={"sf-cta-primary inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold leading-tight text-white " + className}>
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
  tone?: "light" | "ondark";
}

export function SecondaryCta({ children, onClick, href, icon: Icon, className = "", tone = "light" }: SecondaryCtaProps) {
  const classNames =
    "sf-cta-secondary inline-flex items-center justify-center gap-2 rounded-xl text-center font-semibold leading-tight " +
    (tone === "ondark" ? "sf-cta-secondary-ondark " : "") +
    className;
  const content = (
    <>
      {Icon ? (
        <Icon className={"size-4 shrink-0 " + (tone === "ondark" ? "text-white" : "text-[#15803D]")} aria-hidden="true" />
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

export function CtaReassurance({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <p className={"text-xs leading-relaxed " + (tone === "dark" ? "text-white/80 " : "text-[#475569] ") + className}>
      {CTA_REASSURANCE}
    </p>
  );
}
