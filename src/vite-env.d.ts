/// <reference types="vite/client" />

interface Window {
  electronAPI: {
    steamLogin: () => Promise<{ success: boolean; steamId?: string; error?: string }>
    fetchSteamData: (steamId: string) => Promise<{
      success: boolean
      data?: {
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
      error?: string
    }>
    fetchInventory: (steamId: string) => Promise<{
      success: boolean
      data?: {
        totalItems: number
        estimatedValue: number
        items: Array<{
          name: string
          icon: string
          count: number
          marketName: string
        }>
      }
      error?: string
    }>
    fetchDeltaForceData: (steamId: string) => Promise<{
      success: boolean
      data?: {
        roleUid: string | null
        roleName: string | null
        havocCoins: number | null
        warehouseValue: number | null
        warehouseItems: any[]
        isBanned: boolean | null
        banReason: string | null
        apiConfigured: boolean
      }
      error?: string
    }>
  }
}
