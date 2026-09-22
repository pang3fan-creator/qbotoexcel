import { readdirSync, readFileSync } from 'fs'
import { join, dirname, basename } from 'path'
import { fileURLToPath } from 'url'

// Notifies IndexNow that pages changed. One request fans out to every
// participating engine (Bing, Yandex, Seznam, Naver); Google does not
// participate, so it needs Search Console instead.
//
//   node scripts/indexnow.mjs                        every URL in the live sitemap
//   node scripts/indexnow.mjs /ofx-to-excel /terms   only these paths
//   node scripts/indexnow.mjs --dry-run              print, send nothing
//
// Run it by hand after a push that changed page content — the site changes
// rarely enough that wiring this into the deploy is not worth it.

const SITE = 'https://qbotoexcel.com'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const HOST = new URL(SITE).host

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(rootDir, 'apps/tanstack-app/public')

const RESPONSES = {
  200: 'submitted successfully',
  202: 'accepted, key validation still pending',
  400: 'bad request — malformed payload',
  403: 'key not found — is the key file live at its public URL?',
  422: 'rejected — a URL does not belong to the host, or the key does not match',
  429: 'too many requests — wait before submitting again',
}

// The key file is the .txt in public/ whose name is its own contents, so the
// deployed key and the one used here cannot drift apart.
function readKey() {
  for (const file of readdirSync(publicDir)) {
    if (!file.endsWith('.txt')) continue
    const key = readFileSync(join(publicDir, file), 'utf8').trim()
    if (basename(file, '.txt') === key) return { key, keyLocation: `${SITE}/${file}` }
  }
  throw new Error(`No IndexNow key file in ${publicDir} (expected <key>.txt holding the key)`)
}

async function resolveUrls(args) {
  if (args.length) return args.map((arg) => new URL(arg, SITE).href)
  const response = await fetch(`${SITE}/sitemap.xml`)
  if (!response.ok) {
    throw new Error(`Could not read ${SITE}/sitemap.xml (HTTP ${response.status}) — is the site deployed?`)
  }
  const urls = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])
  if (!urls.length) throw new Error(`${SITE}/sitemap.xml listed no URLs`)
  return urls
}

async function main() {
  const args = process.argv.slice(2)
  const dryRun = args.includes('--dry-run')
  const { key, keyLocation } = readKey()
  const urlList = await resolveUrls(args.filter((arg) => !arg.startsWith('-')))

  console.log(`IndexNow · ${HOST}`)
  console.log(`Key file · ${keyLocation}`)
  urlList.forEach((url) => console.log(`  ${url}`))

  if (dryRun) {
    console.log(`\n✓ Dry run — nothing sent (${urlList.length} URL${urlList.length === 1 ? '' : 's'})`)
    return
  }

  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
  })
  const reason = RESPONSES[response.status] ?? response.statusText
  console.log(`\n${response.ok ? '✓' : '✗'} ${response.status} ${reason}`)
  if (!response.ok) process.exit(1)
}

main().catch((error) => {
  console.error(`✗ ${error.message}`)
  process.exit(1)
})
