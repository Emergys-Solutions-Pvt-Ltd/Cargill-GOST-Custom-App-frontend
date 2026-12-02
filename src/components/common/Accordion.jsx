import {
  Accordion as ShadcnAccordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import Typography from './Typography';

const ITEM_VALUE = 'accordion-item';

/**
 * Collapsible card: header shows `icon` and `label`; `children` is shown when open (animated).
 * `action` (optional) sits on the right of the header, before the arrow; clicking it does not toggle the card.
 */
const Accordion = ({ label, icon, action, children, className }) => (
  <ShadcnAccordion type="single" collapsible className={cn('w-full', className)}>
    <AccordionItem value={ITEM_VALUE} className="relative rounded-[12px] border border-border bg-card last:border-b">
      <AccordionTrigger className="h-15 gap-6 p-4 [&>svg]:size-5 [&>svg]:text-heading">
        <span className="flex items-center gap-3">
          <span className="flex size-[30px] shrink-0 items-center justify-center rounded-[4px] border-[0.8px] border-border bg-accordion-icon px-2.5 text-brand-dark [&>svg]:size-4.5 [&>svg]:shrink-0 [&>img]:size-4.5 [&>img]:max-w-none [&>img]:shrink-0">
            {icon}
          </span>
          <Typography variant="sectionHeading" as="span">
            {label}
          </Typography>
        </span>
      </AccordionTrigger>
      {action && <div className="absolute top-0 right-15 flex h-15 items-center">{action}</div>}
      <AccordionContent className="px-4 pb-4">{children}</AccordionContent>
    </AccordionItem>
  </ShadcnAccordion>
);

export default Accordion;
