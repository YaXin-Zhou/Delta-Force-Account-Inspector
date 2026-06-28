import type { DeltaForceData } from '../types'

const electronAPI = (window as any).electronAPI

export async function fetchDeltaForceData(steamId: string): Promise<DeltaForceData> {
  const result = await electronAPI.fetchDeltaForceData(steamId)
  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch Delta Force data')
  }
  return result.data
}
