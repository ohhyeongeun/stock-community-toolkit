'use strict'

const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const HTML_PATH = path.join(__dirname, '..', 'index.html')
const rawScript = fs.readFileSync(HTML_PATH, 'utf8').split('<script>')[1].split('</script>')[0].trim()

function unwrapIife(script) {
  const startMatch = script.match(/^\(function\s*\(\)\s*\{/)
  const endMatch = script.match(/syncAll\(\);\s*\}\)\(\);$/)
  assert.ok(startMatch && endMatch, 'Unexpected script wrapper in index.html')
  return script.slice(startMatch[0].length, script.length - endMatch[0].length)
}

function makeStubElement() {
  const classes = new Set()
  return {
    value: '',
    checked: false,
    disabled: false,
    hidden: false,
    textContent: '',
    innerHTML: '',
    style: {},
    dataset: {},
    className: '',
    width: 1080,
    height: 600,
    classList: {
      add: (...c) => c.forEach((x) => classes.add(x)),
      remove: (...c) => c.forEach((x) => classes.delete(x)),
      toggle: (c, force) => (force === undefined ? (classes.has(c) ? classes.delete(c) : classes.add(c)) : force ? classes.add(c) : classes.delete(c)),
      contains: (c) => classes.has(c),
    },
    addEventListener() {},
    setAttribute() {},
    getAttribute() {
      return null
    },
    querySelector: () => makeStubElement(),
    querySelectorAll: () => [],
    closest: () => null,
    appendChild() {},
    replaceChildren() {},
    remove() {},
    click() {},
    focus() {},
    select() {},
    getContext: () => ({
      fillRect() {},
      strokeRect() {},
      fillText() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      arcTo() {},
      closePath() {},
      fill() {},
      stroke() {},
      roundRect() {},
      createLinearGradient: () => ({ addColorStop() {} }),
      measureText: () => ({ width: 50 }),
    }),
    toDataURL: () => 'data:image/png;base64,',
  }
}

function createHarness() {
  const store = new Map()
  const elements = new Map()
  const getEl = (id) => {
    if (!elements.has(id)) elements.set(id, makeStubElement())
    return elements.get(id)
  }

  const sandbox = {
    window: {
      matchMedia: () => ({ matches: false }),
      addEventListener() {},
    },
    navigator: {},
    document: {
      documentElement: makeStubElement(),
      body: makeStubElement(),
      getElementById: getEl,
      querySelector: () => makeStubElement(),
      querySelectorAll: () => [],
      createElement: makeStubElement,
      addEventListener() {},
    },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k),
    },
    Date,
    Math,
    JSON,
    Intl,
    Array,
    Object,
    Number,
    String,
    Boolean,
    Error,
    RegExp,
    isFinite,
    isNaN,
    parseFloat,
    parseInt,
    setTimeout: () => 0,
    clearTimeout() {},
    console,
  }

  const ctx = vm.createContext(sandbox)
  const body = unwrapIife(rawScript)
  const bridge = `
    ;({
      STORAGE_KEY,
      DEFAULT_STATE,
      KR_PRESETS,
      US_PRESETS,
      state,
      el,
      n,
      fmtMoney,
      fmtPrice,
      fmtQty,
      fmtPct,
      heatColor,
      calcAvg,
      calcTax,
      calcFx,
      calcRisk,
      loadState,
      saveState,
    })
  `
  return { app: vm.runInContext(`${body}\n${bridge}`, ctx, { filename: 'index.html' }), elements, store }
}

describe('Stock Community Toolkit core logic', () => {
  it('parses numbers safely with n() and formats money/percent values', () => {
    const { app } = createHarness()
    assert.equal(app.n('12345.5'), 12345.5)
    assert.equal(app.n('not-a-number', 42), 42)
    assert.equal(app.n('', 0), 0)
    assert.equal(app.fmtPct(12.345, true, 2), '+12.35%')
    assert.equal(app.fmtPct(-3.5, true, 2), '-3.50%')
    assert.ok(app.fmtMoney(150000, 'KRW').includes('150,000'))
    assert.ok(app.fmtMoney(125.5, 'USD').includes('$125.50'))
  })

  it('defines expected KR and US market fee/tax presets', () => {
    const { app } = createHarness()
    assert.ok(Array.isArray(app.KR_PRESETS) && app.KR_PRESETS.length >= 4)
    assert.ok(Array.isArray(app.US_PRESETS) && app.US_PRESETS.length >= 1)
    assert.ok(app.KR_PRESETS.some((p) => String(p.label || p.name || '').includes('코스피')))
  })

  it('computes averaging-down weighted average price and breakeven rate accurately', () => {
    const { app } = createHarness()
    app.state.avg = {
      currency: 'KRW',
      initPrice: 10000,
      initQty: 10,
      currentPrice: 8000,
      rows: [{ price: 8000, qty: 10 }],
    }
    app.calcAvg()
    assert.ok(app.el('avgNewPrice').textContent.includes('9,000'))
    assert.ok(app.el('avgBreakevenPct').textContent.includes('+12.50%'))
  })

  it('computes FX combined return heatmap and risk:reward metrics without throwing', () => {
    const { app } = createHarness()
    app.calcTax()
    app.calcFx()
    app.calcRisk()
    assert.ok(app.el('fxHeatmap').innerHTML.length > 0)
    assert.ok(app.el('riskRecQty').textContent.length > 0)
  })

  it('saves and reloads state from localStorage with fallback on corrupted JSON', () => {
    const { app, store } = createHarness()
    app.state.theme = 'dark'
    app.saveState()
    assert.equal(app.loadState().theme, 'dark')

    store.set(app.STORAGE_KEY, '{corrupted-json')
    assert.equal(app.loadState().theme, app.DEFAULT_STATE.theme)
  })
})
