import { describe, expect, it, vi } from 'vitest'
import { createOnceLoader } from '@/lib/load-once'

/**
 * The header calls `start` on every pointerenter, focus and touchstart, so these two
 * properties are what stand between a visited control and a second fetch — or between one
 * failed fetch and a control that never works again.
 */
describe('createOnceLoader', () => {
  it('starts the load once and reports nothing to do afterwards', async () => {
    const load = vi.fn(() => Promise.resolve('menu'))
    const loader = createOnceLoader(load)

    const first = loader.start()
    expect(loader.start()).toBeNull()
    await expect(first).resolves.toBe('menu')

    expect(load).toHaveBeenCalledTimes(1)
    // The module is already there; a later intent must not fetch it again.
    expect(loader.start()).toBeNull()
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('does not start a second fetch while the first is still in flight', () => {
    let resolveIt: (value: string) => void = () => {}
    const load = vi.fn(() => new Promise<string>((resolve) => { resolveIt = resolve }))
    const loader = createOnceLoader(load)

    loader.start()
    loader.start()
    loader.start()

    expect(load).toHaveBeenCalledTimes(1)
    resolveIt('menu')
  })

  it('allows a retry after a failure', async () => {
    const load = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValueOnce('menu')
    const loader = createOnceLoader(load)

    await expect(loader.start()).rejects.toThrow('offline')

    // The slot was released, so the next intent tries again instead of giving up.
    await expect(loader.start()).resolves.toBe('menu')
    expect(load).toHaveBeenCalledTimes(2)
  })
})
