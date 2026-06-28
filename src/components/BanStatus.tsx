import type { SteamData } from '../types'

interface Props {
  data: SteamData
}

export default function BanStatus({ data }: Props) {
  const hasAnyBan = data.vacBanned || data.gameBanCount > 0 || data.communityBanned
  const statusColor = hasAnyBan ? 'border-red-500/40' : 'border-green-500/30'
  const statusBg = hasAnyBan ? 'from-red-900/20 to-red-900/5' : 'from-green-900/10 to-green-900/5'

  return (
    <div className={`card-glow bg-gradient-to-br ${statusBg} border ${statusColor} rounded-lg p-5 h-full`}>
      <h2 className="text-xs font-display text-military-400 uppercase tracking-widest mb-4">
        封禁状态
      </h2>

      {/* Overall status indicator */}
      <div className="flex items-center gap-3 mb-5">
        <div className={`w-4 h-4 rounded-full ${hasAnyBan ? 'bg-accent-red pulse-danger' : 'bg-accent-green pulse-safe'}`} />
        <span className={`text-lg font-display font-semibold ${hasAnyBan ? 'text-accent-red' : 'text-accent-green'}`}>
          {hasAnyBan ? '有封禁记录' : '账户正常'}
        </span>
      </div>

      <div className="space-y-3">
        {/* VAC Ban */}
        <div className="bg-military-950/50 rounded p-3 border border-military-700/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-military-300">VAC 封禁</span>
            <span className={`text-sm font-mono font-semibold ${data.vacBanned ? 'text-accent-red' : 'text-accent-green'}`}>
              {data.vacBanned ? '是' : '否'}
            </span>
          </div>
          {data.vacBanCount > 0 && (
            <p className="text-xs text-military-400 mt-1">累计 {data.vacBanCount} 次</p>
          )}
        </div>

        {/* Game Ban */}
        <div className="bg-military-950/50 rounded p-3 border border-military-700/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-military-300">游戏封禁</span>
            <span className="text-sm font-mono font-semibold">
              <span className={data.gameBanCount > 0 ? 'text-accent-red' : 'text-accent-green'}>
                {data.gameBanCount}
              </span>
              <span className="text-military-500"> 次</span>
            </span>
          </div>
          {data.daysSinceLastBan > 0 && (
            <p className="text-xs text-military-400 mt-1">距上次封禁 {data.daysSinceLastBan} 天</p>
          )}
        </div>

        {/* Community Ban */}
        <div className="bg-military-950/50 rounded p-3 border border-military-700/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-military-300">社区封禁</span>
            <span className={`text-sm font-mono font-semibold ${data.communityBanned ? 'text-accent-red' : 'text-accent-green'}`}>
              {data.communityBanned ? '是' : '否'}
            </span>
          </div>
        </div>

        {/* Economy Ban */}
        <div className="bg-military-950/50 rounded p-3 border border-military-700/30">
          <div className="flex items-center justify-between">
            <span className="text-sm text-military-300">交易封禁</span>
            <span className={`text-sm font-mono font-semibold ${data.economyBan !== 'none' ? 'text-accent-orange' : 'text-accent-green'}`}>
              {data.economyBan === 'none' ? '无' : data.economyBan}
            </span>
          </div>
        </div>
      </div>

      {!hasAnyBan && (
        <div className="mt-4 flex items-center gap-2 text-xs text-military-500">
          <svg className="w-4 h-4 text-accent-green" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          该账户未被任何形式封禁
        </div>
      )}
    </div>
  )
}
