import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  acceptRequest,
  applyAccept,
  applyDecline,
  applyUndoDecline,
  cancelAllCalls,
  completeSetup,
  declineRequest,
  getDashboard,
  getSetupDone,
  undoDeclineRequest,
  type DeclineOptions,
} from '../../api/bookings'
import type { Dashboard } from '../../api/types'

export const DASHBOARD_KEY = ['dashboard'] as const
export const SETUP_KEY = ['setup-done'] as const

export function useDashboard() {
  return useQuery({ queryKey: DASHBOARD_KEY, queryFn: getDashboard })
}

export function useSetupDone() {
  return useQuery({ queryKey: SETUP_KEY, queryFn: getSetupDone })
}

export function useCompleteSetup() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: completeSetup,
    onSuccess: () => qc.setQueryData(SETUP_KEY, true),
  })
}

/** Runs `update` on the cached dashboard straight away and returns a rollback snapshot. */
function useOptimisticDashboard() {
  const qc = useQueryClient()
  return {
    qc,
    async apply(update: (d: Dashboard) => Dashboard) {
      await qc.cancelQueries({ queryKey: DASHBOARD_KEY })
      const previous = qc.getQueryData<Dashboard>(DASHBOARD_KEY)
      if (previous) qc.setQueryData<Dashboard>(DASHBOARD_KEY, update(previous))
      return { previous }
    },
    rollback(context: { previous: Dashboard | undefined } | undefined) {
      if (context?.previous) qc.setQueryData(DASHBOARD_KEY, context.previous)
    },
  }
}

/** Moves the request into Upcoming immediately; rolls back if the API call fails. */
export function useAcceptRequest() {
  const o = useOptimisticDashboard()
  return useMutation({
    mutationFn: (id: string) => acceptRequest(id),
    onMutate: (id) => o.apply((d) => applyAccept(d, id)),
    onError: (_e, _id, context) => o.rollback(context),
    onSettled: () => o.qc.invalidateQueries({ queryKey: DASHBOARD_KEY }),
  })
}

export interface DeclineVars extends DeclineOptions {
  id: string
  reason: string
}

export function useDeclineRequest() {
  const o = useOptimisticDashboard()
  return useMutation({
    mutationFn: ({ id, reason, ...options }: DeclineVars) => declineRequest(id, reason, options),
    onMutate: ({ id, reason, ...options }) => o.apply((d) => applyDecline(d, id, reason, options)),
    onError: (_e, _vars, context) => o.rollback(context),
    onSettled: () => o.qc.invalidateQueries({ queryKey: DASHBOARD_KEY }),
  })
}

export function useUndoDecline() {
  const o = useOptimisticDashboard()
  return useMutation({
    mutationFn: (id: string) => undoDeclineRequest(id),
    onMutate: (id) => o.apply((d) => applyUndoDecline(d, id)),
    onError: (_e, _id, context) => o.rollback(context),
    onSettled: () => o.qc.invalidateQueries({ queryKey: DASHBOARD_KEY }),
  })
}

export function useCancelAll() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: cancelAllCalls,
    onSuccess: (d) => qc.setQueryData(DASHBOARD_KEY, d),
  })
}
