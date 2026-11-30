import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import Badge from "../../components/common/Badge";
import SearchInput from "../../components/common/SearchInput";
import TextInput from "../../components/common/TextInput";
import Select from "../../components/common/Select";
import Button from "../../components/common/Button";
import Tooltip from "../../components/common/Tooltip";
import Accordion from "../../components/common/Accordion";
import Typography from "../../components/common/Typography";
import FilterPanel from "../../components/common/FilterPanel";
import DataTable from "../../components/common/DataTable";
import { FilterAltIcon } from "../../components/icons";
import { Info, Plus, ReceiptText, Trash2 } from "lucide-react";

const statusBadges = [
  { labelKey: "statusAssignedForControl", variant: "info" },
  { labelKey: "statusAssignedPayment", variant: "assigned" },
  { labelKey: "statusAssignedCertif", variant: "assigned" },
  { labelKey: "statusRtPendingCoe", variant: "pending" },
  { labelKey: "statusPendingExecution", variant: "pending" },
  { labelKey: "statusCompleted", variant: "success" },
  { labelKey: "statusCanceled", variant: "error" },
  { labelKey: "statusRtInError", variant: "error" },
];

const teamOptionKeys = [
  "teamSettlement",
  "teamPayment",
  "teamControl",
];

const demoButtons = [
  { textKey: "applyFilter", variant: "filled", color: "success" },
  { textKey: "delete", variant: "filled", color: "delete" },
  { textKey: "cancel", variant: "filled", color: "disabled" },
  { textKey: "reset", variant: "outline", color: "success" },
  { textKey: "addUser", variant: "outline", color: "success", icon: <Plus /> },
  { textKey: "delete", variant: "outline", color: "delete", icon: <Trash2 /> },
  { textKey: "cancel", variant: "outline", color: "cancel" },
];

// 25 sample tickets for the DataTable demo
const demoTickets = Array.from({ length: 25 }, (_, index) => ({
  id: `T-${1001 + index}`,
  team: teamOptionKeys[index % teamOptionKeys.length],
  date: `2026-11-${String((index % 28) + 1).padStart(2, "0")}`,
  amount: (index + 1) * 1250,
  status: statusBadges[index % statusBadges.length],
}));

/** Shows every status badge style (opened after Login). */
const StatusBadges = () => {
  const { t } = useContext(LanguageContext);
  const [searchText, setSearchText] = useState("");
  const [inputText, setInputText] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(["teamControl"]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [tablePage, setTablePage] = useState(1);
  const [tableLimit, setTableLimit] = useState(10);
  const teamOptions = teamOptionKeys.map((key) => ({
    label: t(key),
    value: key,
  }));

  const ticketColumns = [
    { key: "id", header: t("ticketNumber") },
    { key: "team", header: t("team"), render: (ticket) => t(ticket.team) },
    { key: "date", header: t("date") },
    { key: "amount", header: t("amount") },
    {
      key: "status",
      header: t("status"),
      sortable: false,
      render: (ticket) => <Badge variant={ticket.status.variant}>{t(ticket.status.labelKey)}</Badge>,
    },
  ];
  const ticketsOnPage = demoTickets.slice((tablePage - 1) * tableLimit, tablePage * tableLimit);

  const handleTableLimitChange = (size) => {
    setTableLimit(size);
    setTablePage(1);
  };

  return (
    <main className="flex flex-col items-start gap-3 p-6">
      <SearchInput
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder={t("search")}
        className="max-w-xs"
      />
      <TextInput
        value={inputText}
        onChange={(event) => setInputText(event.target.value)}
        placeholder={t("enter")}
        className="max-w-xs"
      />
      <Select
        value={selectedTeam}
        options={teamOptions}
        onChange={setSelectedTeam}
        placeholder={t("selectPlaceholder")}
        // className="max-w-xs"
        // isMultiSelectAllowed
      />
      <div className="flex flex-wrap gap-3">
        {demoButtons.map(({ textKey, variant, color, icon }) => (
          <Button
            key={`${variant}-${color}-${textKey}`}
            text={t(textKey)}
            variant={variant}
            color={color}
            icon={icon}
          />
        ))}
      </div>
      <Tooltip content={t("dailyActionEntries")}>
        <Button text={t("tooltip")} icon={<Info />} variant="outline" color="cancel" />
      </Tooltip>
      <Accordion label={t("servicesPendingBill")} icon={<ReceiptText />}>
        <Typography variant="body">{t("accordionDemoContent")}</Typography>
      </Accordion>
      <Button
        text={t("filter")}
        icon={<FilterAltIcon />}
        variant="outline"
        color="cancel"
        onClick={() => setIsFilterOpen(true)}
      />
      <FilterPanel
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        onReset={() => {}}
        onApply={() => setIsFilterOpen(false)}
      />
      {statusBadges.map(({ labelKey, variant }) => (
        <Badge key={labelKey} variant={variant}>
          {t(labelKey)}
        </Badge>
      ))}
      <div className="w-full">
        <DataTable
          columns={ticketColumns}
          rows={ticketsOnPage}
          pagination={{
            page: tablePage,
            limit: tableLimit,
            totalItems: demoTickets.length,
            totalPages: Math.ceil(demoTickets.length / tableLimit),
            onPageChange: setTablePage,
            onLimitChange: handleTableLimitChange,
          }}
        />
      </div>
    </main>
  );
};

export default StatusBadges;
