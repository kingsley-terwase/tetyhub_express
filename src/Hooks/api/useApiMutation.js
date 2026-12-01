// @ts-nocheck
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "@/contexts/notification";
import { getErrorMessage } from "@/Utils/Msg";

/**
 * Write with toasts + cache invalidation.
 *   const { run, busy } = useApiMutation((vars) => api.save(vars), { success: "Saved", invalidate: ["profile"] });
 *   const res = await run(vars);   // → { result, message } on success, null after showing an error toast
 */
export function useApiMutation(mutationFn, { success, invalidate = [], onSuccess, errorMessage } = {}) {
  const qc = useQueryClient();
  const notify = useNotification();
  const m = useMutation({
    mutationFn,
    onSuccess: (res, vars) => {
      const text = typeof success === "function" ? success(res, vars) : success === undefined ? res?.message : success;
      if (text) notify.success(text);
      invalidate.forEach((k) => qc.invalidateQueries({ queryKey: Array.isArray(k) ? k : [k] }));
      onSuccess?.(res, vars);
    },
    onError: (e) => notify.error(getErrorMessage(e, errorMessage || "Something went wrong. Please try again.")),
  });
  const run = async (vars) => {
    try {
      return await m.mutateAsync(vars);
    } catch {
      return null;
    }
  };
  return { run, busy: m.isPending };
}
