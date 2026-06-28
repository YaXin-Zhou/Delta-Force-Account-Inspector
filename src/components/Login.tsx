import { steamLogin } from '../services/steam-api'

interface LoginProps {
  loginLoading: boolean
  error: string | null
  onLoginStart: () => void
  onLoginSuccess: (steamId: string) => void
  onLoginError: (error: string) => void
}

export default function Login({ loginLoading, error, onLoginStart, onLoginSuccess, onLoginError }: LoginProps) {
  const handleLogin = async () => {
    onLoginStart()
    try {
      const steamId = await steamLogin()
      onLoginSuccess(steamId)
    } catch (err: any) {
      onLoginError(err.message || 'Steam 登录失败，请重试')
    }
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-military-950 hex-bg">
      <div className="flex flex-col items-center gap-8 p-10">
        {/* Logo area */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-20 h-20 rounded-full bg-military-800 border border-military-500 flex items-center justify-center">
            <svg className="w-10 h-10 text-accent-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-3xl font-display font-bold text-white glitch-text tracking-widest">
            三角洲行动
          </h1>
          <p className="text-sm text-military-300 tracking-widest uppercase">
            账号检测系统
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 w-64">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-military-500" />
          <span className="text-xs text-military-400">STEAM OPENID</span>
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-military-500" />
        </div>

        {/* Login button */}
        <button
          onClick={handleLogin}
          disabled={loginLoading}
          className={`
            group relative px-10 py-4 rounded font-display text-lg font-semibold tracking-wider uppercase
            transition-all duration-300
            ${loginLoading
              ? 'bg-military-700 text-military-400 cursor-wait'
              : 'bg-gradient-to-r from-military-600 to-military-500 text-white hover:from-military-500 hover:to-military-400 active:scale-95'
            }
            border border-military-400/30
          `}
        >
          {loginLoading ? (
            <span className="flex items-center gap-3">
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              登录中...
            </span>
          ) : (
            <span className="flex items-center gap-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 15l-4.5-4.5 1.41-1.41L11 14.17l6.59-6.59L19 9l-8 8z"/>
              </svg>
              Steam 登录验证
            </span>
          )}
        </button>

        {/* Error display */}
        {error && (
          <div className="px-4 py-2 bg-red-900/20 border border-red-500/30 rounded text-sm text-red-400 max-w-sm text-center">
            {error}
          </div>
        )}

        {/* Info */}
        <div className="text-xs text-military-400 text-center max-w-xs leading-relaxed">
          <p>通过 Steam 官方 OpenID 授权登录</p>
          <p>本软件不获取您的 Steam 账号密码</p>
        </div>

        {/* Version */}
        <p className="text-xs text-military-500 font-mono">v1.0.0</p>
      </div>
    </div>
  )
}
