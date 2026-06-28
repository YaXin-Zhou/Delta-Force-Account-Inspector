import type { SteamData } from '../types'

interface Props {
  data: SteamData
}

function formatDate(timestamp: number): string {
  if (!timestamp) return '未知'
  return new Date(timestamp * 1000).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

function steamId3(steamId64: string): string {
  const id64 = BigInt(steamId64)
  const base = BigInt('76561197960265728')
  return `[U:1:${(id64 - base).toString()}]`
}

function steamId32(steamId64: string): string {
  const id64 = BigInt(steamId64)
  const base = BigInt('76561197960265728')
  return `STEAM_0:${(id64 - base) % BigInt(2)}:${((id64 - base) / BigInt(2)).toString()}`
}

export default function SteamProfileCard({ data }: Props) {
  return (
    <div className="card-glow bg-gradient-to-br from-military-900 to-military-800 border border-military-600/40 rounded-lg p-5">
      <h2 className="text-xs font-display text-military-400 uppercase tracking-widest mb-4">
        Steam 账户信息
      </h2>
      <div className="flex items-start gap-5">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          {data.avatarfull ? (
            <img
              src={data.avatarfull}
              alt="avatar"
              className="w-20 h-20 rounded-full border-2 border-military-500"
            />
          ) : (
            <div className="w-20 h-20 rounded-full border-2 border-military-500 bg-military-700 flex items-center justify-center text-2xl text-military-400">
              ?
            </div>
          )}
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-military-700 border border-accent-green flex items-center justify-center">
            <span className="text-xs text-accent-green font-mono font-bold">{data.steamLevel}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-display font-semibold text-white truncate">
            {data.personaname}
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <div>
              <span className="text-military-400">SteamID64</span>
              <p className="text-military-200 font-mono text-xs truncate">{data.steamId}</p>
            </div>
            <div>
              <span className="text-military-400">SteamID32</span>
              <p className="text-military-200 font-mono text-xs">{steamId32(data.steamId)}</p>
            </div>
            <div>
              <span className="text-military-400">SteamID3</span>
              <p className="text-military-200 font-mono text-xs">{steamId3(data.steamId)}</p>
            </div>
            <div>
              <span className="text-military-400">等级</span>
              <p className="text-accent-green font-mono font-semibold">{data.steamLevel}</p>
            </div>
            <div className="col-span-2">
              <span className="text-military-400">注册时间</span>
              <p className="text-military-200 text-xs">{formatDate(data.timecreated)}</p>
            </div>
            {data.loccountrycode && (
              <div>
                <span className="text-military-400">地区</span>
                <p className="text-military-200 text-xs">{data.loccountrycode}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile link */}
      <div className="mt-4 pt-3 border-t border-military-700/50">
        <a
          href={data.profileurl}
          className="text-xs text-accent-blue hover:text-accent-green transition-colors"
          title={data.profileurl}
        >
          {data.profileurl}
        </a>
      </div>
    </div>
  )
}
