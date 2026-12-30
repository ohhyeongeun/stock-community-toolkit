'use strict'

const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')

const htmlPath = path.join(__dirname, '..', 'index.html')
const html = fs.readFileSync(htmlPath, 'utf8')

assert.match(html, /^<!doctype html>/i, 'index.html must start with <!doctype html>')
assert.match(html, /<meta\s+charset="utf-8"/i, 'index.html must declare UTF-8 charset')
assert.match(html, /<title>[\s\S]*?<\/title>/i, 'index.html must define a <title>')

assert.doesNotMatch(
  html,
  /<(?:script|link|img)[^>]+(?:src|href)\s*=\s*["']https?:\/\//i,
  'Zero-CDN offline toolkit must not load external HTTP(S) scripts, stylesheets, or images'
)

const scripts = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)]
assert.equal(scripts.length, 1, 'Expected exactly one inline <script> block')
new vm.Script(scripts[0][2], { filename: 'index.html' })

console.log('PASS · HTML structure, zero-CDN offline policy, and inline JS syntax')
