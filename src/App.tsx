import { useState, useCallback } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import type { AppState } from './types'

const initialState: AppState = {
  steamId: null,
  steamData: null,
  inventory: null,
  deltaForceData: null,
  loading: false,
  error: null,
  loginLoading: false,
}

export default function App() {
  const [state, setState] = useState<AppState>(initialState)

  const handleLoginSuccess = useCallback((steamId: string) => {
    setState(s => ({ ...s, steamId, loginLoading: false }))
  }, [])

  const handleLogout = useCallback(() => {
    setState(initialState)
  }, [])

  const handleLoading = useCallback((loading: boolean) => {
    setState(s => ({ ...s, loading, error: null }))
  }, [])

  const handleError = useCallback((error: string) => {
    setState(s => ({ ...s, error, loading: false }))
  }, [])

  const handleLoginLoading = useCallback((loginLoading: boolean) => {
    setState(s => ({ ...s, loginLoading, error: null }))
  }, [])

  if (!state.steamId) {
    return (
      <Login
        loginLoading={state.loginLoading}
        error={state.error}
        onLoginStart={() => handleLoginLoading(true)}
        onLoginSuccess={handleLoginSuccess}
        onLoginError={handleError}
      />
    )
  }

  return (
    <Dashboard
      state={state}
      onLogout={handleLogout}
      onDataLoaded={(steamData, inventory, deltaForceData) =>
        setState(s => ({
          ...s,
          steamData,
          inventory,
          deltaForceData,
          loading: false,
        }))
      }
      onLoading={handleLoading}
      onError={handleError}
    />
  )
}
