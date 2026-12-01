import { cn } from '@/lib/utils';

/**
 * Plain white card: 12px radius, border, 24px top/bottom and 20px side padding, 24px gap between children.
 * Put any content inside as `children`; `className` adds layout classes (e.g. a height like h-131, overflow-y-auto).
 */
const Card = ({ children, className }) => (
  <div className={cn('flex flex-col gap-6 rounded-panel border border-border bg-card px-5 py-6', className)}>
    {children}
  </div>
);

export default Card;
