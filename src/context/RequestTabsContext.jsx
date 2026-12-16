import { createContext, useCallback, useState } from 'react';
import { NAV_ITEMS } from '@/constants/navigation';

export const RequestTabsContext = createContext();

const removeId = (idToRemove) => (ids) => ids.filter((id) => id !== idToRemove);

/**
 * Tabs shown above the page content: the last visited list module (first tab, defaults to the first
 * menu item) plus one tab per opened ticket, and the tickets whose Billing Details sub-tab is open.
 * Kept in context so the tabs survive page navigation; switching to another menu module clears the
 * previous module's ticket tabs.
 */
export const RequestTabsProvider = ({ children }) => {
  const [listModule, setListModule] = useState(NAV_ITEMS[0]);
  const [openTicketIds, setOpenTicketIds] = useState([]);
  // Id to send to the APIs for each opened ticket, keyed by the ticket id shown in the URL
  const [apiTicketIds, setApiTicketIds] = useState({});
  const [billingDetailsTicketIds, setBillingDetailsTicketIds] = useState([]);

  const changeListModule = useCallback(
    (module) => {
      if (module.id === listModule.id) return;
      setListModule(module);
      setOpenTicketIds([]);
      setBillingDetailsTicketIds([]);
    },
    [listModule.id],
  );

  const openTicketTab = useCallback((ticketId, apiTicketId) => {
    setApiTicketIds((ids) => ({ ...ids, [ticketId]: apiTicketId }));
    setOpenTicketIds((ids) => (ids.includes(ticketId) ? ids : [...ids, ticketId]));
  }, []);

  const closeTicketTab = useCallback((ticketId) => {
    setOpenTicketIds(removeId(ticketId));
    setBillingDetailsTicketIds(removeId(ticketId));
  }, []);

  const openBillingDetailsTab = useCallback((ticketId) => {
    setBillingDetailsTicketIds((ids) => (ids.includes(ticketId) ? ids : [...ids, ticketId]));
  }, []);

  const closeBillingDetailsTab = useCallback((ticketId) => {
    setBillingDetailsTicketIds(removeId(ticketId));
  }, []);

  return (
    <RequestTabsContext.Provider
      value={{
        listModule,
        changeListModule,
        openTicketIds,
        apiTicketIds,
        openTicketTab,
        closeTicketTab,
        billingDetailsTicketIds,
        openBillingDetailsTab,
        closeBillingDetailsTab,
      }}
    >
      {children}
    </RequestTabsContext.Provider>
  );
};
