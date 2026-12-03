import { useContext, useEffect } from 'react';
import { useLocation, useMatch, useNavigate } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import { NAV_ITEMS } from '@/constants/navigation';
import RequestTabsNav from '@/components/common/RequestTabsNav';

const LIST_TAB_ID = 'list';
// Pages that are not request lists, so the tab bar is hidden on them
const PATHS_WITHOUT_TABS = ['/admin', '/unauthorized'];

/** Layout tab bar: the current list module plus the open tickets. The active tab follows the route; hidden on the Admin and Unauthorized pages. */
const RequestTabsBar = () => {
  const { t } = useContext(LanguageContext);
  const { listModule, changeListModule, openTicketIds, closeTicketTab } = useContext(RequestTabsContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const activeTicketId = useMatch('/:module/request-details/:ticketId')?.params.ticketId;
  const currentModule = NAV_ITEMS.find((item) => pathname.startsWith(item.path));
  const ticketPath = (ticketId) => `${listModule.path}/request-details/${ticketId}`;

  useEffect(() => {
    if (currentModule) changeListModule(currentModule);
  }, [currentModule, changeListModule]);

  const tabs = [
    { id: LIST_TAB_ID, label: t(listModule.labelKey) },
    ...openTicketIds.map((ticketId) => ({ id: ticketId, label: ticketId, closable: true })),
  ];

  const handleTabChange = (tabId) => navigate(tabId === LIST_TAB_ID ? listModule.path : ticketPath(tabId));

  const handleTabClose = (ticketId) => {
    closeTicketTab(ticketId);
    if (ticketId === activeTicketId) navigate(listModule.path);
  };

  if (PATHS_WITHOUT_TABS.some((path) => pathname.startsWith(path))) return null;

  return (
    <RequestTabsNav
      tabs={tabs}
      activeTabId={activeTicketId ?? LIST_TAB_ID}
      onTabChange={handleTabChange}
      onTabClose={handleTabClose}
      className="sticky top-(--header-height) z-10"
    />
  );
};

export default RequestTabsBar;
