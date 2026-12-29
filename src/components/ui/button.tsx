import React from "react";

import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "outline" | "ghost";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "focus-visible:ring-ring inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
          variant === "secondary" && "text-secondary-foreground bg-secondary hover:bg-secondary/80",
          variant === "outline" &&
            "border-input hover:bg-accent hover:text-accent-foreground border bg-background",
          variant === "ghost" && "hover:bg-accent hover:text-accent-foreground",
          variant === "default" && "text-primary-foreground bg-primary hover:bg-primary/90",
          size === "icon" && "size-9",
          size === "sm" && "h-8 px-3 text-sm",
          size === "lg" && "h-11 px-8",
          size === "default" && "h-10 px-4 py-2",
          className,
        )}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
