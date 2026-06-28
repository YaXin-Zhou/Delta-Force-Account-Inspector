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

export interface AppState {
  steamId: string | null
  steamData: SteamData | null
  inventory: InventoryData | null
  deltaForceData: DeltaForceData | null
  loading: boolean
  error: string | null
  loginLoading: boolean
}
