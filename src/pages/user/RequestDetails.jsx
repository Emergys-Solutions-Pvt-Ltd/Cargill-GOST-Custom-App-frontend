import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TicketInfoCard from "@/components/common/TicketInfoCard";
import { RequestTabsContext } from "@/context/RequestTabsContext";
import AccordionSection from "@/components/common/AccordionSection";
import BillingHistoryModal from "@/components/BillingHistoryModal";
import { LanguageContext } from "@/context/LanguageContext";
import { BILLING_DETAILS_SEGMENT } from "@/constants/navigation";
import ticketDetailsIcon from "@/assets/icons/ticket-details.svg";
import authorizationsIcon from "@/assets/icons/authorizations-sales-outstanding.svg";
import Typography from "@/components/common/Typography";

const salesRows = [
  {
    id: "901428833A",
    salesNumber: "901428833A",
    salesType: "GRAL VILLEGAS - PRODUCTOR - ARS",
    slipNumber: "6545424",
    product: "MAIZ DURO",
    peakYear: "2024/2025",
    salesPrice: "219,251",
    tonsPendingToSettle: "90,000",
    availableTons: "21,725,259",
    tonsToBeSettled: "-",
    settlementAction: "PERMUTAR Y LIQUIDAR",
    paymentAction: "PAGAR",
    priorityPayment: "ADELANTO DE PAGO",
  },
  {
    id: "901429959A",
    salesNumber: "901429959A",
    salesType: "GRAL VILLEGAS - PRODUCTOR - ARS",
    slipNumber: "6545426",
    product: "MAIZ DURO",
    peakYear: "2024/2025",
    salesPrice: "225,398",
    tonsPendingToSettle: "5,091",
    availableTons: "1,267,670",
    tonsToBeSettled: "-",
    settlementAction: "PERMUTAR Y LIQUIDAR",
    paymentAction: "PAGAR",
    priorityPayment: "ADELANTO DE PAGO",
  },
];

// Mock STL billing history until the API is available
const billingHistoryEntries = [
  {
    id: 1,
    action: "Changed Status from Assigned to Payment to Cancelled.",
    user: "Minakshi Talkokul",
    date: "11/5/2025",
    time: "12:24 PM",
  },
  {
    id: 2,
    action: "Changed Parent Status from All Status to Payment Status.",
    user: "Minakshi Talkokul",
    date: "11/5/2025",
    time: "12:24 PM",
  },
  {
    id: 3,
    action: "Changed Approval Type from Admin CS Supervisor Approval to Admin Regional Approval.",
    user: "Nikita Soni",
    date: "10/5/2025",
    time: "4:04 PM",
  },
  {
    id: 4,
    action: "Changed Parent Status from Payment Status to All Status.",
    user: "Nikita Soni",
    date: "10/3/2025",
    time: "6:06 PM",
  },
];

