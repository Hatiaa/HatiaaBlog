'use strict'

hexo.extend.filter.register('after_render:html', html => {
  return html
    .replace(
      /https:\/\/cdn\.bootcss\.com\/KaTeX\/0\.11\.1\/katex\.min\.css/g,
      '/lib/katex/katex.min.css'
    )
    .replace(/<link rel="preconnect"\/>/g, '')
})
