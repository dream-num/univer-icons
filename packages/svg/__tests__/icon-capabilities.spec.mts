import assert from 'node:assert/strict'
import { globSync, readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { getPreserveStrokeWidthSupport } from '../icon-capabilities.mts'

function readSingleIcon(name: string) {
  return readFileSync(new URL(`../single/${name}.svg`, import.meta.url), 'utf8')
}

it('uses opaque paints and restricts single and double icons to theme colors', () => {
  const paintPattern = /\b(?:fill|stroke|color)\s*(?:=\s*["']|:)\s*([^"';}]+)/gi
  for (const group of ['single', 'double', 'other']) {
    const folder = new URL(`../${group}/`, import.meta.url)
    for (const name of globSync('*.svg', { cwd: folder })) {
      const svg = readFileSync(new URL(name, folder), 'utf8')
      assert.doesNotMatch(svg, /\bopacity\s*[:=]/i, name)
      for (const [, paint] of svg.matchAll(paintPattern)) {
        if (group === 'other') {
          const alpha = /^(?:transparent|rgba\(|hsla\(|#[\da-f]{4}\b|#[\da-f]{8}\b)|\([^)]*\//i
          assert.doesNotMatch(paint, alpha, name)
        } else {
          assert.match(paint.trim(), /^(?:none|black|#000|#000000|#E5E5E5)$/, name)
        }
      }
    }
  }
})

describe('getPreserveStrokeWidthSupport', () => {
  it('preserves the strokes of common toolbar actions when enlarged', () => {
    const toolbarIcons = [
      'search',
      'zoom-in',
      'zoom-out',
      'arrow-up',
      'arrow-down',
      'arrow-left',
      'arrow-right',
      'arrow-tilt-up',
      'arrow-tilt-down',
      'undo',
      'redo',
      'close',
      'check-mark',
      'increase',
      'reduce',
      'more-up',
      'more-down',
      'more-left',
      'more-right',
      'delete',
      'home',
      'table',
      'add-note',
      'folder',
      'grid',
      'grid-outline',
      'show-toolbar',
      'calendar',
      'shape-merge',
      'shape-union',
      'shape-combine',
      'shape-fragment',
      'shape-intersect',
      'shape-subtract',
    ]

    for (const name of toolbarIcons) {
      assert.equal(getPreserveStrokeWidthSupport(readSingleIcon(`${name}-icon`)), 'full', name)
    }
  })

  it('supports icons that combine compatible strokes with filled artwork', () => {
    assert.equal(getPreserveStrokeWidthSupport(readSingleIcon('smile-icon')), 'full')
  })

  it('supports clipped stroke artwork', () => {
    assert.equal(getPreserveStrokeWidthSupport(readSingleIcon('on-line-icon')), 'full')
  })

  it('reports none when an icon has no visible strokes', () => {
    assert.equal(
      getPreserveStrokeWidthSupport('<svg><path fill="black" d="M0 0H16V16H0Z"/></svg>'),
      'none',
    )
  })

  it('reports partial support when a visible stroke uses an unsupported effect', () => {
    assert.equal(
      getPreserveStrokeWidthSupport(
        '<svg><path d="M0 0H16" stroke="black"/><path d="M0 4H16" stroke="black" filter="url(#blur)"/></svg>',
      ),
      'partial',
    )
  })
})
