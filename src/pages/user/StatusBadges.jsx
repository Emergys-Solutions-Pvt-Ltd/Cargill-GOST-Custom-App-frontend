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

/** Shows every status badge style (opened after Login). */
const StatusBadges = () => {
  const { t } = useContext(LanguageContext);
  const [searchText, setSearchText] = useState("");
  const [inputText, setInputText] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(["teamControl"]);
  const teamOptions = teamOptionKeys.map((key) => ({
    label: t(key),
    value: key,
  }));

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
      {statusBadges.map(({ labelKey, variant }) => (
        <Badge key={labelKey} variant={variant}>
          {t(labelKey)}
        </Badge>
      ))}
    </main>
  );
};

export default StatusBadges;
