import { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "@/context/LanguageContext";
import { formatIsoDate, toIsoDate } from "@/utils/dateUtils";
import { getStatusEnglishLabel } from "@/utils/statusUtils";
import { FilterAltIcon } from "@/components/icons";
import Typography from "./Typography";
import SearchInput from "./SearchInput";
import Button from "./Button";
import Badge from "./Badge";
import DataTable from "./DataTable";
import FilterPanel from "./FilterPanel";
import FilterFields from "./FilterFields";
import showToast from "./showToast";

const STATUS_KEYS = [
  "statusAssignedPayment",
  "statusAssignedForControl",
  "statusPendingExecution",
  "statusCompleted",
];
const TEAM_KEYS = ["teamPayment", "teamControl", "teamSettlement"];

// Filter config for pages that still pass sample `tickets` (labels, placeholders and option labels are locale keys)
const sampleFilterFields = [
  {
    name: "status",
    type: "select",
    label: "status",
    placeholder: "selectPlaceholder",
    multiple: true,
    options: STATUS_KEYS.map((key) => ({ label: key, value: key })),
    value: [],
  },
  {
    name: "team",
    type: "select",
    label: "assignedTeam",
    placeholder: "selectPlaceholder",
    multiple: true,
    options: TEAM_KEYS.map((key) => ({ label: key, value: key })),
    value: [],
  },
  { name: "date", type: "dateRange", label: "date", value: undefined },
];

const hasFilterValue = (value) =>
  Array.isArray(value) ? value.length > 0 : Boolean(value?.from);

// Sample-ticket filtering, used only when no getListFunc is passed
const matchesSampleFilter = (ticket, { name, value }) => {
  if (!hasFilterValue(value)) return true;
  if (name === "status") return value.includes(ticket.status.labelKey);
  if (name === "team") return value.includes(ticket.team);
  const fromDate = toIsoDate(value.from);
  const toDate = toIsoDate(value.to ?? value.from);
  return ticket.date >= fromDate && ticket.date <= toDate;
};

/**
 * Module ticket list: heading, search, filter panel and a paged, sortable table.
 * Ticket numbers link to `request-details/:ticketId` under the current module.
 * With getListFunc the list is paged, sorted and filtered by the API; without it, the `tickets` sample data is
 * searched, filtered and paged here.
 */
const TicketListPage = ({
  title,
  description,
  tickets,
  customColumns,
  getFilterOptionsFunc,
  getListFunc,
  filterAdditionalFields,
}) => {
  const { t, language } = useContext(LanguageContext);
  const isSampleList = !getListFunc;
  const [searchText, setSearchText] = useState("");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [initialFilterFields, setInitialFilterFields] = useState(
    isSampleList ? sampleFilterFields : [],
  );
  const [filterFields, setFilterFields] = useState(initialFilterFields);
  const [filterOptions, setFilterOptions] = useState({});
  const [isLoadingTickets, setIsLoadingTickets] = useState(!isSampleList);
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [sort, setSort] = useState({ column: "", direction: "asc" });
  const [appliedFilterFields, setAppliedFilterFields] = useState(
    initialFilterFields,
  );
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [ticketPage, setTicketPage] = useState({});
  const hasFilterOptionsRef = useRef(false);
  const latestOptionsRequestRef = useRef(0);

  const activeFilterCount = appliedFilterFields.filter((field) =>
    hasFilterValue(field.value),
  ).length;

  const getFieldValue = (fields, name) =>
    fields?.find((field) => field.name === name)?.value;

  // Select fields come from the filter-options API; they are the ones that narrow each other
  const getSelectFields = (fields) => fields.filter((field) => field.type === "select");

  // Every select field is sent under its own name (e.g. team, status, client, adjustmentConcept), plus the date range and search
  const buildFilterBody = (fields, globalSearch) => {
    const dateRange = getFieldValue(fields, "date");
    return {
      ...Object.fromEntries(getSelectFields(fields).map((field) => [field.name, field.value])),
      createdDateFrom: dateRange?.from ? toIsoDate(dateRange.from) : undefined,
      createdDateTo: dateRange?.from
        ? toIsoDate(dateRange.to ?? dateRange.from)
        : undefined,
      globalSearch: globalSearch || undefined,
    };
  };
  const hasFilterChanges =
    JSON.stringify(buildFilterBody(filterFields)) !==
    JSON.stringify(buildFilterBody(appliedFilterFields));

  // Re-fetches the dropdown options whenever a dropdown selection changes, so each list only offers values that
  // match the other selections. Only the latest request updates the options.
  const changeFilterFields = async (nextFields) => {
    setFilterFields(nextFields);
    if (isSampleList) return;
    const getSelectedValues = (fields) => JSON.stringify(getSelectFields(fields).map((field) => field.value));
    if (getSelectedValues(nextFields) === getSelectedValues(filterFields)) return;
    const requestId = ++latestOptionsRequestRef.current;
    try {
      const { data } = await getFilterOptionsFunc(buildFilterBody(nextFields, submittedSearch));
      if (requestId === latestOptionsRequestRef.current) setFilterOptions(data);
    } catch (error) {
      console.error("Loading filter options failed", error);
      showToast(t("somethingWentWrong"));
    }
  };

  const openFilterPanel = () => {
    changeFilterFields(appliedFilterFields);
    setIsFilterOpen(true);
  };

  const applyFilters = () => {
    setAppliedFilterFields(filterFields);
    setPage(1);
    setIsFilterOpen(false);
  };

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setPage(1);
  };

  const handleLimitChange = (size) => {
    setLimit(size);
    setPage(1);
  };

  const toggleSort = (column) => {
    setSort((current) => ({
      column,
      direction:
        current.column === column && current.direction === "asc"
          ? "desc"
          : "asc",
    }));
    setPage(1);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key !== "Enter") return;
    setSubmittedSearch(searchText.trim());
    setPage(1);
  };

  const filterFieldsWithOptions = filterFields?.map((field) =>
    field?.type === "select" && !isSampleList
      ? {
          ...field,
          // Status shows English text in every language but still sends the backend's original value
          options: filterOptions[field?.name]?.map((option) => ({
            label: field.name === "status" ? getStatusEnglishLabel(option) : option,
            value: option,
          })),
        }
      : field,
  );

  // Sample data is filtered and paged below, without the API
  const sampleSearch = searchText.trim().toLowerCase();
  const visibleSampleTickets = isSampleList
    ? tickets.filter(
        (ticket) =>
          [ticket.id, ticket.corridor, ticket.beneficiary].some((text) =>
            text.toLowerCase().includes(sampleSearch),
          ) && appliedFilterFields.every((field) => matchesSampleFilter(ticket, field)),
      )
    : [];
  const listPage = isSampleList
    ? {
        tickets: visibleSampleTickets.slice((page - 1) * limit, page * limit),
        totalItems: visibleSampleTickets.length,
        totalPages: Math.ceil(visibleSampleTickets.length / limit),
      }
    : ticketPage;

  useEffect(() => {
    if (isSampleList) return;
    let isCancelled = false;
    const fetchTickets = async () => {
      setIsLoadingTickets(true);
      try {
        const [ticketsResponse, filterOptionsResponse] = await Promise.all([
          getListFunc({
            ...buildFilterBody(appliedFilterFields, submittedSearch),
            page,
            pageSize: limit,
            sort: sort.column
              ? [{ col: sort.column, dir: sort.direction }]
              : [],
          }),
          hasFilterOptionsRef.current ? null : getFilterOptionsFunc({}),
        ]);
        if (isCancelled) return;
        const { tickets, pagination } = ticketsResponse.data;
        setTicketPage({
          tickets,
          totalItems: pagination.total,
          totalPages: pagination.totalPages,
        });
        if (filterOptionsResponse) {
          setFilterOptions(filterOptionsResponse.data);
          let FilterOptions = [
            ...Object.keys(filterOptionsResponse.data)?.map((name) => ({
              name: name,
              type: "select",
              label: name,
              placeholder: "Select " + t(name),
              multiple: true,
              options: filterOptionsResponse?.data[name]?.map((option) => ({
                label: option,
                value: option,
              })),
              value: [],
            })),
            ...filterAdditionalFields,
          ];
          setFilterFields(FilterOptions);
          setAppliedFilterFields(FilterOptions);
          setInitialFilterFields(FilterOptions);
          hasFilterOptionsRef.current = true;
        }
      } catch (error) {
        console.error("Loading ticket list failed", error);
        if (!isCancelled) showToast(t("somethingWentWrong"));
      } finally {
        if (!isCancelled) setIsLoadingTickets(false);
      }
    };
    fetchTickets();
    return () => {
      isCancelled = true;
    };
  }, [appliedFilterFields, submittedSearch, page, limit, sort, t]);

  const columns = customColumns || [
    {
      key: "id",
      header: t("ticketNumber"),
      render: (ticket) => (
        <Link
          to={`request-details/${ticket.id}`}
          className="text-link hover:underline"
        >
          {ticket.id}
        </Link>
      ),
    },
    { key: "corridor", header: t("corridor"), className: "max-w-40 truncate" },
    {
      key: "beneficiary",
      header: t("beneficiary"),
      className: "max-w-40 truncate",
    },
    {
      key: "date",
      header: t("date"),
      render: (ticket) => formatIsoDate(ticket.date, language),
    },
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
    { key: "team", header: t("team"), render: (ticket) => t(ticket.team) },
    { key: "assignedUser", header: t("assignedUser"), sortable: false },
  ];

  return (
    <main className="flex flex-col gap-7.5  h-[calc(100%-50px)] custom-height-main">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Typography variant="pageHeading">{title || "Title"}</Typography>
          <Typography variant="ticketDescription">
            {description || "Description"}
          </Typography>
        </div>
        <div className="flex items-center gap-3.5">
          <SearchInput
            value={searchText}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            placeholder={t("search")}
            className="h-8.5"
          />
          <Button
            text={t("filter")}
            activeCount={activeFilterCount}
            icon={<FilterAltIcon />}
            variant="outline"
            color="cancel"
            onClick={openFilterPanel}
          />
        </div>
      </header>

      <DataTable
        columns={columns}
        rows={listPage?.tickets || []}
        loading={isLoadingTickets}
        sort={isSampleList ? undefined : { ...sort, toggle: toggleSort }}
        pagination={{
          page,
          limit,
          totalItems: listPage.totalItems,
          totalPages: listPage.totalPages,
          onPageChange: setPage,
          onLimitChange: handleLimitChange,
          sizes: [15, 30, 50, 100],
        }}
      />

      <FilterPanel
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        activeCount={
          filterFields.filter((field) => hasFilterValue(field.value)).length
        }
        onReset={() => changeFilterFields(initialFilterFields)}
        onApply={applyFilters}
        isApplyDisabled={!hasFilterChanges}
      >
        <FilterFields
          fields={filterFieldsWithOptions}
          onChange={changeFilterFields}
        />
      </FilterPanel>
    </main>
  );
};

export default TicketListPage;
