import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://clashtizi.sbs'
const INDEXABLE = process.env.INDEXABLE !== 'false'

const VERIFICATION_META: [string, string | undefined][] = [
  ['google-site-verification', process.env.GSC_VERIFICATION],
  ['msvalidate.01', process.env.BING_VERIFICATION],
  ['baidu-site-verification', process.env.BAIDU_VERIFICATION],
  ['shenma-site-verification', process.env.SHENMA_VERIFICATION],
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'clash梯子',
  titleTemplate: ':title｜clash梯子',
  description:
    '查询Windows、macOS、Android、iPhone及路由器适用的Clash客户端，比较机场订阅条件、品牌套餐与设备限制，查看使用教程、故障排查和可追溯的研究资料。',
  cleanUrls: false,
  lastUpdated: false,
  ignoreDeadLinks: false,
  srcExclude: ['**/README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#006B50' }],
    ['meta', { property: 'og:site_name', content: 'clash梯子' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_URL}/images/og-cover.webp` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'clash梯子 RSS', href: '/rss.xml' }],
    ...VERIFICATION_META
      .filter(([, val]) => Boolean(val && val.trim()))
      .map(([name, val]) => ['meta', { name, content: val!.trim() }] as HeadConfig),
  ],
  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    const rel = pageData.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html')
    const is404 = pageData.relativePath === '404.md' || rel === '404.html'
    const isSearch = rel === 'search/' || rel.startsWith('search/')
    const canonicalPath = is404 ? '/404.html' : '/' + rel
    const canonical = `${SITE_URL}${canonicalPath}`

    if (!is404) {
      heads.push(['link', { rel: 'canonical', href: canonical }])
    }

    const robots = !INDEXABLE || is404 || isSearch || pageData.frontmatter?.noindex
      ? 'noindex, nofollow'
      : 'index, follow'
    heads.push(['meta', { name: 'robots', content: robots }])

    const pageTitle = pageData.frontmatter?.seoTitle || pageData.title || 'clash梯子'
    const pageDesc =
      pageData.frontmatter?.description ||
      pageData.description ||
      '查询各平台Clash客户端、订阅兼容性、机场品牌资料与故障排查指南。'
    heads.push(['meta', { property: 'og:title', content: pageTitle }])
    heads.push(['meta', { property: 'og:description', content: pageDesc }])
    heads.push(['meta', { property: 'og:url', content: canonical }])

    if (pageData.frontmatter?.jsonLd) {
      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(pageData.frontmatter.jsonLd),
      ])
    }
    return heads
  },
  transformPageData(pageData) {
    if (pageData.frontmatter?.seoTitle) {
      pageData.title = pageData.frontmatter.seoTitle
      pageData.titleTemplate = false
    }
  },
  markdown: {
    headers: { level: [2, 3] },
    anchor: { permalink: false },
    externalLinks: { target: '_blank', rel: 'noopener noreferrer' },
    config(md) {
      const origTableOpen = md.renderer.rules.table_open || ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      const origTableClose = md.renderer.rules.table_close || ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      md.renderer.rules.table_open = (tokens, idx, options, env, self) => {
        return '<div class="ct-table-wrap">' + origTableOpen(tokens, idx, options, env, self)
      }
      md.renderer.rules.table_close = (tokens, idx, options, env, self) => {
        return origTableClose(tokens, idx, options, env, self) + '</div>'
      }
      // Enforce affiliate rel attributes verbatim on any gsyvipaff.com link (never overwritten by externalLinks)
      const origLinkOpen = md.renderer.rules.link_open || ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const tok = tokens[idx]
        const href = tok.attrGet('href') || ''
        if (href.includes('gsyvipaff.com')) {
          tok.attrSet('target', '_blank')
          tok.attrSet('rel', 'nofollow sponsored noopener')
        }
        return origLinkOpen(tokens, idx, options, env, self)
      }
    },
  },
  themeConfig: {
    siteUrl: SITE_URL,
    indexable: INDEXABLE,
  },
  vite: {
    build: {
      chunkSizeWarningLimit: 700,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('data/brands/brands.json') || id.includes('data/plans/')) return 'data-brands'
            if (id.includes('data/compatibility/matrix.json')) return 'data-compat'
            if (id.includes('data/clients/clients.json')) return 'data-clients'
            if (id.includes('data/evidence/speedtests.json')) return 'data-evidence'
            if (id.includes('node_modules/vue')) return 'vendor-vue'
          },
        },
      },
    },
  },
})
