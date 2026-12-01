import { TableRow, TableBody as RootTableBody, TableCell, Box, Typography } from "@mui/material";
import { TableRowsSkeleton } from "@/components/skeletons";

/**
 * @param {Object} props
 * @param {import("@mui/material").TableBodyProps["children"]} props.children
 * @param {number} props.count
 * @param {string} [props.message]
 * @param {number} props.span
 * @param {boolean} [props.loading]
 */
export default function TableBody({ children, count, message, span, loading = false }) {
  return (
    <RootTableBody>
      {loading ? (
        <TableRowsSkeleton rows={6} cols={span || 5} />
      ) : Number(count || 0) === 0 ? (
        <TableRow>
          <TableCell colSpan={span} align="center">
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              gap="tight"
            >
              <Typography fontSize="16px" fontWeight={700} lineHeight={1}>
                Nothing here yet
              </Typography>
              <Typography variant="body1" color="tertiary">
                {message || "There is nothing to show right now."}
              </Typography>
            </Box>
          </TableCell>
        </TableRow>
      ) : (
        children
      )}
    </RootTableBody>
  );
}
