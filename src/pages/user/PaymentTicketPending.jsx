import { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "@/context/LanguageContext";
import {
  getPaymentTicketFilterOptions,
  getPaymentTickets,
} from "@/config/listAPI";
import { formatIsoDate } from "@/utils/dateUtils";
import { getStatusBadgeVariant } from "@/utils/statusUtils";

import Badge from "@/components/common/Badge";

import TicketListPage from "@/components/common/TicketListPage";

/** Payment Ticket Pending list from the API: search on Enter, filter panel, and a server-side paged, sortable table. */
const PaymentTicketPending = () => {
  const { t, language } = useContext(LanguageContext);

  const columns = [
    {
      key: "ticketNumber",
      header: t("ticketNumber"),
      render: (ticket) => (
        <Link
          to={`request-details/${ticket?.ticketNumber || ticket?.id}`}
          state={{ ticketId: ticket?.id }}
          className="text-link hover:underline"
        >
          {ticket?.ticketNumber || ticket?.id}
        </Link>
      ),
    },
    { key: "client", header: t("client"), className: "max-w-40 truncate" },
    { key: "countryStation", header: t("countryStation") },
    { key: "paymentPriority", header: t("paymentPriority") },
    { key: "team", header: t("team") },
    { key: "assignedUser", header: t("assignedUser") },
    {
      key: "status",
      header: t("status"),
      render: (ticket) =>
        ticket.status ? (
          <Badge variant={getStatusBadgeVariant(ticket.status)}>
            {ticket.status}
          </Badge>
        ) : (
          "-"
        ),
    },
    {
      key: "createdDate",
      header: t("createdDate"),
      render: (ticket) =>
        ticket.createdDate ? formatIsoDate(ticket.createdDate, language) : "-",
    },
  ];
   const filterAdditionalFields = [{ name: 'date', type: 'dateRange', label: 'createdDate', value: undefined }]
   
  return (
    <TicketListPage
      title={t("modulePTP")}
      description={t("ptpDescription")}
      customColumns={columns}
      getListFunc={getPaymentTickets}
      getFilterOptionsFunc={getPaymentTicketFilterOptions}
      filterAdditionalFields={filterAdditionalFields}
    ></TicketListPage>
  );
};

export default PaymentTicketPending;
