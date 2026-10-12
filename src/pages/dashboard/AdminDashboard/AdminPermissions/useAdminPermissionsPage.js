// @ts-nocheck
import { useColor } from "@/contexts/color";
import { useParams } from "react-router-dom";
import { useAdminPermissions, useAssignPermissions } from "@/Hooks/admin_permissions";
import { useState, useEffect, useMemo } from "react";

/** State, data and handlers for AdminPermissionsPage. */
export function useAdminPermissionsPage() {
    const { fg, bg, border, main } = useColor();
    const { adminId } = useParams();

    const { fetchPermissions, admin, grants: fetchedGrants, version, loading } = useAdminPermissions();
    const { assignPermissions, loading: saving } = useAssignPermissions();

    const [grants, setGrants] = useState([]);

    useEffect(() => {
        if (adminId) fetchPermissions(adminId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [adminId]);

    // Keep a local editable copy in sync whenever a fresh fetch comes in
    // (initial load, or after a successful save re-fetches nothing — we just
    // trust the fetched grants as the new baseline).
    useEffect(() => {
        setGrants(fetchedGrants);
    }, [fetchedGrants]);

    const isDirty = useMemo(
        () => JSON.stringify(grants) !== JSON.stringify(fetchedGrants),
        [grants, fetchedGrants]
    );

    const handleToggle = (adminTypeId, key) => {
        setGrants((prev) =>
            prev.map((g) => (g.admin_type_id === adminTypeId ? { ...g, [key]: !g[key] } : g))
        );
    };

    const handleToggleColumn = (key) => {
        const allOn = grants.every((g) => g[key]);
        setGrants((prev) => prev.map((g) => ({ ...g, [key]: !allOn })));
    };

    const handleReset = () => setGrants(fetchedGrants);

    const handleSave = async () => {
        const payloadGrants = grants.map((g) => ({
            admin_type_id: g.admin_type_id,
            can_create: g.can_create,
            can_read: g.can_read,
            can_update: g.can_update,
            can_delete: g.can_delete,
        }));

        const result = await assignPermissions(adminId, { version, grants: payloadGrants });
        if (result.success) {
            fetchPermissions(adminId); 
        }
    };

  return { admin, bg, border, fg, grants, handleReset, handleSave, handleToggle, handleToggleColumn, isDirty, loading, main, saving };
}
