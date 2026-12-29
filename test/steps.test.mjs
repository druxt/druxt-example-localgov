import { describe, expect, test } from '@jest/globals'
import { load } from './fixtures/source.mjs'

const { getters, mutations, state } = await load('store/steps.js')
const guide = { title: 'A guide', to: '/guide', steps: [{ to: '/one' }, { to: '/two' }] }

describe('the steps a reader marks', () => {
  test('are done, then not done, and the guide is followed', () => {
    const steps = state()
    expect(getters.next(steps)).toBe(-1)
    mutations.mark(steps, { guide, step: '/one' })
    expect(steps).toEqual({ guide, done: ['/one'] })
    expect(getters.next(steps)).toBe(1)
    mutations.mark(steps, { guide, step: '/one' })
    expect(steps.done).toEqual([])
    expect(getters.next(steps)).toBe(0)
  })

  test('are still done when the guide is not followed', () => {
    const steps = state()
    mutations.restore(steps, { guide, done: ['/one', '/two'] })
    expect(getters.next(steps)).toBe(-1)
    mutations.stop(steps)
    expect(steps).toEqual({ guide: null, done: ['/one', '/two'] })
  })
})
