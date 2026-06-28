import type { InventoryData } from '../types'

interface Props {
  data: InventoryData
}

function formatCurrency(value: number): string {
  if (value >= 10000) {
    return `¥${(value / 10000).toFixed(1)}万`
  }
  return `¥${value.toFixed(2)}`
}

export default function InventoryAssets({ data }: Props) {
  return (
    <div className="card-glow bg-gradient-to-br from-military-900 to-military-800 border border-military-600/40 rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-display text-military-400 uppercase tracking-widest">
          Steam 库存资产
        </h2>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-military-400">
            道具总数: <span className="text-white font-mono font-semibold">{data.totalItems}</span>
          </span>
          <span className="text-military-400">
            估算价值: <span className="text-accent-orange font-mono font-semibold">{formatCurrency(data.estimatedValue)}</span>
          </span>
        </div>
      </div>

      {data.items.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-h-60 overflow-y-auto pr-1">
          {data.items.slice(0, 60).map((item, i) => (
            <div
              key={i}
              className="bg-military-950/60 border border-military-700/30 rounded p-2 flex flex-col items-center text-center hover:border-military-500/50 transition-colors"
              title={item.marketName}
            >
              <img
                src={item.icon}
                alt={item.name}
                className="w-12 h-12 object-contain mb-1"
                loading="lazy"
              />
              <span className="text-xs text-military-300 truncate w-full" title={item.name}>
                {item.name}
              </span>
              {item.count > 1 && (
                <span className="text-xs text-accent-green font-mono mt-0.5">x{item.count}</span>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-military-500">
          <svg className="w-12 h-12 mx-auto mb-2 opacity-30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <p className="text-sm">库存未公开或无道具数据</p>
          <p className="text-xs mt-1">Steam 库存需设置为公开可见</p>
        </div>
      )}
    </div>
  )
}
