import { useContext, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import TicketInfoCard from '@/components/common/TicketInfoCard';
import { RequestTabsContext } from '@/context/RequestTabsContext';
import AccordionSection from '@/components/common/AccordionSection';
import BillingHistoryModal from '@/components/BillingHistoryModal';
import { LanguageContext } from '@/context/LanguageContext';
import { BILLING_DETAILS_SEGMENT } from '@/constants/navigation';
import ticketDetailsIcon from '@/assets/icons/ticket-details.svg';
import authorizationsIcon from '@/assets/icons/authorizations-sales-outstanding.svg';
import sampleInvoiceImage from '@/assets/sample-invoice.png';
import { AttachFileIcon } from '@/components/icons';
import Typography from '@/components/common/Typography';
import Modal from '@/components/common/Modal';
import Button from '@/components/common/Button';
import HistoryTimeline from '@/components/common/HistoryTimeline';

const salesRows = [
  {
    id: '901428833A',
    salesNumber: '901428833A',
    salesType: 'GRAL VILLEGAS - PRODUCTOR - ARS',
    slipNumber: '6545424',
    product: 'MAIZ DURO',
    peakYear: '2024/2025',
    salesPrice: '219,251',
    tonsPendingToSettle: '90,000',
    availableTons: '21,725,259',
    tonsToBeSettled: '-',
    settlementAction: 'PERMUTAR Y LIQUIDAR',
    paymentAction: 'PAGAR',
    priorityPayment: 'ADELANTO DE PAGO'
  },
  {
    id: '901429959A',
    salesNumber: '901429959A',
    salesType: 'GRAL VILLEGAS - PRODUCTOR - ARS',
    slipNumber: '6545426',
    product: 'MAIZ DURO',
    peakYear: '2024/2025',
    salesPrice: '225,398',
    tonsPendingToSettle: '5,091',
    availableTons: '1,267,670',
    tonsToBeSettled: '-',
    settlementAction: 'PERMUTAR Y LIQUIDAR',
    paymentAction: 'PAGAR',
    priorityPayment: 'ADELANTO DE PAGO'
  }
];

// Sample attachments until the API provides them (only the PNG has a file, so only it shows a preview)
const attachments = [
  { id: 1, name: 'GP Tool Invoice.pdf', size: '312 KB', date: '2026-07-08' },
  {
    id: 2,
    name: 'Comprobanate_transfer.png',
    size: '312 KB',
    date: '2026-07-08',
    url: sampleInvoiceImage
  },
  { id: 3, name: 'Detaille_saldo.xlsx', size: '312 KB', date: '2026-07-08' },
  { id: 4, name: 'Factura_A-003-9937.pdf', size: '312 KB', date: '2026-07-08' },
  { id: 5, name: 'Factura_A-003-9938.pdf', size: '312 KB', date: '2026-07-08' },
  { id: 6, name: 'Factura_A-003-9939.pdf', size: '312 KB', date: '2026-07-08' },
  { id: 7, name: 'Detaille_saldo_2.xlsx', size: '312 KB', date: '2026-07-08' }
];

// Sample ticket history until the API provides it (newest first; descriptions come from the backend as-is)
const ticketHistory = [
  {
    id: 1,
    description: 'Changed Status from Assigned to Payment to Cancelled.',
    user: 'Minakshi Talkokul',
    changedAt: '2025-11-05T12:24:00'
  },
  {
    id: 2,
    description: 'Changed Parent Status from All Status to Payment Status.',
    user: 'Minakshi Talkokul',
    changedAt: '2025-11-05T12:24:00'
  },
  {
    id: 3,
    description:
      'Changed Approval Type from Admin CS Supervisor Approval to Admin Regional Approval.',
    user: 'Nikita Soni',
    changedAt: '2025-10-05T16:04:00'
  },
  {
    id: 4,
    description: 'Changed Parent Status from Payment Status to All Status.',
    user: 'Nikita Soni',
    changedAt: '2025-10-03T18:06:00'
  },
  {
    id: 5,
    description: 'Changed Parent Status from All Status to Payment Status.',
    user: 'Minakshi Talkokul',
    changedAt: '2025-11-05T12:24:00'
  },
  {
    id: 6,
    description:
      'Changed Approval Type from Admin CS Supervisor Approval to Admin Regional Approval.',
    user: 'Nikita Soni',
    changedAt: '2025-10-05T16:04:00'
  }
];

// Mock STL billing history until the API is available
const billingHistoryEntries = [
  {
    id: 1,
    action: 'Changed Status from Assigned to Payment to Cancelled.',
    user: 'Minakshi Talkokul',
    date: '11/5/2025',
    time: '12:24 PM'
  },
  {
    id: 2,
    action: 'Changed Parent Status from All Status to Payment Status.',
    user: 'Minakshi Talkokul',
    date: '11/5/2025',
    time: '12:24 PM'
  },
  {
    id: 3,
    action:
      'Changed Approval Type from Admin CS Supervisor Approval to Admin Regional Approval.',
    user: 'Nikita Soni',
    date: '10/5/2025',
    time: '4:04 PM'
  },
  {
    id: 4,
    action: 'Changed Parent Status from Payment Status to All Status.',
    user: 'Nikita Soni',
    date: '10/3/2025',
    time: '6:06 PM'
  }
];

/**
 * Ticket page shared by all modules. A module wrapper can pass `fetchTicketDetails(ticketId)` (returns a promise)
 * and `mapTicketDetails(result)` → { status, fields, history, sections }. Without them the page shows sample data.
 */
const RequestDetails = ({ fetchTicketDetails, mapTicketDetails }) => {
  const { ticketId = 'DAT-0001798862' } = useParams();
  const { t } = useContext(LanguageContext);
  const { openTicketTab, openBillingDetailsTab } =
    useContext(RequestTabsContext);
  const navigate = useNavigate();

  useEffect(() => {
    openTicketTab(ticketId);
  }, [ticketId, openTicketTab]);
  const [tablePage, setTablePage] = useState(1);
  const [tableLimit, setTableLimit] = useState(10);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [fetchedTicket, setFetchedTicket] = useState(null);
  const [isLoadingTicket, setIsLoadingTicket] = useState(Boolean(fetchTicketDetails));

  useEffect(() => {
    if (!fetchTicketDetails) return;
    let isCancelled = false;
    const loadTicket = async () => {
      setIsLoadingTicket(true);
      try {
        const result = await fetchTicketDetails(ticketId);
        if (!isCancelled) setFetchedTicket(result);
      } catch {
        if (!isCancelled) toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoadingTicket(false);
      }
    };
    loadTicket();
    return () => {
      isCancelled = true;
    };
  }, [ticketId, fetchTicketDetails, t]);

  const apiTicket = fetchedTicket && mapTicketDetails(fetchedTicket);

  const openBillingDetails = () => {
    setIsHistoryOpen(false);
    openBillingDetailsTab(ticketId);
    // ".." is the module root, so this works from the ticket page and from the Billing Details sub-tab
    navigate(`../request-details/${ticketId}/${BILLING_DETAILS_SEGMENT}`);
  };

  const salesColumns = [
    {
      key: 'salesNumber',
      header: t('salesNumber'),
      sortable: false,
      render: row => <span className="text-link">{row.salesNumber}</span>
    },
    { key: 'salesType', header: t('salesType'), sortable: false },
    { key: 'slipNumber', header: t('slipNumber'), sortable: false },
    { key: 'product', header: t('product'), sortable: false },
    { key: 'peakYear', header: t('peakYear'), sortable: false },
    { key: 'salesPrice', header: t('salesPrice'), sortable: false },
    {
      key: 'tonsPendingToSettle',
      header: t('tonsPendingToSettle'),
      sortable: false
    },
    { key: 'availableTons', header: t('availableTons'), sortable: false },
    { key: 'tonsToBeSettled', header: t('tonsToBeSettled'), sortable: false },
    { key: 'settlementAction', header: t('settlementAction'), sortable: false },
    { key: 'paymentAction', header: t('paymentAction'), sortable: false },
    { key: 'priorityPayment', header: t('priorityPayment'), sortable: false }
  ];

  const visibleSalesRows = salesRows.slice(
    (tablePage - 1) * tableLimit,
    tablePage * tableLimit
  );

  const sampleSections = [
    {
      id: 'ticket-details',
      type: 'grid',
      title: t('ticketDetails'),
      icon: <img src={ticketDetailsIcon} alt="" aria-hidden="true" />,
      fields: [
        { label: t('ticketNumber'), value: ticketId },
        { label: t('subsidiary'), value: 'CARGILL SACI (GRAL. VILLEGAS)' },
        { label: t('farmerName'), value: 'PASTUCHO' },
        { label: t('status'), value: t('statusCompleted') },
        { label: t('abClient'), value: '42145042' },
        { label: t('date'), value: '01/08/2025' },
        { label: t('team'), value: t('teamPaymentControl') },
        { label: t('assignedUser'), value: '-' },
        { label: t('existingTicket'), value: '-' },
        { label: t('certificationObservations'), value: '-' },
        { label: t('settlementObservations'), value: '-' },
        { label: t('controlObservations'), value: '-' },
        { label: t('paymentObservations'), value: '1669228' },
        { label: t('buObservations'), value: '-' },
        { label: t('paymentControlObservation'), value: '-' },
        { label: t('lastAssignedUser'), value: '-' },
        { label: t('lastBuUser'), value: 'Karen Perez' },
        { label: t('lastCertificationUser'), value: '-' },
        { label: t('lastSettlementUser'), value: 'Pedro Ivan Morenza' },
        { label: t('lastControlUser'), value: '-' },
        { label: t('lastPaymentUser'), value: 'Yamila Alarcon' },
        { label: t('lastPaymentControlUser'), value: '-' },
        { label: t('approvalSubmittedOn'), value: '-' },
        { label: t('approverComments'), value: '-' },
        {
          label: t('showHistory'),
          value: t('viewHistory'),
          isLink: true,
          onClick: () => setIsHistoryOpen(true)
        }
      ]
    },
    {
      id: 'authorizations-sales-outstanding',
      type: 'table',
      title: t('pageAuthorizationsSalesOutstanding'),
      icon: <img src={authorizationsIcon} alt="" aria-hidden="true" />,
      columns: salesColumns,
      rows: visibleSalesRows,
      pagination: {
        page: tablePage,
        limit: tableLimit,
        totalItems: salesRows.length,
        totalPages: Math.ceil(salesRows.length / tableLimit),
        onPageChange: setTablePage,
        onLimitChange: limit => {
          setTableLimit(limit);
          setTablePage(1);
        }
      }
    },
    {
      id: 'attachments',
      type: 'documents',
      title: t('attachment'),
      icon: <AttachFileIcon />,
      documents: attachments
    }
  ];

  // Ticket Details from the wrapper's mapped API fields, followed by the View History link
  const ticketDetailsSection = {
    id: 'ticket-details',
    type: 'grid',
    title: t('ticketDetails'),
    icon: <img src={ticketDetailsIcon} alt="" aria-hidden="true" />,
    fields: [
      ...(apiTicket?.fields ?? []),
      { label: t('showHistory'), value: t('viewHistory'), onClick: () => setIsHistoryOpen(true) }
    ]
  };

  // A page fed by an API shows its Ticket Details plus the sections its wrapper adds
  const sections = fetchTicketDetails ? [ticketDetailsSection, ...(apiTicket?.sections ?? [])] : sampleSections;
  const status = fetchTicketDetails ? (apiTicket?.status ?? '-') : t('statusCompleted');
  const historyEntries = fetchTicketDetails ? (apiTicket?.history ?? []) : ticketHistory;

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
            {t('loading')}
          </Typography>
        ) : (
          sections.map(section => <AccordionSection key={section.id} {...section} />)
        )}
      </section>

      {/* Sample billing history, so not shown over the history of an API-fed ticket */}
      {!fetchTicketDetails && (
        <BillingHistoryModal
          open={isHistoryOpen}
          onOpenChange={setIsHistoryOpen}
          ticketId={ticketId}
          entries={billingHistoryEntries}
          onOpenBillingDetails={openBillingDetails}
        />
      )}

      <Modal
        open={isHistoryOpen}
        onOpenChange={setIsHistoryOpen}
        title={t('historyTitle', { ticketId })}
        size="xl"
        subtitle={
          <>
            <Typography variant="bodySmall" className="text-muted-foreground">
              {t('stlTicketHistory')}
            </Typography>
            <Typography
              variant="bodyCompact"
              className="text-link"
              onClick={openBillingDetails}>
              {t('stlTicketReference', { ticketId })}
            </Typography>
          </>
        }
        footer={
          <Button
            text={t('close')}
            className="min-w-24"
            onClick={() => setIsHistoryOpen(false)}
          />
        }>
        <HistoryTimeline entries={historyEntries} />
      </Modal>
    </main>
  );
};

export default RequestDetails;
