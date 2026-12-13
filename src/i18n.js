// The page language. Each HTML entry sets <html lang>: index.html is the English
// page at /, hu/index.html the Hungarian one at /hu/. The language is fixed for a
// page load: the switch in the navbar loads the other page.

export const locale = document.documentElement.lang === 'hu' ? 'hu' : 'en'

// Where each language's page lives.
export const localePaths = { en: '/', hu: '/hu/' }

// One piece of text in both languages; the page shows the one for its language.
// Every string in src/data/ goes through this, so a missing translation shows.
export const L = (en, hu) => (locale === 'hu' ? hu : en)
