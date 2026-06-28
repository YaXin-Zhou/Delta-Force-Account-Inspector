import type { SteamData, InventoryData } from '../types'

const electronAPI = (window as any).electronAPI

export async function steamLogin(): Promise<string> {
  const result = await electronAPI.steamLogin()
  if (!result.success) {
    throw new Error(result.error || 'Steam login failed')
  }
  return result.steamId
}

export async function fetchSteamData(steamId: string): Promise<SteamData> {
  const result = await electronAPI.fetchSteamData(steamId)
  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch Steam data')
  }
  return result.data
}

export async function fetchInventory(steamId: string): Promise<InventoryData> {
  const result = await electronAPI.fetchInventory(steamId)
  if (!result.success) {
    throw new Error(result.error || 'Failed to fetch inventory')
  }
  return result.data
}
