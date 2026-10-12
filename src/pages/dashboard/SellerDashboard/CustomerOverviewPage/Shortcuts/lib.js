import {
  DataPieRegular,
  PeopleTeamRegular,
  WrenchSettingsRegular,
  ProjectionScreenTextSparkleRegular,
  DocumentFolderRegular,
  FormRegular,
} from "@fluentui/react-icons";
import { palette } from "@/lib/theme";
export const shortcuts = [
  {
    label: "CRM",
    path: "",
    icon: PeopleTeamRegular,
    color: palette.success,
  },
  { label: "Sales", path: "/crm", icon: DataPieRegular, color: "#0A62C7" },
  {
    label: "Projects",
    path: "/projects",
    icon: ProjectionScreenTextSparkleRegular,
    color: palette.danger,
  },
  { label: "Files", color: "#2C3891", path: "/files", icon: DocumentFolderRegular },
  { label: "Forms", color: "#3B009D", path: "/forms", icon: FormRegular },
  { label: "Automation", color: palette.accent, path: "/automation", icon: WrenchSettingsRegular },
];
