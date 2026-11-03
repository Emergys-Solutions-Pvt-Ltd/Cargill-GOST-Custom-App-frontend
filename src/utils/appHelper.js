import { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { MODULES, TEAMS } from '../config/modules';

/**
 * The ticket modules of the "Menu Apps" sidebar, in menu order, with their screens
 * (src/config/modules.js). `id` is the route slug (/modules/:id) and the permission code
 * assigned to users (app.applications.code).
 */
export { MODULES, TEAMS };

export const findModule = (id) => MODULES.find((m) => m.id.toLowerCase() === String(id ?? '').toLowerCase());

/** Picks the en / es label of a config item for the current UI language. */
export const useLabel = () => {
  const { language } = useContext(LanguageContext);
  return (item) => (language === 'es' ? item.es ?? item.en : item.en);
};

/**
 * Value of a config field / list column for a ticket: { t: 'producerName' } reads the ticket,
 * { d: 'buObservation' } reads ticket.details. Assigned user objects become their name.
 */
export const fieldValue = (ticket, field) => {
  const value = field.t ? ticket[field.t] : field.d ? ticket.details?.[field.d] : undefined;
  if (value && typeof value === 'object' && 'name' in value) return value.name;
  return value ?? null;
};
