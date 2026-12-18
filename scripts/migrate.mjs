import { closeDatabase, databaseLabel, ready } from '../server/db.ts'

try {
  const wasSeeded = await ready()
  console.log(`[simskul] Migrasi selesai: ${databaseLabel()}`)
  if (wasSeeded) {
    console.log('[simskul] Database baru diisi dengan data demo.')
  } else {
    console.log('[simskul] Skema & data sudah sesuai, tidak ada perubahan.')
  }
} catch (error) {
  console.error('[simskul] Migrasi gagal:', error instanceof Error ? error.message : error)
  process.exitCode = 1
} finally {
  await closeDatabase()
}
