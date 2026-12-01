import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { describe, it } from 'node:test'
import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import type { IIconElement } from '../../dist/esm/base.js'
import { IconBase } from '../../dist/esm/base.js'
import {
  AiAssistantMultiIcon,
  HomeIcon,
  ShapeBentUpArrowIcon,
  ShapeCloudIcon,
} from '../../dist/esm/index.js'

describe('IconBase runtime color channels', () => {
  it('replaces colorChannel1 stroke attributes', () => {
    const icon: IIconElement = {
      tag: 'svg',
      attrs: {
        height: '1em',
        viewBox: '0 0 16 16',
        width: '1em',
        xmlns: 'http://www.w3.org/2000/svg',
      },
      children: [
        {
          tag: 'circle',
          attrs: {
            cx: 8,
            cy: 8,
            fill: 'none',
            r: 5.1,
            stroke: 'colorChannel1',
            strokeWidth: 1.8,
          },
          children: [],
        },
      ],
    }

    const html = renderToStaticMarkup(
      createElement(IconBase, {
        extend: { colorChannel1: '#ff00aa' },
        icon,
        id: 'shape-stroke-color-double-icon',
        ref: null,
      }),
    )

    assert.match(html, /stroke="#ff00aa"/)
    assert.doesNotMatch(html, /stroke="colorChannel1"/)
  })
})

describe('IconBase SVG fragment IDs and React compatibility', () => {
  it('exposes IconBase via forwardRef for React 16-18 ref forwarding', () => {
    assert.equal(
      (IconBase as unknown as { $$typeof?: symbol }).$$typeof,
      Symbol.for('react.forward_ref'),
    )
  })

  it('keeps gradient, mask and clip-path references scoped and deterministic with native useId', () => {
    for (const Icon of [AiAssistantMultiIcon, ShapeBentUpArrowIcon, ShapeCloudIcon]) {
      const renderPair = () =>
        renderToStaticMarkup(createElement(Fragment, null, createElement(Icon), createElement(Icon)))

      const html = renderPair()
      assert.equal(html, renderPair())
      assert.doesNotMatch(html, /data-univer-icon-id=/)

      const instances = [...html.matchAll(/<svg\b[^>]*>(.*?)<\/svg>/gs)]
      assert.equal(instances.length, 2)

      const ids = new Set<string>()
      for (const [, svg] of instances) {
        const reference = svg.match(/url\(#([^)]+)\)/)?.[1]
        assert.ok(reference)
        assert.ok(svg.includes(`id="${reference}"`))
        assert.ok(!ids.has(reference))
        ids.add(reference)
      }
    }
  })

  it('rewrites href references in defIds and leaves plain icons untouched', () => {
    const plainHtml = renderToStaticMarkup(createElement(HomeIcon))
    assert.doesNotMatch(plainHtml, /data-univer-icon-id=/)
    assert.doesNotMatch(plainHtml, /\bid=/)

    const icon: IIconElement = {
      tag: 'svg',
      attrs: { viewBox: '0 0 16 16' },
      defIds: ['dot'],
      children: [
        {
          tag: 'defs',
          attrs: {},
          children: [{ tag: 'circle', attrs: { cx: 8, cy: 8, id: 'dot', r: 4 } }],
        },
        { tag: 'use', attrs: { href: '#dot' } },
        { tag: 'path', attrs: { fill: 'url(#external)' } },
      ],
    }

    const html = renderToStaticMarkup(createElement(IconBase, { icon, id: 'use-sample' }))
    const idMatch = html.match(/id="(dot[^"]+)"/)
    assert.ok(idMatch)
    assert.ok(html.includes(`href="#${idMatch[1]}"`))
    assert.ok(html.includes('fill="url(#external)"'))
  })

  it('supports hosts without React.useId with lazy prefix initialization', () => {
    const require = createRequire(import.meta.url)
    const Module = require('node:module') as Record<
      string,
      (request: string, parent: unknown, isMain: boolean) => unknown
    >
    const reactActual = require('react') as Record<string, unknown>
    const legacyReact = Object.assign(Object.create(null), reactActual, { useId: undefined })
    const cjsBasePath = require.resolve('../../dist/cjs/base.cjs')
    const loadKey = '_load'

    delete require.cache[cjsBasePath]

    const originalLoad = Module[loadKey]
    const originalRandom = Math.random
    let randomCalls = 0

    Math.random = () => {
      randomCalls += 1
      return 0.123456789
    }
    Module[loadKey] = function (request: string, parent: unknown, isMain: boolean) {
      if (request === 'react') {
        return legacyReact
      }
      return originalLoad.call(this, request, parent, isMain)
    }

    try {
      const legacyBase = require(cjsBasePath) as { IconBase: typeof IconBase }
      // Importing the module must not touch Math.random() at top level.
      assert.equal(randomCalls, 0)

      const plainIcon: IIconElement = {
        tag: 'svg',
        attrs: { viewBox: '0 0 16 16' },
        defIds: [],
        children: [{ tag: 'path', attrs: { d: 'M0 0h16v16H0z' } }],
      }
      const plainHtml = renderToStaticMarkup(
        createElement(legacyBase.IconBase, { icon: plainIcon, id: 'plain' }),
      )
      assert.equal(randomCalls, 0)
      assert.doesNotMatch(plainHtml, /data-univer-icon-id=/)

      const gradientIcon: IIconElement = {
        tag: 'svg',
        attrs: { viewBox: '0 0 16 16' },
        defIds: ['paint'],
        children: [
          {
            tag: 'defs',
            attrs: {},
            children: [{ tag: 'linearGradient', attrs: { id: 'paint' } }],
          },
          { tag: 'path', attrs: { fill: 'url(#paint)' } },
        ],
      }

      const html = renderToStaticMarkup(
        createElement(
          Fragment,
          null,
          createElement(legacyBase.IconBase, { icon: gradientIcon, id: 'grad' }),
          createElement(legacyBase.IconBase, { icon: gradientIcon, id: 'grad' }),
        ),
      )

      assert.equal(randomCalls, 1)
      const instances = [...html.matchAll(/<svg\b([^>]*)>(.*?)<\/svg>/gs)]
      assert.equal(instances.length, 2)

      const suffixes = new Set<string>()
      for (const [, rootAttrs, body] of instances) {
        const suffix = rootAttrs.match(/data-univer-icon-id="([^"]+)"/)?.[1]
        assert.ok(suffix)
        assert.ok(!suffixes.has(suffix))
        suffixes.add(suffix)
        assert.ok(body.includes(`id="paint${suffix}"`))
        assert.ok(body.includes(`fill="url(#paint${suffix})"`))
      }
    } finally {
      Module[loadKey] = originalLoad
      Math.random = originalRandom
      delete require.cache[cjsBasePath]
    }
  })
})
