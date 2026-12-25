// Avisa a Bing y a los demás buscadores de IndexNow de las URLs del sitemap publicado.
// Ejecutar después de desplegar: npm run indexnow
const SITE = 'https://diegopasaye.dev'
const KEY = '0adb601194b3f566e7d2baf3e3fbd247' // pública: se sirve en public/<KEY>.txt

const sitemap = await fetch(`${SITE}/sitemap.xml`)
if (!sitemap.ok) throw new Error(`sitemap.xml respondió ${sitemap.status}`)
const urlList = [...(await sitemap.text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
if (urlList.length === 0) throw new Error('El sitemap no contiene URLs')

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList,
  }),
})
if (!res.ok) throw new Error(`IndexNow respondió ${res.status}: ${await res.text()}`)
console.log(`IndexNow: ${urlList.length} URLs enviadas (${res.status})`)
