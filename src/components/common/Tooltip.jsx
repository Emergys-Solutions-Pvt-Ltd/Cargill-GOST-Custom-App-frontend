import {
  Tooltip as TooltipRoot,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import Typography from "./Typography";

/**
 * Shows `content` in a tooltip while hovering or focusing `children`; `side` picks where it opens.
 * `children` must be a single element that can hold a ref (e.g. a button or link).
 */
const Tooltip = ({ content, side = "right", children, className }) => (
  <TooltipProvider>
    <TooltipRoot>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent
        side={side}
        sideOffset={4}
        showArrow={false}
        className={cn(
          "rounded-[12px] bg-card px-3 py-2 text-foreground shadow-[0_0_12px_0] shadow-foreground/15",
          className,
        )}
      >
        <Typography variant="tooltip">{content}</Typography>
      </TooltipContent>
    </TooltipRoot>
  </TooltipProvider>
);

export default Tooltip;
