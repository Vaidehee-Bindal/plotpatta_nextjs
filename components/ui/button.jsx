/* eslint-disable react/prop-types */
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        blue: "bg-blue-500 hover:bg-blue-600",
        purple: "bg-purple-600 hover:bg-purple-700 text-white transition duration-200 ease-in-out shadow-lg",
        indigo: "bg-indigo-600 hover:bg-indigo-700 text-white transition duration-200 ease-in-out shadow-lg",
        yellow: "bg-customYellow hover:bg-yellow-600 text-white px-4 py-2 rounded shadow transition duration-200",
        teal: "bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded shadow transition duration-200",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
        xl: "h-14 px-12 text-lg sm:h-16 sm:px-14 sm:text-xl rounded-md font-bold", // Adjusted for responsiveness
        l: "h-12 px-8 text-base sm:h-14 sm:px-10 sm:text-lg rounded-md font-semibold", // Added responsive rules
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);


const Button = React.forwardRef(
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