/** Ticket details page. `hasBillingHistory` (Billing module) makes "View History" open the STL billing history pop-up. */
const RequestDetails = ({ hasBillingHistory = false }) => {
  const { ticketId = "DAT-0001798862" } = useParams();
  const { t } = useContext(LanguageContext);
  const { openTicketTab, openBillingDetailsTab } = useContext(RequestTabsContext);
  const navigate = useNavigate();

  useEffect(() => {
    openTicketTab(ticketId);
  }, [ticketId, openTicketTab]);
  const [tablePage, setTablePage] = useState(1);
  const [tableLimit, setTableLimit] = useState(10);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  const openBillingDetails = () => {
    setIsHistoryOpen(false);
    openBillingDetailsTab(ticketId);
    // ".." is the module root, so this works from the ticket page and from the Billing Details sub-tab
    navigate(`../request-details/${ticketId}/${BILLING_DETAILS_SEGMENT}`);
  };

  const salesColumns = [
    {
      key: "salesNumber",
      header: t("salesNumber"),
      sortable: false,
      render: (row) => <span className="text-link">{row.salesNumber}</span>,
    },
    { key: "salesType", header: t("salesType"), sortable: false },
    { key: "slipNumber", header: t("slipNumber"), sortable: false },
    { key: "product", header: t("product"), sortable: false },
    { key: "peakYear", header: t("peakYear"), sortable: false },
    { key: "salesPrice", header: t("salesPrice"), sortable: false },
    {
      key: "tonsPendingToSettle",
      header: t("tonsPendingToSettle"),
      sortable: false,
    },
    { key: "availableTons", header: t("availableTons"), sortable: false },
    { key: "tonsToBeSettled", header: t("tonsToBeSettled"), sortable: false },
    { key: "settlementAction", header: t("settlementAction"), sortable: false },
    { key: "paymentAction", header: t("paymentAction"), sortable: false },
    { key: "priorityPayment", header: t("priorityPayment"), sortable: false },
  ];

  const visibleSalesRows = salesRows.slice(
    (tablePage - 1) * tableLimit,
    tablePage * tableLimit,
  );

  const sections = [
    {
      id: "ticket-details",
      type: "grid",
      title: t("ticketDetails"),
      icon: <img src={ticketDetailsIcon} alt="" aria-hidden="true" />,
      fields: [
        { label: t("ticketNumber"), value: ticketId },
        { label: t("subsidiary"), value: "CARGILL SACI (GRAL. VILLEGAS)" },
        { label: t("farmerName"), value: "PASTUCHO" },
        { label: t("status"), value: t("statusCompleted") },
        { label: t("abClient"), value: "42145042" },
        { label: t("date"), value: "01/08/2025" },
        { label: t("team"), value: t("teamPaymentControl") },
        { label: t("assignedUser"), value: "-" },
        { label: t("existingTicket"), value: "-" },
        { label: t("certificationObservations"), value: "-" },
        { label: t("settlementObservations"), value: "-" },
        { label: t("controlObservations"), value: "-" },
        { label: t("paymentObservations"), value: "1669228" },
        { label: t("buObservations"), value: "-" },
        { label: t("paymentControlObservation"), value: "-" },
        { label: t("lastAssignedUser"), value: "-" },
        { label: t("lastBuUser"), value: "Karen Perez" },
        { label: t("lastCertificationUser"), value: "-" },
        { label: t("lastSettlementUser"), value: "Pedro Ivan Morenza" },
        { label: t("lastControlUser"), value: "-" },
        { label: t("lastPaymentUser"), value: "Yamila Alarcon" },
        { label: t("lastPaymentControlUser"), value: "-" },
        { label: t("approvalSubmittedOn"), value: "-" },
        { label: t("approverComments"), value: "-" },
        {
          label: t("showHistory"),
          value: t("viewHistory"),
          isLink: true,
          onClick: hasBillingHistory ? () => setIsHistoryOpen(true) : undefined,
        },
      ],
    },
    {
      id: "authorizations-sales-outstanding",
      type: "table",
      title: t("pageAuthorizationsSalesOutstanding"),
      icon: <img src={authorizationsIcon} alt="" aria-hidden="true" />,
      columns: salesColumns,
      rows: visibleSalesRows,
      pagination: {
        page: tablePage,
        limit: tableLimit,
        totalItems: salesRows.length,
        totalPages: Math.ceil(salesRows.length / tableLimit),
        onPageChange: setTablePage,
        onLimitChange: (limit) => {
          setTableLimit(limit);
          setTablePage(1);
        },
      },
    },
  ];

  return (
    <main className="flex  h-full flex-1 flex-col gap-5 overflow-y-auto bg-background ">
      <TicketInfoCard
        ticketId={ticketId}
        description={t("requestDescription")}
        ticketType={t("service")}
        status={t("statusCompleted")}
        statusVariant="success"
      />

      <section
        aria-labelledby="request-details-heading"
        className="min-h-0 flex flex-col overflow-y-auto rounded-xl border border-border bg-card p-4 gap-3"
      >

        {sections.map((section) => (
          <AccordionSection key={section.id} {...section} />
        ))}
      </section>

      {hasBillingHistory && (
        <BillingHistoryModal
          open={isHistoryOpen}
          onOpenChange={setIsHistoryOpen}
          ticketId={ticketId}
          entries={billingHistoryEntries}
          onOpenBillingDetails={openBillingDetails}
        />
      )}
    </main>
  );
};

export default RequestDetails;
