import { h, shallowRef } from 'vue'

// A small router in place of vue-router, after the one in VortexDL. The site
// has one page, so it keeps only what that needs: a route table, push and
// replace through the History API, the back and forward buttons, and
// <router-view>.
//
// A route is { path, name, component }. Paths have no parameters. A path
// that matches no route renders nothing, as it did with vue-router.

export function createRouter({ routes }) {
  const byPath = new Map(routes.map((route) => [route.path, route]))

  // Where `to` (a path, with an optional query and #fragment) leads.
  function resolve(to) {
    const url = new URL(to, location.href)
    const path = url.pathname.replace(/(.)\/+$/, '$1').toLowerCase()
    return {
      name: byPath.get(path)?.name,
      path,
      fullPath: url.pathname + url.search + url.hash,
      record: byPath.get(path),
    }
  }

  const currentRoute = shallowRef(resolve(location.href))

  function navigate(to, replace) {
    const target = resolve(to)
    if (target.fullPath === currentRoute.value.fullPath) return
    if (replace) history.replaceState(null, '', target.fullPath)
    else history.pushState(null, '', target.fullPath)
    currentRoute.value = target
  }

  window.addEventListener('popstate', () => {
    currentRoute.value = resolve(location.href)
  })

  const RouterView = () => {
    const component = currentRoute.value.record?.component
    return component ? h(component) : null
  }

  return {
    currentRoute,
    resolve,
    push: (to) => navigate(to, false),
    replace: (to) => navigate(to, true),
    install(app) {
      app.component('RouterView', RouterView)
    },
  }
}
