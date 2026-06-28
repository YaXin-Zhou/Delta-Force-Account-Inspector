import { BrowserWindow } from 'electron'

const STEAM_OPENID_URL = 'https://steamcommunity.com/openid'
const REALM = 'https://steamcommunity.com'
const RETURN_URL = `${REALM}/openid/return`

function buildOpenIdParams() {
  const params = new URLSearchParams()
  params.set('openid.ns', 'http://specs.openid.net/auth/2.0')
  params.set('openid.mode', 'checkid_setup')
  params.set('openid.identity', 'http://specs.openid.net/auth/2.0/identifier_select')
  params.set('openid.claimed_id', 'http://specs.openid.net/auth/2.0/identifier_select')
  params.set('openid.return_to', RETURN_URL)
  params.set('openid.realm', REALM)
  return params
}

function extractSteamId(url: string): string | null {
  const u = new URL(url)
  const params = u.searchParams

  const claimedId = params.get('openid.claimed_id')
  if (!claimedId) return null

  const match = claimedId.match(/\/id\/(\d+)$/)
  if (!match) return null

  const mode = params.get('openid.mode')
  if (!mode?.startsWith('id_')) return null

  // Verify the claimed_id matches our realm
  if (!claimedId.startsWith(`${REALM}/openid/id/`)) return null

  return match[1]
}

export function startSteamAuth(): Promise<string> {
  return new Promise((resolve, reject) => {
    const authWindow = new BrowserWindow({
      width: 980,
      height: 640,
      title: 'Steam 登录',
      webPreferences: {
        nodeIntegration: false,
        contextIsolation: true,
      },
      parent: undefined,
      modal: true,
      show: false,
    })

    const loginUrl = `${STEAM_OPENID_URL}/login?${buildOpenIdParams().toString()}`

    authWindow.loadURL(loginUrl)
    authWindow.show()

    const handleNavigation = (url: string) => {
      if (url.startsWith(RETURN_URL)) {
        const steamId = extractSteamId(url)
        if (steamId) {
          authWindow.removeAllListeners()
          authWindow.close()
          resolve(steamId)
        }
      }
    }

    authWindow.webContents.on('will-redirect', (_event, url) => {
      handleNavigation(url)
    })

    authWindow.webContents.on('will-navigate', (_event, url) => {
      handleNavigation(url)
    })

    authWindow.on('closed', () => {
      authWindow.removeAllListeners()
      reject(new Error('User cancelled login'))
    })
  })
}
