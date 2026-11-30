'use strict';

const fs = require('node:fs');
const { chromium } = require('playwright');

const base = (process.env.PREVIEW_URL || '').replace(/\/+$/, '');
const pages = [
  {
    locale: 'fa',
    path: '/blog/fortigate-firewall-policy-design.html',
    lang: 'fa',
    dir: 'rtl',
    canonical: 'https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html',
    ctaHref: '/vintech/request.html',
    ctaLabel: 'درخواست پروژه / مشاوره',
    alternates: {
      'fa-IR': 'https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html',
      en: 'https://mowhmmdh.github.io/en-blog/fortigate-firewall-policy-design.html',
      'x-default': 'https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html'
    }
  },
  {
    locale: 'en',
    path: '/en-blog/fortigate-firewall-policy-design.html',
    lang: 'en',
    dir: 'ltr',
    canonical: 'https://mowhmmdh.github.io/en-blog/fortigate-firewall-policy-design.html',
    ctaHref: '/en-vintech/request.html',
    ctaLabel: 'Request a project review',
    alternates: {
      en: 'https://mowhmmdh.github.io/en-blog/fortigate-firewall-policy-design.html',
      'fa-IR': 'https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html',
      'x-default': 'https://mowhmmdh.github.io/blog/fortigate-firewall-policy-design.html'
    }
  }
];
const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 }
];

