'use strict'

// The blog is served from a subpath (`root` in _config.yml, e.g. /HatiaaBlog/).
// Posts and the theme config reference site assets with root-relative paths such
// as /images/... and /lib/..., which would otherwise resolve against the domain
// root. Prefix them with the configured root in every rendered HTML page.
hexo.extend.filter.register('after_render:html', html => {
  const root = hexo.config.root || '/'
  if (root === '/') return html
  return html.replace(/((?:src|href|data-src|data-lazy-src|content)=["']|url\(["']?)\/(images|lib)\//g, `$1${root}$2/`)
})
