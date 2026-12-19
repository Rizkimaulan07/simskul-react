import { spawnSync } from 'node:child_process'

// Build khusus APK demo: data contoh dimuat di perangkat, tanpa server/API.
const result = spawnSync('npm run build', {
  stdio: 'inherit',
  shell: true,
  env: {
    ...process.env,
    VITE_DEMO_MODE: '1',
    VITE_BASE_PATH: '/',
  },
})

process.exit(result.status ?? 1)
