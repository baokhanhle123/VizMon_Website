"use client";

import React from "react";
import { cn } from "@/utils";
import type { ButtonSize, ButtonVariant } from "@/types";

/**
 * Props for the Button component
 */
interface ButtonProps {
  /** Content to display inside the button */
  children: React.ReactNode;
  /** Visual style variant of the button */
  variant?: ButtonVariant;
  /** Size of the button */
  size?: ButtonSize;
  /** If provided, renders as a link instead of a button */
  href?: string;
  /** Click handler for button (only used when href is not provided) */
  onClick?: () => void;
  /** Additional CSS classes to apply */
  className?: string;
  /** Whether the button should take full width of its container */
  fullWidth?: boolean;
}

/**
 * Versatile button component that can render as either a button or link
 *
 * @description
 * Renders as an anchor tag when `href` is provided, otherwise renders as a button element.
 * Supports multiple variants (primary, secondary, outline) and sizes (sm, md, lg).
 * Automatically adds target="_blank" and security attributes for external links.
 *
 * @example
 * ```tsx
 * // Button element
 * <Button variant="primary" size="lg" onClick={handleClick}>
 *   Click Me
 * </Button>
 *
 * // Link element
 * <Button variant="outline" href="#section">
 *   Learn More
 * </Button>
 *
 * // External link
 * <Button href="https://example.com">
 *   Visit Site
 * </Button>
 * ```
 */
export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className,
  fullWidth = false,
}: ButtonProps) {
  const buttonClasses = cn(
    // Base styles
    "inline-flex items-center justify-center rounded-button font-medium",
    "transition-all duration-300",
    "focus:outline-hidden focus:ring-2 focus:ring-offset-2",
    "disabled:opacity-50 disabled:cursor-not-allowed",

    // Variant styles. Tuned for the dark palette: `primary` uses dark ink on
    // a bright fill (white-on-blue fails contrast at this blue), and the other
    // two sit on the page background rather than on white.
    {
      // Primary variant
      "bg-primary text-background hover:bg-primary-light focus:ring-primary/50 shadow-xs hover:shadow-md":
        variant === "primary",

      // Secondary variant
      "bg-surface text-foreground border border-border hover:bg-surface-alt hover:border-border-strong focus:ring-primary/50":
        variant === "secondary",

      // Outline variant
      "bg-transparent text-primary border-2 border-primary hover:bg-primary/10 focus:ring-primary/50":
        variant === "outline",
    },

    // Size styles
    {
      "px-4 py-2 text-sm": size === "sm",
      "px-6 py-3 text-base": size === "md",
      "px-8 py-4 text-lg": size === "lg",
    },

    // Full width
    fullWidth && "w-full",

    // Custom className
    className
  );

  if (href) {
    return (
      <a
        href={href}
        className={buttonClasses}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={buttonClasses}>
      {children}
    </button>
  );
}
