import * as React from "react"
import { cn } from "@/lib/utils"

export const Divider = React.forwardRef<HTMLHRElement, React.HTMLAttributes<HTMLHRElement>>(
  ({ className, ...props }, ref) => {
    return (
      <hr
        ref={ref}
        className={cn("my-8 w-full border-t border-surface", className)}
        {...props}
      />
    )
  }
)
Divider.displayName = "Divider"
