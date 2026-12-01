// @ts-nocheck
import { useAuthStore } from "@/store/auth";
import { addressApi, activityApi, profileApi, sessionApi, toPage } from "@/services/api";
import { useApiMutation, useApiQuery } from "./api";

const useAuthed = () => useAuthStore((s) => s.isAuthenticated);

/** GET /profile — includes saved addresses. */
export const useProfile = () => useApiQuery(["profile"], profileApi.get, { enabled: useAuthed() });

/** PATCH /profile/update — also refreshes the name/avatar shown in the header and sidebar. */
export function useUpdateProfile() {
  const updateUser = useAuthStore((s) => s.updateUser);
  return useApiMutation((body) => profileApi.update(body), {
    success: "Profile updated",
    invalidate: ["profile"],
    onSuccess: ({ result }) => result && updateUser({ firstname: result.firstname, lastname: result.lastname, phone: result.phone, avatar: result.avatar }),
  });
}

/** GET /addresses */
export const useAddresses = () => useApiQuery(["addresses"], addressApi.list, { enabled: useAuthed() });

/** create / update / delete — one hook so the Address Book and checkout stay in sync. */
export function useAddressActions() {
  const opts = (success) => ({ success, invalidate: ["addresses", "profile"] });
  const create = useApiMutation((body) => addressApi.create(body), opts("Address added"));
  const update = useApiMutation(({ id, body }) => addressApi.update(id, body), opts("Address updated"));
  const remove = useApiMutation((id) => addressApi.remove(id), opts("Address removed"));
  return { create, update, remove };
}

/** GET /activity-logs (the signed-in user's own history). */
export const useActivityLogs = (page = 1, limit = 15) =>
  useApiQuery(["activity", page, limit], async () => toPage(await activityApi.list({ offset: (page - 1) * limit, limit })), { enabled: useAuthed(), keepPreviousData: true });

/** GET /auth/user/sessions · POST /auth/sessions/revoke/:id */
export const useUserSessions = () => useApiQuery(["sessions"], sessionApi.list, { enabled: useAuthed() });
export const useRevokeSession = () => useApiMutation((id) => sessionApi.revoke(id), { success: "Device signed out", invalidate: ["sessions"] });
