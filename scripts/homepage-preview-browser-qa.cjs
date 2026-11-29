'use strict';

const fs = require('node:fs');
const { chromium } = require('playwright');

const previewUrl = process.env.PREVIEW_URL || 'https://deploy-preview-27--mowhmmdh.netlify.app';
const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 }
];

async function inspectLightTheme(page) {
  return page.evaluate(() => {
    const parseRgb = value => {
      const match = /^rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)/i.exec(value || '');
      return match ? match.slice(1, 4).map(Number) : null;
    };
    const luminance = value => {
      const channels = parseRgb(value);
      if (!channels) return null;
      const linear = channels.map(channel => {
        const normalized = channel / 255;
        return normalized <= 0.04045
          ? normalized / 12.92
          : Math.pow((normalized + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
    };
    const contrast = (foreground, background) => {
      const first = luminance(foreground);
      const second = luminance(background);
      if (first === null || second === null) return null;
      return (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    };
    const bodyBackground = getComputedStyle(document.body).backgroundColor;
    const sample = (selector, backgrounds) => {
      const element = document.querySelector(selector);
      const foreground = element ? getComputedStyle(element).color : null;
      const ratios = backgrounds.map(background => ({
        background,
        ratio: foreground ? contrast(foreground, background) : null
      }));
      const validRatios = ratios.map(item => item.ratio).filter(Number.isFinite);
      return {
        selector,
        found: !!element,
        foreground,
        ratios,
        minContrast: validRatios.length === ratios.length && ratios.length
          ? Math.min(...validRatios)
          : null
      };
    };
    return {
      bodyBackground,
      bodyColor: getComputedStyle(document.body).color,
      samples: [
        sample('.mh-lead strong', [bodyBackground]),
        sample('.mh-core b', ['rgb(255, 255, 255)', 'rgb(228, 238, 248)']),
        sample('.legal-footer-2026 a', ['rgb(255, 255, 255)', bodyBackground])
      ]
    };
  });
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const results = [];

  try {
    for (const spec of viewports) {
      const page = await browser.newPage({
        viewport: { width: spec.width, height: spec.height },
        reducedMotion: 'reduce'
      });
      const pageErrors = [];
      const requestedPaths = [];
      const requestUrls = [];
      page.on('request', request => {
        const requestUrl = request.url();
        requestUrls.push(requestUrl);
        try { requestedPaths.push(new URL(requestUrl).pathname); }
        catch (_) { requestedPaths.push(requestUrl); }
      });
      page.on('pageerror', error => pageErrors.push(error.message));

      const response = await page.goto(previewUrl, {
        waitUntil: 'networkidle',
        timeout: 60000
      });
      if (!response || !response.ok()) {
        throw new Error('Preview did not return HTTP success for ' + spec.name);
      }

      await page.evaluate(async () => {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
      });

      const netlifyCdpUrl = [
        ...page.frames().map(frame => frame.url()),
        ...requestUrls
      ].find(rawUrl => {
        try {
          const url = new URL(rawUrl);
          return url.hostname === 'app.netlify.com' &&
            url.pathname === '/cdp/' && url.searchParams.has('deployID');
        } catch (_) {
          return false;
        }
      });
      const netlifyDeployId = netlifyCdpUrl
        ? new URL(netlifyCdpUrl).searchParams.get('deployID')
        : null;

      const snapshot = await page.evaluate(netlifyDeployId => {
        const rect = selector => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const box = element.getBoundingClientRect();
          return {
            x: Math.round(box.x),
            y: Math.round(box.y),
            width: Math.round(box.width),
            height: Math.round(box.height)
          };
        };
        const header = document.querySelector('.mh-header');
        const profile = document.querySelector('img[src="/images/profile.webp"]');
        const brand = document.querySelector('.mh-brand');
        const links = document.querySelector('.mh-nav-links');
        const navLinksStyle = links ? getComputedStyle(links) : null;
        const request = document.querySelector('a[href="/vintech/request.html"],a[href="/vintech/request"]');
        const mobileCta = document.querySelector('.q-mobile-cta');
        const mobileCtaStyle = mobileCta ? getComputedStyle(mobileCta) : null;
        const footerLine = document.querySelector('.mh-footer > .q-footerline[aria-hidden="true"]');
        const scrollWidth = Math.max(
          document.documentElement.scrollWidth,
          document.body.scrollWidth
        );
        const overflowCandidates = Array.from(document.querySelectorAll('body *'))
          .map(element => {
            const box = element.getBoundingClientRect();
            const style = getComputedStyle(element);
            return {
              tag: element.tagName.toLowerCase(),
              id: element.id || '',
              className: typeof element.className === 'string' ? element.className : '',
              left: Math.round(box.left),
              right: Math.round(box.right),
              width: Math.round(box.width),
              scrollWidth: element.scrollWidth,
              position: style.position,
              overflowX: style.overflowX,
              whiteSpace: style.whiteSpace,
              cssWidth: style.width,
              minWidth: style.minWidth,
              maxWidth: style.maxWidth,
              transform: style.transform
            };
          })
          .filter(item => item.width > 0 && (item.right > window.innerWidth + 1 || item.left < -1))
          .sort((a, b) => Math.max(b.right - window.innerWidth, -b.left) - Math.max(a.right - window.innerWidth, -a.left))
          .slice(0, 20);
        return {
          lang: document.documentElement.lang,
          dir: document.documentElement.dir,
          netlifyDeployId,
          viewportWidth: window.innerWidth,
          scrollWidth,
          horizontalOverflow: scrollWidth > window.innerWidth + 1,
          overflowCandidates,
          headerPosition: header ? getComputedStyle(header).position : null,
          heroVisible: !!rect('.mh-hero'),
          heroVisualVisible: !!rect('.mh-hero-visual'),
          conversionLinkPresent: !!request,
          mobileCta: rect('.q-mobile-cta'),
          mobileCtaDisplay: mobileCtaStyle ? mobileCtaStyle.display : null,
          mobileCtaHref: mobileCta ? mobileCta.getAttribute('href') : null,
          mobileCtaConversion: mobileCta ? mobileCta.getAttribute('data-conversion') : null,
          mobileCtaLabel: mobileCta ? mobileCta.textContent.trim() : '',
          footerLineCount: document.querySelectorAll('.mh-footer > .q-footerline[aria-hidden="true"]').length,
          footerLineIsFirstChild: !!footerLine && footerLine.parentElement.firstElementChild === footerLine,
          profileLazy: !!profile && profile.getAttribute('loading') === 'lazy',
          navLinkCount: links ? links.querySelectorAll('a').length : 0,
          navLinksRect: rect('.mh-nav-links'),
          navLinksStyle: navLinksStyle ? {
            display: navLinksStyle.display,
            visibility: navLinksStyle.visibility,
            opacity: navLinksStyle.opacity,
            maxHeight: navLinksStyle.maxHeight,
            pointerEvents: navLinksStyle.pointerEvents,
            position: navLinksStyle.position,
            transform: navLinksStyle.transform
          } : null,
          brandLabel: brand ? (brand.getAttribute('aria-label') || brand.textContent).trim() : '',
          headerRect: rect('.mh-header'),
          heroRect: rect('.mh-hero'),
          heroVisualRect: rect('.mh-hero-visual')
        };
      }, netlifyDeployId);

      if (snapshot.lang !== 'fa' || snapshot.dir !== 'rtl') {
        throw new Error(spec.name + ': Persian RTL document contract failed: ' + JSON.stringify(snapshot));
      }
      if (snapshot.horizontalOverflow) {
        throw new Error(spec.name + ': horizontal overflow detected: ' + JSON.stringify(snapshot));
      }
      if (snapshot.headerPosition !== 'sticky') {
        throw new Error(spec.name + ': homepage header is not sticky: ' + snapshot.headerPosition);
      }
      if (snapshot.footerLineCount !== 1 || !snapshot.footerLineIsFirstChild) {
        throw new Error(spec.name + ': static footer divider contract failed: ' + JSON.stringify(snapshot));
      }
      if (requestedPaths.includes('/assets/site-final-quality-2026.js')) {
        throw new Error(spec.name + ': redundant shared enhancement script was requested.');
      }
      if (!['/vintech/request.html', '/vintech/request'].includes(snapshot.mobileCtaHref) ||
          snapshot.mobileCtaConversion !== 'mobile_service_request' ||
          snapshot.mobileCtaLabel !== 'درخواست پروژه / مشاوره') {
        throw new Error(spec.name + ': static mobile conversion contract failed: ' + JSON.stringify(snapshot));
      }
      if (spec.name === 'mobile') {
        if (snapshot.mobileCtaDisplay !== 'flex' || !snapshot.mobileCta ||
            snapshot.mobileCta.width < 300 ||
            snapshot.mobileCta.y + snapshot.mobileCta.height > spec.height + 1) {
          throw new Error('mobile: static CTA is not visible and in-bounds: ' + JSON.stringify(snapshot));
        }
      } else if (snapshot.mobileCtaDisplay !== 'none') {
        throw new Error('desktop: mobile CTA should be hidden: ' + JSON.stringify(snapshot));
      }
      if (!snapshot.heroVisible || !snapshot.heroVisualVisible) {
        throw new Error(spec.name + ': hero content is not visible.');
      }
      if (!snapshot.conversionLinkPresent || !snapshot.profileLazy || snapshot.navLinkCount < 8) {
        throw new Error(spec.name + ': key homepage content contract failed: ' + JSON.stringify(snapshot));
      }
      if (!snapshot.navLinksRect || snapshot.navLinksRect.height < 1 ||
          snapshot.navLinksStyle.opacity === '0' ||
          snapshot.navLinksStyle.visibility === 'hidden' ||
          snapshot.navLinksStyle.pointerEvents === 'none' ||
          snapshot.navLinksStyle.position !== 'static' ||
          snapshot.navLinksStyle.transform !== 'none') {
        throw new Error(spec.name + ': navigation links are present in DOM but visually unavailable: ' + JSON.stringify(snapshot));
      }
      if (spec.name === 'mobile' && snapshot.navLinksRect.height > 120) {
        throw new Error('mobile: navigation row is too tall for the compact layout: ' + JSON.stringify(snapshot.navLinksRect));
      }
      if (!snapshot.brandLabel.includes('MH') || !snapshot.brandLabel.includes('VinTech')) {
        throw new Error(spec.name + ': accessible brand label is incomplete.');
      }

      const themeToggle = page.locator('.theme-toggle');
      if (await themeToggle.count() !== 1) {
        throw new Error(spec.name + ': expected one theme toggle.');
      }
      await themeToggle.click();
      const lightEnabled = await page.evaluate(() => document.documentElement.classList.contains('theme-light'));
      if (!lightEnabled) throw new Error(spec.name + ': light theme did not activate.');

      const lightThemeAudit = await inspectLightTheme(page);
      if (lightThemeAudit.bodyBackground !== 'rgb(244, 247, 251)') {
        throw new Error(spec.name + ': light page surface did not apply: ' + JSON.stringify(lightThemeAudit));
      }
      const contrastFailures = lightThemeAudit.samples.filter(sample =>
        !sample.found || !Number.isFinite(sample.minContrast) || sample.minContrast < 4.5
      );
      if (contrastFailures.length) {
        throw new Error(spec.name + ': light-theme WCAG AA contrast regression: ' + JSON.stringify(contrastFailures));
      }
      await page.screenshot({
        path: 'qa-artifacts/homepage-' + spec.name + '-light.png',
        fullPage: true,
        animations: 'disabled'
      });

      await themeToggle.click();
      const lightStillEnabled = await page.evaluate(() => document.documentElement.classList.contains('theme-light'));
      if (lightStillEnabled) throw new Error(spec.name + ': dark theme did not restore.');

      if (pageErrors.length) {
        throw new Error(spec.name + ': uncaught browser errors: ' + pageErrors.join(' | '));
      }

      await page.screenshot({
        path: 'qa-artifacts/homepage-' + spec.name + '.png',
        fullPage: true,
        animations: 'disabled'
      });
      results.push({ viewport: spec.name, ...snapshot, lightThemeAudit, pageErrors });
      await page.close();
    }

    const deployIds = Array.from(new Set(results.map(result => result.netlifyDeployId).filter(Boolean)));
    if (deployIds.length > 1) {
      throw new Error('Desktop and mobile previews resolved different Netlify deploy IDs: ' + deployIds.join(', '));
    }
    const netlifyDeployId = deployIds[0] || '';
    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT, 'netlify_deploy_id=' + netlifyDeployId + '\n');
    }
    process.stdout.write(JSON.stringify({ previewUrl, netlifyDeployId, results }, null, 2) + '\n');
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exit(1);
});
