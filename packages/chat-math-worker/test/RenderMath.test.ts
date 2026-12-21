// cspell:ignore katex mathml

import type { VirtualDomNode } from '@lvce-editor/virtual-dom-worker'
import { expect, test } from '@jest/globals'
import { renderMath } from '../src/parts/RenderMath/RenderMath.ts'

const nonBreakingSpace = '\u{A0}'

const getClassNames = (nodes: readonly VirtualDomNode[]): readonly string[] => {
  return nodes
    .filter((node): node is VirtualDomNode & { readonly className: string } => 'className' in node && typeof node.className === 'string')
    .map((node) => node.className)
}

const getTextNodes = (nodes: readonly VirtualDomNode[]): readonly string[] => {
  return nodes
    .filter((node): node is VirtualDomNode & { readonly text: string } => 'text' in node && typeof node.text === 'string')
    .map((node) => node.text)
}

test('renderMath renders inline expressions to virtual dom with a single root', () => {
  const result = renderMath('x^2 + y^2', false)

  expect(result).toBeDefined()
  expect(result?.rootChildCount).toBe(1)
  expect(getClassNames(result?.virtualDom ?? [])).toStrictEqual(expect.arrayContaining(['katex', 'katex-mathml', 'katex-html']))
  expect(getTextNodes(result?.virtualDom ?? [])).toContain('x^2 + y^2')
})

test('renderMath renders display expressions with katex-display output', () => {
  const expression = '\\frac{1}{2}'
  const result = renderMath(expression, true)

  expect(result).toBeDefined()
  expect(result?.rootChildCount).toBe(1)
  expect(getClassNames(result?.virtualDom ?? [])).toStrictEqual(expect.arrayContaining(['katex-display', 'katex', 'katex-mathml', 'katex-html']))
  expect(getTextNodes(result?.virtualDom ?? [])).toContain(expression)
})

test('renderMath renders text commands and preserves visible text', () => {
  const result = renderMath('\\text{hello world}', false)

  expect(result).toBeDefined()
  expect(getTextNodes(result?.virtualDom ?? []).map((text) => text.replaceAll(nonBreakingSpace, ' '))).toContain('hello world')
})

test('renderMath renders empty expressions', () => {
  const result = renderMath('', false)

  expect(result).toBeDefined()
  expect(result?.rootChildCount).toBe(1)
})

test('renderMath returns undefined for invalid latex', () => {
  const result = renderMath('\\frac{1', false)

  expect(result).toBeUndefined()
})
