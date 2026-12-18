import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useState } from 'react'
import { getAvailability, saveAvailability } from '../../../api/availability'
import type { Availability } from '../../../api/types'

export const AVAILABILITY_KEY = ['availability'] as const

export function deepEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true
  if (typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false
  if (Array.isArray(a) !== Array.isArray(b)) return false
  const ka = Object.keys(a)
  const kb = Object.keys(b)
  return (
    ka.length === kb.length &&
    ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]))
  )
}

export interface AvailabilityDraft {
  /** The saved availability with unsaved edits applied; undefined until it has loaded. */
  draft: Availability | undefined
  /** Replace the draft, or derive the next one from the current draft. */
  setDraft: (next: Availability | ((current: Availability) => Availability)) => void
  /** True while the draft differs (deep) from the saved availability. */
  dirty: boolean
  /** Persists the draft through saveAvailability; resolves once saved (draft then equals saved). */
  save: () => Promise<void>
  saving: boolean
  /** Throws the unsaved edits away. */
  discard: () => void
  saved: Availability | undefined
  isLoading: boolean
}

/** Editable copy of the saved availability, shared by the Availability tab and its guards. */
export function useAvailabilityDraft(): AvailabilityDraft {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: AVAILABILITY_KEY, queryFn: getAvailability })
  const [edits, setEdits] = useState<Availability | null>(null)
  const saved = query.data
  const draft = edits ?? saved

  const mutation = useMutation({
    mutationFn: saveAvailability,
    onSuccess: (next) => {
      qc.setQueryData(AVAILABILITY_KEY, next)
      setEdits(null)
    },
  })

  const setDraft = useCallback(
    (next: Availability | ((current: Availability) => Availability)) => {
      setEdits((prev) => {
        const base = prev ?? qc.getQueryData<Availability>(AVAILABILITY_KEY)
        if (!base) return prev
        return typeof next === 'function' ? next(base) : next
      })
    },
    [qc],
  )

  const dirty = edits !== null && saved !== undefined && !deepEqual(edits, saved)

  const { mutateAsync } = mutation
  const save = useCallback(async () => {
    if (!edits) return
    await mutateAsync(edits)
  }, [edits, mutateAsync])

  const discard = useCallback(() => setEdits(null), [])

  return {
    draft,
    setDraft,
    dirty,
    save,
    saving: mutation.isPending,
    discard,
    saved,
    isLoading: query.isLoading,
  }
}