(async () => {
  if (!base) throw new Error('PREVIEW_URL is required.');
  fs.mkdirSync('qa-artifacts', { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage']
  });
  const results = [];
  const failures = [];

  try {
    for (const spec of pages) {
      for (const viewport of viewports) {
        const target = base + spec.path;
        const context = await browser.newContext({
          viewport: { width: viewport.width, height: viewport.height },
          deviceScaleFactor: 1,
          reducedMotion: 'reduce'
        });
        const page = await context.newPage();
        const pageErrors = [];
        const failedLocalRequests = [];
        const requestUrls = [];
        const requestPaths = [];

        page.on('pageerror', error => pageErrors.push(error.message));
        page.on('request', request => {
          requestUrls.push(request.url());
          try { requestPaths.push(new URL(request.url()).pathname); }
          catch (_) { requestPaths.push(request.url()); }
        });
        page.on('requestfailed', request => {
          if (request.url().startsWith(base + '/')) {
            failedLocalRequests.push({
              url: request.url(),
              error: request.failure()?.errorText || 'unknown'
            });
          }
        });

        try {
          const response = await page.goto(target, {
            waitUntil: 'networkidle',
            timeout: 60000
          });
          await page.evaluate(async () => {
            if (document.fonts && document.fonts.ready) await document.fonts.ready;
          });

          const netlifyCdpUrl = requestUrls.find(rawUrl => {
            try {
              const url = new URL(rawUrl);
              return url.hostname === 'app.netlify.com' &&
                url.pathname === '/cdp/' &&
                url.searchParams.has('deployID');
            } catch (_) {
              return false;
            }
          });
          const deployId = netlifyCdpUrl
            ? new URL(netlifyCdpUrl).searchParams.get('deployID')
            : null;

          const snapshot = await page.evaluate(() => {
            const ctas = Array.from(document.querySelectorAll('a.q-mobile-cta'));
            const cta = ctas[0] || null;
            const ctaStyle = cta ? getComputedStyle(cta) : null;
            const ctaRect = cta ? cta.getBoundingClientRect() : null;
            const footer = document.querySelector('footer.legal-footer-2026');
            const footerLine = footer?.querySelector(':scope > .q-footerline[aria-hidden="true"]');
            const canonical = document.querySelector('link[rel="canonical"]');
            const alternates = {};
            document.querySelectorAll('link[rel="alternate"][hreflang]').forEach(link => {
              alternates[link.getAttribute('hreflang')] = link.getAttribute('href');
            });
            const schemas = Array.from(
              document.querySelectorAll('script[type="application/ld+json"]')
            ).map(script => {
              try { return JSON.parse(script.textContent); }
              catch (_) { return null; }
            }).filter(Boolean);
            return {
              lang: document.documentElement.lang,
              dir: document.documentElement.dir,
              mainPresent: Boolean(document.querySelector('main#main-content')),
              h1Count: document.querySelectorAll('main#main-content h1').length,
              skipLink: document.querySelector('.skip-link')?.getAttribute('href') || null,
              canonical: canonical?.getAttribute('href') || null,
              alternates,
              schemaTypes: schemas.map(item => item['@type']),
              ctaCount: ctas.length,
              ctaDisplay: ctaStyle?.display || null,
              ctaVisible: Boolean(
                ctaStyle && ctaStyle.display !== 'none' &&
                ctaStyle.visibility !== 'hidden' && ctaRect &&
                ctaRect.width > 0 && ctaRect.height > 0
              ),
              ctaInBounds: Boolean(
                ctaRect && ctaRect.left >= 0 &&
                ctaRect.right <= window.innerWidth &&
                ctaRect.top >= 0 && ctaRect.bottom <= window.innerHeight
              ),
              ctaHref: cta?.getAttribute('href') || null,
              ctaLabel: cta?.textContent.trim() || '',
              ctaConversion: cta?.getAttribute('data-conversion') || null,
              footerLineCount: footer?.querySelectorAll('.q-footerline').length || 0,
              footerLineFirstChild: Boolean(footerLine && footer?.firstElementChild === footerLine),
              conversionSection: Boolean(document.querySelector('.seo-conversion-cta')),
              relatedSections: Boolean(
                document.querySelector('.auto-related') &&
                document.querySelector('.related-articles')
              ),
              scrollWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
              viewportWidth: window.innerWidth
            };
          });

          const ctaResponse = snapshot.ctaHref
            ? await page.request.get(new URL(snapshot.ctaHref, base).href)
            : null;
          const expectedCtaPreviewHref = spec.ctaHref.replace(/\.html$/, '');
          const ctaHrefMatches = snapshot.ctaHref === spec.ctaHref ||
            snapshot.ctaHref === expectedCtaPreviewHref;
          const checks = {
            http200: response?.status() === 200,
            localizedDirection: snapshot.lang === spec.lang && snapshot.dir === spec.dir,
            oneMainHeading: snapshot.mainPresent && snapshot.h1Count === 1,
            skipLink: snapshot.skipLink === '#main-content',
            canonical: snapshot.canonical === spec.canonical,
            reciprocalHreflang: Object.entries(spec.alternates).every(([lang, href]) =>
              snapshot.alternates[lang] === href
            ),
            articleAndBreadcrumbSchema:
              snapshot.schemaTypes.includes('Article') &&
              snapshot.schemaTypes.includes('BreadcrumbList'),
            oneStaticConversionCta: snapshot.ctaCount === 1 &&
              ctaHrefMatches &&
              snapshot.ctaLabel === spec.ctaLabel &&
              snapshot.ctaConversion === 'mobile_service_request' &&
              ctaResponse?.status() === 200,
            footerDecoration: snapshot.footerLineCount === 1 && snapshot.footerLineFirstChild,
            existingConversionAndRelatedContent:
              snapshot.conversionSection && snapshot.relatedSections,
            ctaResponsive: viewport.name === 'mobile'
              ? snapshot.ctaVisible && snapshot.ctaInBounds && snapshot.ctaDisplay === 'flex'
              : !snapshot.ctaVisible && snapshot.ctaDisplay === 'none',
            noHorizontalOverflow: snapshot.scrollWidth <= snapshot.viewportWidth + 1,
            noRedundantEnhancementRequest:
              !requestPaths.includes('/assets/site-final-quality-2026.js'),
            themeScriptStillRequested: requestPaths.includes('/assets/site-theme.js'),
            noPageErrors: pageErrors.length === 0,
            noFailedLocalRequests: failedLocalRequests.length === 0
          };

          for (const [name, passed] of Object.entries(checks)) {
            if (!passed) failures.push(spec.locale + '/' + viewport.name + ': ' + name);
          }

          await page.screenshot({
            path: 'qa-artifacts/fortigate-policy-' + spec.locale + '-' + viewport.name + '-viewport.png',
            fullPage: false,
            animations: 'disabled'
          });
          await page.screenshot({
            path: 'qa-artifacts/fortigate-policy-' + spec.locale + '-' + viewport.name + '-full.png',
            fullPage: true,
            animations: 'disabled'
          });
          results.push({
            locale: spec.locale,
            viewport,
            target,
            httpStatus: response?.status() ?? null,
            ctaRouteStatus: ctaResponse?.status() ?? null,
            checks,
            snapshot,
            pageErrors,
            failedLocalRequests,
            requestPaths,
            deployId
          });
        } finally {
          await context.close();
        }
      }
    }
  } finally {
    await browser.close();
  }

  const deployIds = Array.from(new Set(results.map(item => item.deployId).filter(Boolean)));
  if (deployIds.length > 1) {
    failures.push('Browser pages resolved different Netlify deploy IDs: ' + deployIds.join(', '));
  }
  const deployId = deployIds[0] || '';
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, 'netlify_deploy_id=' + deployId + '\n');
  }
  fs.writeFileSync(
    'qa-artifacts/browser-report.json',
    JSON.stringify({ base, deployId, results, failures }, null, 2)
  );
  console.log(JSON.stringify({ deployId, results, failures }, null, 2));
  if (failures.length) process.exit(1);
})().catch(error => {
  console.error(error);
  process.exit(1);
});
