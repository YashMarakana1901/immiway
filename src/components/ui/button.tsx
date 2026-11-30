import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        default:
          "bg-gold text-navy shadow-sm hover:bg-gold-hover active:scale-[0.99]",
        navy: "bg-navy text-white shadow-sm hover:bg-navy-light",
        glass:
          "border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20",
        outline:
          "border border-slate-300 bg-white text-navy hover:border-teal hover:text-teal",
        ghost: "text-ink hover:bg-slate-100 hover:text-teal",
      },
      size: {
        default: "px-5 py-2.5",
        sm: "px-3.5 py-2 text-xs",
        lg: "px-6 py-3.5 text-sm",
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
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

