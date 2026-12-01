import { createContext, useCallback, useState } from 'react';
import { NAV_ITEMS } from '@/constants/navigation';

export const RequestTabsContext = createContext();

/**
 * Tabs shown above the page content: the last visited list module (first tab, defaults to the first
 * menu item) plus one tab per opened ticket. Kept in context so the tabs survive page navigation;
 * switching to another menu module clears the previous module's ticket tabs.
 */
export const RequestTabsProvider = ({ children }) => {
  const [listModule, setListModule] = useState(NAV_ITEMS[0]);
  const [openTicketIds, setOpenTicketIds] = useState([]);

  const changeListModule = useCallback(
    (module) => {
      if (module.id === listModule.id) return;
      setListModule(module);
      setOpenTicketIds([]);
    },
    [listModule.id],
  );

  const openTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => (ids.includes(ticketId) ? ids : [...ids, ticketId]));
  }, []);

  const closeTicketTab = useCallback((ticketId) => {
    setOpenTicketIds((ids) => ids.filter((id) => id !== ticketId));
  }, []);

  return (
    <RequestTabsContext.Provider
      value={{ listModule, changeListModule, openTicketIds, openTicketTab, closeTicketTab }}
    >
      {children}
    </RequestTabsContext.Provider>
  );
};
