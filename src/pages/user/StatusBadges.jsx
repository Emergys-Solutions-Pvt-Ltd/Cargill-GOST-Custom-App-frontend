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
import DateRangePicker from "../../components/common/DateRangePicker";
import FilterFields from "../../components/common/FilterFields";
import DocumentList from "../../components/common/DocumentList";
import sampleInvoiceImage from "../../assets/sample-invoice.png";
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

const teamOptionKeys = ["teamSettlement", "teamPayment", "teamControl"];

const demoButtons = [
  { textKey: "applyFilter", variant: "filled", color: "success" },
  { textKey: "delete", variant: "filled", color: "delete" },
  { textKey: "cancel", variant: "filled", color: "disabled" },
  { textKey: "reset", variant: "outline", color: "success" },
  { textKey: "addUser", variant: "outline", color: "success", icon: <Plus /> },
  { textKey: "delete", variant: "outline", color: "delete", icon: <Trash2 /> },
  { textKey: "cancel", variant: "outline", color: "cancel" },
];

// Sample filter config, shaped like the API response (labels, placeholders and option labels are locale keys).
// Each field carries its selected `value`.
const demoFilterFields = [
  {
    name: "user",
    type: "text",
    label: "user",
    placeholder: "enterName",
    value: "",
  },
  {
    name: "category",
    type: "select",
    label: "category",
    placeholder: "selectCategory",
    options: [
      { label: "categoryIt", value: "it" },
      { label: "categoryFinance", value: "finance" },
    ],
    value: ["it"],
  },
  {
    name: "team",
    type: "select",
    label: "team",
    placeholder: "selectPlaceholder",
    multiple: true,
    options: teamOptionKeys.map((key) => ({ label: key, value: key })),
    value: [],
  },
  { name: "dueDate", type: "dateRange", label: "dueDate", value: undefined },
  {
    name: "ticketNumber",
    type: "text",
    label: "ticketNumber",
    placeholder: "enter",
    value: "",
  },
  {
    name: "status",
    type: "select",
    label: "status",
    placeholder: "selectPlaceholder",
    multiple: true,
    options: statusBadges.map(({ labelKey }) => ({
      label: labelKey,
      value: labelKey,
    })),
    value: [],
  },
  { name: "date", type: "dateRange", label: "date", value: undefined },
  {
    name: "amount",
    type: "text",
    label: "amount",
    placeholder: "enter",
    value: "",
  },
  {
    name: "admin",
    type: "select",
    label: "admin",
    placeholder: "selectPlaceholder",
    options: teamOptionKeys.map((key) => ({ label: key, value: key })),
    value: [],
  },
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
// Demo documents for DocumentList (only the PNG has a file, so it shows a preview)
const demoDocuments = [
  { id: 1, name: "GP Tool Invoice.pdf", size: "312 KB", date: "2026-07-08" },
  { id: 2, name: "Comprobanate_transfer.png", size: "312 KB", date: "2026-07-08", url: sampleInvoiceImage },
  { id: 3, name: "Detaille_saldo.xlsx", size: "312 KB", date: "2026-07-08" },
  { id: 4, name: "Factura_A-003-9937.pdf", size: "312 KB", date: "2026-07-08" },
];

const StatusBadges = () => {
  const { t } = useContext(LanguageContext);
  const [searchText, setSearchText] = useState("");
  const [inputText, setInputText] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(["teamControl"]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterFields, setFilterFields] = useState(demoFilterFields);
  const [dueDateRange, setDueDateRange] = useState();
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
      render: (ticket) => (
        <Badge variant={ticket.status.variant}>
          {t(ticket.status.labelKey)}
        </Badge>
      ),
    },
  ];
  const ticketsOnPage = demoTickets.slice(
    (tablePage - 1) * tableLimit,
    tablePage * tableLimit,
  );

  const handleTableLimitChange = (size) => {
    setTableLimit(size);
    setTablePage(1);
  };

  return (
    <main className="flex flex-col items-start gap-3">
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
        <Button
          text={t("tooltip")}
          icon={<Info />}
          variant="outline"
          color="cancel"
        />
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
        onReset={() =>
          setFilterFields(
            filterFields.map((field) => ({ ...field, value: undefined })),
          )
        }
        onApply={() => {
          console.log("Applied filters:", filterFields);
          setIsFilterOpen(false);
        }}
      >
        <FilterFields fields={filterFields} onChange={setFilterFields} />
      </FilterPanel>

      <DateRangePicker
        label={t("dueDate")}
        value={dueDateRange}
        onChange={setDueDateRange}
        errorMessage={dueDateRange?.to ? undefined : t("selectDateRangeError")}
      />
      <DateRangePicker label={t("dueDate")} disabled />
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

      <DocumentList documents={demoDocuments} className="w-full" />
    </main>
  );
};

export default StatusBadges;
