import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        
        success: "bg-green-600 text-white hover:bg-green-700",

        destructive: "bg-red-600 text-white hover:bg-red-700",

        outline: "border border-gray-300 bg-transparent hover:bg-gray-100",

        ghost: "hover:bg-gray-100",

        gradient: "bg-gradient-to-r from-blue-500 to-purple-500 text-white",

        glass: "border border-white/20 bg-white/10 backdrop-blur-md text-white",

        },       

        size: {
          sm: "h-8 px-3",
          md: "h-10 px-4",
          lg: "h-12 px-6",
        },
    },

    defaultVariants: {
      variant: "success",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}