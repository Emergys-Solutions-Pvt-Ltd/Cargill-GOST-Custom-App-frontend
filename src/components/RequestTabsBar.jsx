import { useContext, useEffect } from 'react';
import { useLocation, useMatch, useNavigate } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import { BILLING_DETAILS_SEGMENT, NAV_ITEMS } from '@/constants/navigation';
import { SubdirectoryArrowRightIcon } from '@/components/icons';
import RequestTabsNav from '@/components/common/RequestTabsNav';

const LIST_TAB_ID = 'list';
const TICKET_SUB_TAB_ID = 'ticket';
// Pages that are not request lists, so the tab bar is hidden on them
const PATHS_WITHOUT_TABS = ['/admin', '/unauthorized'];

/**
 * Layout tab bar: the current list module plus the open tickets. The active tab follows the route.
 * When the active ticket has its Billing Details open, a sub-tab row (ticket | Billing Details) shows below.
 */
const RequestTabsBar = () => {
  const { t } = useContext(LanguageContext);
  const {
    listModule,
    changeListModule,
    openTicketIds,
    apiTicketIds,
    closeTicketTab,
    billingDetailsTicketIds,
    closeBillingDetailsTab,
  } = useContext(RequestTabsContext);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const ticketMatch = useMatch('/:module/request-details/:ticketId/*');
  const activeTicketId = ticketMatch?.params.ticketId;
  const isBillingDetailsActive = ticketMatch?.params['*'] === BILLING_DETAILS_SEGMENT;
  const hasBillingDetailsTab = billingDetailsTicketIds.includes(activeTicketId);
  const currentModule = NAV_ITEMS.find((item) => pathname.startsWith(item.path));
  const ticketPath = (ticketId) => `${listModule.path}/request-details/${ticketId}`;

  useEffect(() => {
    if (currentModule) changeListModule(currentModule);
  }, [currentModule, changeListModule]);

  const tabs = [
    { id: LIST_TAB_ID, label: t(listModule.labelKey) },
    ...openTicketIds.map((ticketId) => ({ id: ticketId, label: ticketId, closable: true })),
  ];

  const subTabs = [
    {
      id: TICKET_SUB_TAB_ID,
      label: t('ticketDetails'),
      icon: <SubdirectoryArrowRightIcon className="size-5 text-muted-foreground" />,
    },
    { id: BILLING_DETAILS_SEGMENT, label: t('billingDetails'), closable: true },
  ];

  const handleTabChange = (tabId) => {
    if (tabId === LIST_TAB_ID) navigate(listModule.path);
    else navigate(ticketPath(tabId), { state: { ticketId: apiTicketIds[tabId] } });
  };

  const handleTabClose = (ticketId) => {
    closeTicketTab(ticketId);
    if (ticketId === activeTicketId) navigate(listModule.path);
  };

  const handleSubTabChange = (subTabId) =>
    navigate(subTabId === TICKET_SUB_TAB_ID ? ticketPath(activeTicketId) : `${ticketPath(activeTicketId)}/${subTabId}`);

  const handleSubTabClose = () => {
    closeBillingDetailsTab(activeTicketId);
    if (isBillingDetailsActive) navigate(ticketPath(activeTicketId));
  };

  if (PATHS_WITHOUT_TABS.some((path) => pathname.startsWith(path))) return null;

  return (
    <>
      <RequestTabsNav
        tabs={tabs}
        activeTabId={activeTicketId ?? LIST_TAB_ID}
        onTabChange={handleTabChange}
        onTabClose={handleTabClose}
      />
      {hasBillingDetailsTab && (
        <RequestTabsNav
          variant="secondary"
          tabs={subTabs}
          activeTabId={isBillingDetailsActive ? BILLING_DETAILS_SEGMENT : TICKET_SUB_TAB_ID}
          onTabChange={handleSubTabChange}
          onTabClose={handleSubTabClose}
        />
      )}
    </>
  );
};

export default RequestTabsBar;
