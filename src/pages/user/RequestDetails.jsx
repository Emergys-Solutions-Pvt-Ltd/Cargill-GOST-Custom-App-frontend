import { useContext, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify/unstyled';
import TicketInfoCard from '@/components/common/TicketInfoCard';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import AccordionSection from '@/components/common/AccordionSection';
import BillingHistoryModal from '@/components/BillingHistoryModal';
import { LanguageContext } from '@/context/LanguageContext';
import { BILLING_DETAILS_SEGMENT } from '@/constants/navigation';
import ticketDetailsIcon from '@/assets/icons/ticket-details.svg';
import Typography from '@/components/common/Typography';
import Modal from '@/components/common/Modal';
import HistoryTimeline from '@/components/common/HistoryTimeline';

/**
 * Ticket page shared by all modules. Each module's wrapper passes `fetchTicketDetails(ticketId)` (returns a promise, may call several APIs)
 * and `mapTicketDetails(result)` → { status, fields, history, sections? }; the page shows the Ticket Details from that API
 * followed by any extra AccordionSection configs in `sections`.
 * "View History" opens the STL billing history pop-up when `hasBillingHistory` is set, otherwise the plain history pop-up.
 */
const RequestDetails = ({ fetchTicketDetails, mapTicketDetails, hasBillingHistory = false }) => {
  const { ticketId } = useParams();
  const { state } = useLocation();
  // Modules whose URL shows the ticket number pass the id for the APIs in the router state
  const apiTicketId = state?.ticketId ?? ticketId;
  const { t } = useContext(LanguageContext);
  const { openTicketTab, openBillingDetailsTab } =
    useContext(RequestTabsContext);
  const navigate = useNavigate();

  useEffect(() => {
    openTicketTab(ticketId, apiTicketId);
  }, [ticketId, apiTicketId, openTicketTab]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [fetchedTicket, setFetchedTicket] = useState(null);
  const [isLoadingTicket, setIsLoadingTicket] = useState(true);

  useEffect(() => {
    let isCancelled = false;
    const loadTicket = async () => {
      setIsLoadingTicket(true);
      setFetchedTicket(null);
      try {
        const result = await fetchTicketDetails(apiTicketId);
        if (!isCancelled) setFetchedTicket(result);
      } catch (error) {
        console.error('Loading ticket details failed', error);
        if (!isCancelled) toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoadingTicket(false);
      }
    };
    loadTicket();
    return () => {
      isCancelled = true;
    };
  }, [apiTicketId, fetchTicketDetails, t]);

  const apiTicket = fetchedTicket && mapTicketDetails(fetchedTicket);

  const openBillingDetails = () => {
    setIsHistoryOpen(false);
    openBillingDetailsTab(ticketId);
    // ".." is the module root, so this works from the ticket page and from the Billing Details sub-tab
    navigate(`../request-details/${ticketId}/${BILLING_DETAILS_SEGMENT}`);
  };

  const historyField = {
    label: t('showHistory'),
    value: t('viewHistory'),
    isLink: true,
    onClick: () => setIsHistoryOpen(true)
  };

  const ticketDetailsSection = {
    id: 'ticket-details',
    type: 'grid',
    title: t('ticketDetails'),
    icon: <img src={ticketDetailsIcon} alt="" aria-hidden="true" />,
    fields: [...(apiTicket?.fields ?? []), historyField]
  };

  const sections = [ticketDetailsSection, ...(apiTicket?.sections ?? [])];
  const status = apiTicket?.status ?? '-';
  const historyEntries = apiTicket?.history ?? [];

  return (
    <main className="flex  h-full flex-1 flex-col gap-5 overflow-y-auto bg-background ">
      <TicketInfoCard
        ticketId={ticketId}
        description={t('requestDescription')}
        ticketType={t('service')}
        status={status}
        statusVariant="success"
      />

      <section
        aria-labelledby="request-details-heading"
        className="min-h-0 flex flex-col overflow-y-auto rounded-xl border border-border bg-card p-4 gap-3">
        {isLoadingTicket ? (
          <Typography variant="bodySmall" className="py-6 text-center text-muted-foreground">
            {t('loadingTicket')}
          </Typography>
        ) : (
          sections.map(section => <AccordionSection key={section.id} {...section} />)
        )}
      </section>

      {hasBillingHistory ? (
        <BillingHistoryModal
          open={isHistoryOpen}
          onOpenChange={setIsHistoryOpen}
          ticketId={ticketId}
          entries={historyEntries}
          onOpenBillingDetails={openBillingDetails}
        />
      ) : (
        <Modal
          open={isHistoryOpen}
          onOpenChange={setIsHistoryOpen}
          title={t('historyTitle', { ticketId })}
          size="xl"
          hasCloseFooter>
          <HistoryTimeline entries={historyEntries} />
        </Modal>
      )}
    </main>
  );
};

export default RequestDetails;
