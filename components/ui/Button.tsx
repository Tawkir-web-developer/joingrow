import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

/**
 * Utility for merging Tailwind classes.
 *
 * If your project already has:
 *   /lib/utils.ts
 * exporting `cn` from shadcn/ui,
 * replace this import with:
 *
 * import { cn } from "@/lib/utils";
 */
function cn(...classes: (string | undefined | false | null)[]) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Button style variants using CVA.
 *
 * This keeps styling scalable and type-safe.
 */
const buttonVariants = cva(
  [
    // Layout
    "inline-flex items-center justify-center gap-2 whitespace-nowrap",

    // Typography
    "font-medium",

    // Shape
    "rounded-xl",

    // Animation
    "transition-all duration-200 ease-out",

    // Focus accessibility
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-blue-500",
    "focus-visible:ring-offset-2",

    // Disabled
    "disabled:pointer-events-none",
    "disabled:opacity-50",

    // Prevent text selection
    "select-none",

    // SVG sizing
    "[&_svg]:pointer-events-none",
    "[&_svg]:size-4",
    "[&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        /**
         * Primary
         * Linear-inspired blue
         */
        primary: [
          "bg-blue-600",
          "text-white",
          "shadow-sm",
          "hover:bg-blue-700",
          "active:scale-[0.98]",
        ],

        /**
         * Secondary
         * Soft neutral surface
         */
        secondary: [
          "border",
          "border-slate-200",
          "bg-white",
          "text-slate-900",
          "hover:bg-slate-50",
          "shadow-sm",
        ],

        /**
         * Ghost
         * Minimal navigation/action style
         */
        ghost: [
          "bg-transparent",
          "text-slate-700",
          "hover:bg-slate-100",
        ],
      },

      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-6 text-base",
      },
    },

    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

/**
 * Component props
 */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * Shows a loading spinner.
   * Button becomes disabled automatically.
   */
  loading?: boolean;
}

/**
 * Simple SVG loading spinner.
 */
function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-90"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}

/**
 * Reusable Button
 *
 * - Accessible
 * - Supports loading state
 * - Supports disabled state
 * - Uses forwardRef
 * - CVA powered
 * - Fully typed
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        aria-disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading && <Spinner />}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { buttonVariants };