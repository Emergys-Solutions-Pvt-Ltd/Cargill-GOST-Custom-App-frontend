// All app icons. Import icons only from here: import { FilterAltIcon } from '@/components/icons';
// Names follow the Figma icon sheet (Google Material Symbols). For now each one is the closest
// Lucide icon; to switch to the exact Figma icon later, change only the mapping in this file.
// Icons use currentColor, so color them with text tokens (text-primary) and size them with size-*.
export {
  Truck as LocalShippingIcon,
  LayoutDashboard as DashboardIcon,
  ChevronDown as KeyboardArrowDownIcon,
  ChevronUp as KeyboardArrowUpIcon,
  ChevronsUpDown as UnfoldMoreIcon,
  PanelLeftClose as LeftPanelCloseIcon,
  PanelLeftOpen as LeftPanelOpenIcon,
  PanelLeftClose as LeftPanelCloseFilledIcon, // Figma uses a filled variant; Lucide has outline only
  PanelLeftOpen as LeftPanelOpenFilledIcon, // Figma uses a filled variant; Lucide has outline only
  Table as TableIcon,
  User as PersonIcon,
  UserMinus as PersonRemoveIcon,
  Funnel as FilterAltIcon,
  ScanEye as PreviewIcon,
  Eye as VisibilityIcon,
  Paperclip as AttachFileIcon,
  Maximize2 as OpenInFullIcon,
  Download as DownloadIcon,
  FileText as DescriptionIcon,
  Check as CheckIcon,
  Settings as SettingsIcon,
  ShieldUser as AdminPanelSettingsIcon,
  Earth as PublicIcon,
  MapPin as LocationOnIcon,
  Globe as LanguageIcon,
  Mail as MailIcon,
  RotateCcw as RefreshIcon,
  Trash2 as DeleteIcon,
  ReceiptText as ReceiptLongIcon,
  History as HistoryIcon,
  ClipboardList as AssignmentIcon,
  Ticket as ConfirmationNumberIcon,
  Hourglass as HourglassEmptyIcon,
  Landmark as AccountBalanceIcon,
  ListFilter as FilterListIcon,
  Wallet as AccountBalanceWalletIcon,
  ArrowLeftRight as SyncAltIcon,
  Calendar as CalendarTodayIcon,
  LogOut as LogoutIcon,
  CornerDownRight as SubdirectoryArrowRightIcon, // Figma uses a rotated "reply" icon
  Boxes as StockpilingIcon, // Figma uses a cluster-of-dots icon; Lucide has no exact match
  // Used in the app but not on the Figma icon sheet
  Plus as AddIcon,
  X as CloseIcon,
  Search as SearchIcon,
  Pencil as EditIcon,
  EllipsisVertical as MoreVertIcon,
} from 'lucide-react';
