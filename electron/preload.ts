import { contextBridge, ipcRenderer } from 'electron'

export interface SteamData {
  steamId: string
  personaname: string
  avatarfull: string
  profileurl: string
  timecreated: number
  loccountrycode: string
  steamLevel: number
  vacBanned: boolean
  vacBanCount: number
  gameBanCount: number
  daysSinceLastBan: number
  communityBanned: boolean
  economyBan: string
}

export interface InventoryData {
  totalItems: number
  estimatedValue: number
  items: Array<{
    name: string
    icon: string
    count: number
    marketName: string
  }>
}

export interface DeltaForceData {
  roleUid: string | null
  roleName: string | null
  havocCoins: number | null
  warehouseValue: number | null
  warehouseItems: any[]
  isBanned: boolean | null
  banReason: string | null
  apiConfigured: boolean
}

const api = {
  steamLogin: (): Promise<{ success: boolean; steamId?: string; error?: string }> =>
    ipcRenderer.invoke('steam:login'),

  fetchSteamData: (steamId: string): Promise<{ success: boolean; data?: SteamData; error?: string }> =>
    ipcRenderer.invoke('steam:fetch-data', steamId),

  fetchInventory: (steamId: string): Promise<{ success: boolean; data?: InventoryData; error?: string }> =>
    ipcRenderer.invoke('steam:fetch-inventory', steamId),

  fetchDeltaForceData: (steamId: string): Promise<{ success: boolean; data?: DeltaForceData; error?: string }> =>
    ipcRenderer.invoke('deltaforce:fetch-data', steamId),
}

contextBridge.exposeInMainWorld('electronAPI', api)

export type ElectronAPI = typeof api
