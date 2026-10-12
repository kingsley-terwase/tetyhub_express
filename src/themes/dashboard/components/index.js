import muiCssBaseline from "./MuiCssBaseline";
import muiButton from "./MuiButton";
import muiOutlinedInput from "./MuiOutlinedInput";
import muiFilledInput from "./MuiFilledInput";
import muiSelect from "./MuiSelect";
import muiFormControl from "./MuiFormControl";
import muiFormGroup from "./MuiFormGroup";
import muiFormLabel from "./MuiFormLabel";
import muiFormControlLabel from "./MuiFormControlLabel";
import muiFormHelperText from "./MuiFormHelperText";
import muiMenu from "./MuiMenu";
import muiMenuItem from "./MuiMenuItem";
import muiTableCell from "./MuiTableCell";
import muiTableRow from "./MuiTableRow";
import muiChip from "./MuiChip";
import muiPaper from "./MuiPaper";
import muiCard from "./MuiCard";
import muiDialog from "./MuiDialog";
import muiTooltip from "./MuiTooltip";
import muiCardContent from "./MuiCardContent";
import muiBackdrop from "./MuiBackdrop";
import muiDivider from "./MuiDivider";

/** Assembles every MUI component override from the shared theme tokens. */
export function buildComponents(t) {
  return {
    MuiCssBaseline: muiCssBaseline(t),
    MuiButton: muiButton(t),
    MuiOutlinedInput: muiOutlinedInput(t),
    MuiFilledInput: muiFilledInput(t),
    MuiSelect: muiSelect(t),
    MuiFormControl: muiFormControl(t),
    MuiFormGroup: muiFormGroup(t),
    MuiFormLabel: muiFormLabel(t),
    MuiFormControlLabel: muiFormControlLabel(t),
    MuiFormHelperText: muiFormHelperText(t),
    MuiMenu: muiMenu(t),
    MuiMenuItem: muiMenuItem(t),
    MuiTableCell: muiTableCell(t),
    MuiTableRow: muiTableRow(t),
    MuiChip: muiChip(t),
    MuiPaper: muiPaper(t),
    MuiCard: muiCard(t),
    MuiDialog: muiDialog(t),
    MuiTooltip: muiTooltip(t),
    MuiCardContent: muiCardContent(t),
    MuiBackdrop: muiBackdrop(t),
    MuiDivider: muiDivider(t),
  };
}
