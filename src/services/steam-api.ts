import type { SteamData, InventoryData } from '../types'

const api = (window as any).electronAPI

const mockWarning = (name: string) => {
  console.warn(`[dev] electronAPI.${name} not available in browser — requires Electron runtime`)
}

export async function steamLogin(): Promise<string> {
  if (!api) { mockWarning('steamLogin'); throw new Error('Steam login requires Electron') }
  const result = await api.steamLogin()
  if (!result.success) throw new Error(result.error || 'Steam login failed')
  return result.steamId
}

export async function fetchSteamData(steamId: string): Promise<SteamData> {
  if (!api) { mockWarning('fetchSteamData'); throw new Error('Steam data requires Electron') }
  const result = await api.fetchSteamData(steamId)
  if (!result.success) throw new Error(result.error || 'Failed to fetch Steam data')
  return result.data
}

export async function fetchInventory(steamId: string): Promise<InventoryData> {
  if (!api) { mockWarning('fetchInventory'); throw new Error('Inventory requires Electron') }
  const result = await api.fetchInventory(steamId)
  if (!result.success) throw new Error(result.error || 'Failed to fetch inventory')
  return result.data
}
