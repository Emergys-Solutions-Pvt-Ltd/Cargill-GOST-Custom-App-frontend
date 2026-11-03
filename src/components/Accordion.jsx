import React, { useId, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

/** Collapsible section of a ticket Detail Page ("> Authorizations Sales Outstanding", "> Attach File"). */
const Accordion = ({ title, count, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();

  return (
    <section className="gost-accordion">
      <button
        type="button"
        className="gost-accordion-header"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={bodyId}
      >
        {open ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        <span>{title}</span>
        {count !== undefined && <span className="tab-count">{count}</span>}
      </button>
      {open && <div id={bodyId} className="gost-accordion-body">{children}</div>}
    </section>
  );
};

export default Accordion;
