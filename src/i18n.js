// The page language. Each HTML entry sets <html lang>: index.html is the English
// page at /, hu/index.html the Hungarian one at /hu/. The language is fixed for a
// page load: the switch in the navbar loads the other page.

const inBrowser = typeof document !== 'undefined'

export const locale = inBrowser && document.documentElement.lang === 'hu' ? 'hu' : 'en'

// Where each language's page lives.
export const localePaths = { en: '/', hu: '/hu/' }

// One piece of text in both languages; the page shows the one for its language.
// Every string in src/data/ goes through this, so a missing translation shows.
// Outside a browser (the page outline that the build writes into the HTML, see
// build/outline.js) it keeps both: { en, hu }.
export const L = (en, hu) => (inBrowser ? (locale === 'hu' ? hu : en) : { en, hu })
