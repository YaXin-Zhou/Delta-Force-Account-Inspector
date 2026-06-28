import { useEffect } from 'react'
import type { AppState, SteamData, InventoryData, DeltaForceData } from '../types'
import { fetchSteamData, fetchInventory } from '../services/steam-api'
import { fetchDeltaForceData } from '../services/deltaforce-api'
import SteamProfileCard from './SteamProfileCard'
import BanStatus from './BanStatus'
import InventoryAssets from './InventoryAssets'
import DeltaForcePanel from './DeltaForcePanel'

interface DashboardProps {
  state: AppState
  onLogout: () => void
  onDataLoaded: (steamData: SteamData, inventory: InventoryData, deltaForceData: DeltaForceData) => void
  onLoading: (loading: boolean) => void
  onError: (error: string) => void
}

export default function Dashboard({ state, onLogout, onDataLoaded, onLoading, onError }: DashboardProps) {
  const { steamId, steamData, inventory, deltaForceData, loading, error } = state

  useEffect(() => {
    if (!steamId) return

    const loadData = async () => {
      onLoading(true)
      try {
        const [steamResult, invResult, dfResult] = await Promise.allSettled([
          fetchSteamData(steamId),
          fetchInventory(steamId),
          fetchDeltaForceData(steamId),
        ])

        const sd = steamResult.status === 'fulfilled' ? steamResult.value : null
        const inv = invResult.status === 'fulfilled' ? invResult.value : null
        const df = dfResult.status === 'fulfilled' ? dfResult.value : null

        if (!sd) {
          onError('获取 Steam 数据失败')
          return
        }

        onDataLoaded(
          sd,
          inv || { totalItems: 0, estimatedValue: 0, items: [] },
          df || { roleUid: null, roleName: null, havocCoins: null, warehouseValue: null, warehouseItems: [], isBanned: null, banReason: null, apiConfigured: false }
        )
      } catch (err: any) {
        onError(err.message || '数据加载失败')
      }
    }

    loadData()
  }, [steamId])

  return (
    <div className="w-full h-full bg-military-950 hex-bg flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-military-700/50 bg-military-900/80 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-military-600 border border-military-500 flex items-center justify-center">
            <svg className="w-5 h-5 text-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-lg font-display font-semibold text-white glitch-text tracking-wider">
            三角洲行动账号检测
          </h1>
        </div>
        <div className="flex items-center gap-4">
          {loading && (
            <span className="flex items-center gap-2 text-sm text-military-400">
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              加载数据...
            </span>
          )}
          <button
            onClick={onLogout}
            className="px-4 py-1.5 text-sm bg-military-800 border border-military-600 rounded text-military-300 hover:text-white hover:border-military-400 transition-colors"
          >
            退出登录
          </button>
        </div>
      </header>

      {/* Error banner */}
      {error && (
        <div className="mx-6 mt-3 px-4 py-2 bg-red-900/20 border border-red-500/30 rounded text-sm text-red-400">
          {error}
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 overflow-auto p-6">
        {loading && !steamData ? (
          <div className="flex items-center justify-center h-full">
            <div className="flex flex-col items-center gap-4">
              <svg className="animate-spin w-10 h-10 text-accent-green" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <p className="text-military-400 font-display tracking-wider">加载账号数据中...</p>
            </div>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto space-y-5">
            {/* Top row: Steam Profile + Ban Status */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-2">
                {steamData && <SteamProfileCard data={steamData} />}
              </div>
              <div>
                {steamData && <BanStatus data={steamData} />}
              </div>
            </div>

            {/* Middle row: Inventory */}
            {inventory && inventory.totalItems > 0 && (
              <InventoryAssets data={inventory} />
            )}

            {/* Bottom row: Delta Force Data */}
            <DeltaForcePanel data={deltaForceData} />
          </div>
        )}
      </main>
    </div>
  )
}
