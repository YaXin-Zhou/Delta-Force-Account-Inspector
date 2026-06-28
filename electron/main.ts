import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'path'
import { startSteamAuth } from './steam-auth'

let mainWindow: BrowserWindow | null = null

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 1024,
    minHeight: 700,
    title: '三角洲行动账号检测',
    backgroundColor: '#0a0e0f',
    webPreferences: {
      preload: path.join(__dirname, '../preload/preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
    frame: true,
    show: false,
  })

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show()
  })

  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'))
  }
}

// Steam OpenID auth handler
ipcMain.handle('steam:login', async () => {
  try {
    const steamId = await startSteamAuth()
    return { success: true, steamId }
  } catch (err: any) {
    return { success: false, error: err.message || 'Login cancelled or failed' }
  }
})

// Fetch Steam data via main process (to avoid CORS issues in renderer)
ipcMain.handle('steam:fetch-data', async (_event, steamId: string) => {
  try {
    const https = await import('https')

    const fetchJson = (url: string): Promise<any> => {
      return new Promise((resolve, reject) => {
        https.get(url, (res) => {
          let data = ''
          res.on('data', (chunk) => { data += chunk })
          res.on('end', () => {
            try { resolve(JSON.parse(data)) }
            catch (e) { reject(e) }
          })
        }).on('error', reject)
      })
    }

    const steamApiKey = 'YOUR_STEAM_API_KEY' // User should replace with their own key
    const baseUrl = 'https://api.steampowered.com'

    const [summaryRes, bansRes, levelRes] = await Promise.all([
      fetchJson(`${baseUrl}/ISteamUser/GetPlayerSummaries/v2/?key=${steamApiKey}&steamids=${steamId}`),
      fetchJson(`${baseUrl}/ISteamUser/GetPlayerBans/v1/?key=${steamApiKey}&steamids=${steamId}`),
      fetchJson(`${baseUrl}/IPlayerService/GetSteamLevel/v1/?key=${steamApiKey}&steamid=${steamId}`),
    ])

    const player = summaryRes.response?.players?.[0] || null
    const bans = bansRes.players?.[0] || null
    const level = levelRes.response?.player_level ?? 0

    return {
      success: true,
      data: {
        steamId,
        personaname: player?.personaname || 'Unknown',
        avatarfull: player?.avatarfull || '',
        profileurl: player?.profileurl || '',
        timecreated: player?.timecreated || 0,
        loccountrycode: player?.loccountrycode || '',
        steamLevel: level,
        vacBanned: bans?.VACBanned || false,
        vacBanCount: bans?.NumberOfVACBans || 0,
        gameBanCount: bans?.NumberOfGameBans || 0,
        daysSinceLastBan: bans?.DaysSinceLastBan || 0,
        communityBanned: bans?.CommunityBanned || false,
        economyBan: bans?.EconomyBan || 'none',
      }
    }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
})

// Fetch Steam inventory
ipcMain.handle('steam:fetch-inventory', async (_event, steamId: string) => {
  try {
    const https = await import('https')

    const fetchJson = (url: string): Promise<any> => {
      return new Promise((resolve, reject) => {
        https.get(url, (res) => {
          let data = ''
          res.on('data', (chunk) => { data += chunk })
          res.on('end', () => {
            try { resolve(JSON.parse(data)) }
            catch (e) { reject(e) }
          })
        }).on('error', reject)
      })
    }

    const steamId64 = BigInt(steamId)
    const communityBase = 'https://steamcommunity.com'

    // Try fetching CS2 inventory (appid: 730) as a public inventory proxy
    const inventoryUrl = `${communityBase}/inventory/${steamId64}/730/2?l=english&count=5000`
    const invData = await fetchJson(inventoryUrl)

    let totalItems = 0
    let estimatedValue = 0
    const items: Array<{ name: string; icon: string; count: number; marketName: string }> = []

    if (invData?.descriptions && invData?.assets) {
      for (const asset of invData.assets) {
        const desc = invData.descriptions.find(
          (d: any) => `${d.classid}_${d.instanceid}` === `${asset.classid}_${asset.instanceid}`
        )
        if (desc) {
          totalItems += parseInt(asset.amount) || 1
          items.push({
            name: desc.name,
            icon: `https://steamcommunity-a.akamaihd.net/economy/image/${desc.icon_url}`,
            count: parseInt(asset.amount) || 1,
            marketName: desc.market_name || desc.name,
          })
        }
      }
    }

    return { success: true, data: { totalItems, estimatedValue, items } }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
})

// Fetch Delta Force data
ipcMain.handle('deltaforce:fetch-data', async (_event, steamId: string) => {
  try {
    const https = await import('https')
    const http = await import('http')

    const fetchJson = (url: string, options?: any): Promise<any> => {
      const mod = url.startsWith('https') ? https : http
      return new Promise((resolve, reject) => {
        const req = mod.request(url, options || {}, (res) => {
          let data = ''
          res.on('data', (chunk) => { data += chunk })
          res.on('end', () => {
            try { resolve(JSON.parse(data)) }
            catch (e) { resolve(data) }
          })
        })
        req.on('error', reject)
        if (options?.body) req.write(options.body)
        req.end()
      })
    }

    // Configurable Delta Force API endpoints
    const dfConfig = {
      baseUrl: process.env.DF_API_URL || 'https://api.deltaforce.game',
      apiKey: process.env.DF_API_KEY || '',
    }

    // Placeholder - actual endpoints need to be configured
    const [roleRes, assetsRes, banRes] = await Promise.allSettled([
      fetchJson(`${dfConfig.baseUrl}/player/role?steamId=${steamId}`, {
        headers: { 'Authorization': `Bearer ${dfConfig.apiKey}` }
      }).catch(() => null),
      fetchJson(`${dfConfig.baseUrl}/player/warehouse?steamId=${steamId}`, {
        headers: { 'Authorization': `Bearer ${dfConfig.apiKey}` }
      }).catch(() => null),
      fetchJson(`${dfConfig.baseUrl}/player/ban-status?steamId=${steamId}`, {
        headers: { 'Authorization': `Bearer ${dfConfig.apiKey}` }
      }).catch(() => null),
    ])

    return {
      success: true,
      data: {
        roleUid: roleRes.status === 'fulfilled' ? roleRes.value?.uid || null : null,
        roleName: roleRes.status === 'fulfilled' ? roleRes.value?.name || null : null,
        havocCoins: assetsRes.status === 'fulfilled' ? assetsRes.value?.havocCoins ?? null : null,
        warehouseValue: assetsRes.status === 'fulfilled' ? assetsRes.value?.totalValue ?? null : null,
        warehouseItems: assetsRes.status === 'fulfilled' ? assetsRes.value?.items || [] : [],
        isBanned: banRes.status === 'fulfilled' ? banRes.value?.banned ?? null : null,
        banReason: banRes.status === 'fulfilled' ? banRes.value?.reason || null : null,
        apiConfigured: !!dfConfig.apiKey,
      }
    }
  } catch (err: any) {
    return { success: false, error: err.message }
  }
})

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
