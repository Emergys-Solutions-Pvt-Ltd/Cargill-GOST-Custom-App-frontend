import { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "@/context/LanguageContext";
import { getAdjustmentFilterOptions, getAdjustments } from "@/config/listAPI";
import { formatDateTime } from "@/utils/dateUtils";
import { getStatusBadgeVariant } from "@/utils/statusUtils";

import Badge from "@/components/common/Badge";

import TicketListPage from "@/components/common/TicketListPage";

// Filter panel fields that don't come from the filter-options API
const filterAdditionalFields = [{ name: "date", type: "dateRange", label: "dateOfCreation", placeholder: "selectRange", value: undefined }];

/** Adjustments list from the API: search on Enter, filter panel, and a server-side paged, sortable table. */
const Adjustment = () => {
  const { t, language } = useContext(LanguageContext);

  const columns = [
    {
      key: "ticketNumber",
      header: t("ticketNo"),
      render: (ticket) => (
        <Link to={`request-details/${ticket.id}`} className="text-link hover:underline">
          {ticket.ticketNumber || ticket.id}
        </Link>
      ),
    },
    { key: "customer", header: t("customer"), className: "max-w-40 truncate" },
    { key: "stockpiling", header: t("stockpiling") },
    { key: "action", header: t("action") },
    { key: "adjustmentConcept", header: t("adjustmentConcept") },
    { key: "team", header: t("assignedTeam") },
    { key: "assignedUser", header: t("assignedUser"), sortable: false },
    {
      key: "status",
      header: t("status"),
      sortable: false,
      render: (ticket) =>
        ticket.status ? (
          <Badge variant={getStatusBadgeVariant(ticket.status)}>{ticket.status}</Badge>
        ) : (
          "-"
        ),
    },
    {
      key: "createdDate",
      header: t("creationDate"),
      render: (ticket) => (ticket.createdDate ? formatDateTime(ticket.createdDate, language) : "-"),
    },
  ];

  return (
    <TicketListPage
      title={t("adjustments")}
      description={t("adjustmentsDescription")}
      customColumns={columns}
      getListFunc={getAdjustments}
      getFilterOptionsFunc={getAdjustmentFilterOptions}
      filterAdditionalFields={filterAdditionalFields}
    />
  );
};

export default Adjustment;
