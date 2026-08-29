import { Mark } from "./mark";
import { cn } from "../lib/utils";

/**
 * The mark plus the product's name. Mango is the constant and carries the
 * weight; the product is what changes between installations of this library,
 * which is why it is a prop rather than a string in here.
 */
export function Wordmark({
  product,
  className,
  markClassName,
}: {
  product: string;
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2", className)}>
      <Mark className={cn("size-6", markClassName)} />
      <span className="tracking-[-0.015em]">
        <span className="font-semibold">Mango</span>
        <span className="font-medium text-muted-foreground">{product}</span>
      </span>
    </span>
  );
}
