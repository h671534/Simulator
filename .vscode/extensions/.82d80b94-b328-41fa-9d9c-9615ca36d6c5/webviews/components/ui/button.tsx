import cn from "@/lib/utils/clsx";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:opacity-80",
  {
    variants: {
      variant: {
        default:
          "bg-[hsl(0,0%,10%)] text-[hsl(0,0%,90%)] hover:bg-[hsl(0,0%,12%)]",
        destructive:
          "bg-feedback-error text-white shadow-sm hover:bg-feedback-error/90",
        outline:
          "border border-border-primary bg-transparent shadow-sm hover:bg-interactive-secondary-hover",
        secondary:
          "bg-interactive-secondary text-text-primary shadow-sm hover:bg-interactive-secondary-hover active:bg-interactive-secondary-active",
        ghost: "hover:bg-interactive-secondary-hover",
        link: "text-interactive-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
