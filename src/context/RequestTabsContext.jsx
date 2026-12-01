import { createContext, useCallback, useState } from 'react';
import { NAV_ITEMS } from '@/constants/navigation';

export const RequestTabsContext = createContext();

/**
 * Tabs shown above the page content: the last visited list module (first tab, defaults to the first
 * menu item) plus one tab per opened ticket. Kept in context so the tabs survive page navigation.
 */
export const RequestTabsProvider = ({ children }) => {
  const [listModule, setListModule] = useState(NAV_ITEMS[0]);
  const [openTicketIds, setOpenTicketIds] = useState([]);

  const openTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => (ids.includes(ticketId) ? ids : [...ids, ticketId]));
  }, []);

  const closeTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => ids.filter((id) => id !== ticketId));
  }, []);

  return (
    <RequestTabsContext.Provider
      value={{ listModule, setListModule, openTicketIds, openTicketTab, closeTicketTab }}
    >
      {children}
    </RequestTabsContext.Provider>
  );
};
