// @ts-nocheck
import { Typography, Table } from "@mui/material";

import NoImage from "./NoImage";
import Service from "./Service";

export default function ServicesTable({
    services,
    loading,
    fg,
    border,
    onEdit,
}) {
    if (loading) {
        return (
            <Typography
                sx={{
                    fontSize: 13,
                    color: fg.tertiary,
                    textAlign: "center",
                    py: 4,
                }}
            >
                Loading...
            </Typography>
        );
    }

    if (!services.length) {
        return (
            <Typography
                sx={{
                    fontSize: 13,
                    color: fg.tertiary,
                    textAlign: "center",
                    py: 4,
                }}
            >
                No services yet.
            </Typography>
        );
    }

    return (
        <Table size="small">
            <Service border={border} fg={fg} />

            <NoImage border={border} fg={fg} onEdit={onEdit} services={services} />
        </Table>
    );
}
