import { useEffect, useState } from 'react'
import { Monitor, Moon, Sun } from 'lucide-react'

type ThemeMode = 'light' | 'dark' | 'system'
const storageKey = 'novacart-theme'

function readPreference(): ThemeMode {
  try {
    const value = localStorage.getItem(storageKey)
    return value === 'light' || value === 'dark' ? value : 'system'
  } catch { return 'system' }
}

export function ThemeControl() {
  const [mode, setMode] = useState<ThemeMode>(readPreference)
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)')
    const apply = () => {
      const resolved = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode
      document.documentElement.dataset.theme = resolved
      document.documentElement.style.colorScheme = resolved
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#080d18' : '#172c50')
    }
    apply()
    system.addEventListener('change', apply)
    try { localStorage.setItem(storageKey, mode) } catch { /* Theme still applies in this tab. */ }
    return () => system.removeEventListener('change', apply)
  }, [mode])
  useEffect(() => {
    const sync = (event: StorageEvent) => { if (event.key === storageKey) setMode(readPreference()) }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  const Icon = mode === 'dark' ? Moon : mode === 'light' ? Sun : Monitor
  return <label className="theme-control"><Icon size={16} aria-hidden="true"/><select aria-label="Colour theme" value={mode} onChange={(event) => setMode(event.target.value as ThemeMode)}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label>
}
