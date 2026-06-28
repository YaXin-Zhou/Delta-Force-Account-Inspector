import type { DeltaForceData } from '../types'

interface Props {
  data: DeltaForceData | null
}

function formatValue(val: number | null | undefined): string {
  if (val == null) return '—'
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`
  if (val >= 10_000) return `${(val / 10_000).toFixed(1)}万`
  return val.toLocaleString()
}

export default function DeltaForcePanel({ data }: Props) {
  if (!data) {
    return (
      <div className="card-glow bg-gradient-to-br from-military-900 to-military-800 border border-military-600/40 rounded-lg p-5">
        <h2 className="text-xs font-display text-military-400 uppercase tracking-widest mb-4">
          三角洲行动 · 游戏数据
        </h2>
        <div className="text-center py-6 text-military-500">
          <svg className="w-12 h-12 mx-auto mb-3 animate-spin opacity-30" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p>加载中...</p>
        </div>
      </div>
    )
  }

  // Check if API is not configured
  const notConfigured = !data.apiConfigured && data.roleUid === null

  return (
    <div className="card-glow bg-gradient-to-br from-military-900 to-military-800 border border-military-600/40 rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-display text-military-400 uppercase tracking-widest">
          三角洲行动 · 游戏数据
        </h2>
        {notConfigured && (
          <span className="text-xs text-accent-orange bg-accent-orange/10 px-2 py-0.5 rounded border border-accent-orange/30">
            API 未配置
          </span>
        )}
      </div>

      {notConfigured ? (
        <div className="border border-dashed border-military-600 rounded p-8 text-center">
          <svg className="w-16 h-16 mx-auto mb-4 text-military-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M9 3v18M3 9h18M3 15h18" />
            <path d="M12 8l4 4-4 4M8 8l-4 4 4 4" />
          </svg>
          <h3 className="text-military-300 font-display text-lg mb-2">三角洲行动 API 接口配置</h3>
          <p className="text-military-500 text-sm mb-4 leading-relaxed max-w-md mx-auto">
            请设置环境变量 <code className="text-accent-blue bg-military-800 px-1 py-0.5 rounded">DF_API_URL</code> 和
            <code className="text-accent-blue bg-military-800 px-1 py-0.5 rounded ml-1">DF_API_KEY</code> 配置三角洲行动接口地址与密钥
          </p>
          <div className="bg-military-950/80 rounded p-4 text-left text-xs font-mono text-military-400 max-w-lg mx-auto space-y-1">
            <p># Windows PowerShell:</p>
            <p><span className="text-accent-green">$env:DF_API_URL</span>="https://api.deltaforce.game"</p>
            <p><span className="text-accent-green">$env:DF_API_KEY</span>="your-api-key-here"</p>
            <p className="mt-2"># 或通过系统环境变量设置</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Role UID */}
          <div className="bg-military-950/60 border border-military-700/30 rounded p-4">
            <span className="text-xs text-military-400 block mb-1">角色 UID</span>
            <p className="text-xl font-mono font-semibold text-white">
              {data.roleUid ?? '—'}
            </p>
            {data.roleName && (
              <p className="text-sm text-military-300 mt-1">{data.roleName}</p>
            )}
          </div>

          {/* Havoc Coins */}
          <div className="bg-military-950/60 border border-military-700/30 rounded p-4">
            <span className="text-xs text-military-400 block mb-1">哈弗币</span>
            <p className="text-xl font-mono font-semibold text-accent-orange">
              {formatValue(data.havocCoins)}
            </p>
          </div>

          {/* Warehouse Value */}
          <div className="bg-military-950/60 border border-military-700/30 rounded p-4">
            <span className="text-xs text-military-400 block mb-1">仓库总资产</span>
            <p className="text-xl font-mono font-semibold text-accent-blue">
              {formatValue(data.warehouseValue)}
            </p>
          </div>

          {/* Ban Status */}
          <div className={`bg-military-950/60 border rounded p-4 ${
            data.isBanned === true ? 'border-red-500/40' :
            data.isBanned === false ? 'border-green-500/30' :
            'border-military-700/30'
          }`}>
            <span className="text-xs text-military-400 block mb-1">官方封禁</span>
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full ${
                data.isBanned === true ? 'bg-accent-red pulse-danger' :
                data.isBanned === false ? 'bg-accent-green pulse-safe' :
                'bg-military-600'
              }`} />
              <span className={`text-lg font-display font-semibold ${
                data.isBanned === true ? 'text-accent-red' :
                data.isBanned === false ? 'text-accent-green' :
                'text-military-400'
              }`}>
                {data.isBanned === true ? '已封禁' :
                 data.isBanned === false ? '正常' :
                 '未知'}
              </span>
            </div>
            {data.banReason && (
              <p className="text-xs text-red-400 mt-1">{data.banReason}</p>
            )}
          </div>
        </div>
      )}

      {/* Warehouse items if available */}
      {data.warehouseItems && data.warehouseItems.length > 0 && (
        <div className="mt-4 pt-4 border-t border-military-700/50">
          <h3 className="text-xs font-display text-military-400 uppercase tracking-widest mb-3">
            仓库物资
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2 max-h-40 overflow-y-auto">
            {data.warehouseItems.slice(0, 40).map((item: any, i: number) => (
              <div
                key={i}
                className="bg-military-950/60 border border-military-700/30 rounded p-2 flex flex-col items-center text-center text-xs"
                title={item.name || ''}
              >
                {item.icon && (
                  <img src={item.icon} alt={item.name} className="w-8 h-8 object-contain mb-1" />
                )}
                <span className="text-military-300 truncate w-full">{item.name}</span>
                {item.quantity > 1 && (
                  <span className="text-accent-green font-mono">x{item.quantity}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
