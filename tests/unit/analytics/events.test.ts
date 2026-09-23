import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  rowBand,
  setAnalyticsSink,
  sourceFormatFromFileName,
  track,
} from '../../../apps/tanstack-app/src/lib/analytics-events'

describe('track', () => {
  const sent: Array<{ event: string; props: Record<string, unknown> }> = []

  beforeEach(() => {
    sent.length = 0
    setAnalyticsSink((event, props) => sent.push({ event, props }))
  })

  afterEach(() => setAnalyticsSink(null))

  it('sends nothing while no sink is installed', () => {
    setAnalyticsSink(null)
    track('file_converted', { source_format: 'qbo', output_format: 'xlsx', row_band: '1-10' })
    expect(sent).toHaveLength(0)
  })

  it('forwards exactly the properties declared for the event', () => {
    track('file_converted', { source_format: 'ofx', output_format: 'csv', row_band: '11-100' })
    expect(sent).toEqual([
      {
        event: 'file_converted',
        props: { source_format: 'ofx', output_format: 'csv', row_band: '11-100' },
      },
    ])
  })

  it('drops anything the event does not declare, so no file name can leak', () => {
    // Call sites are typed, so a leak could only arrive through a cast — which is
    // precisely what this guards against.
    track(
      'file_converted',
      {
        source_format: 'qbo',
        output_format: 'xlsx',
        row_band: '1-10',
        file_name: 'bank-statement.qbo',
        rows: 42,
      } as never,
    )
    expect(sent[0].props).toEqual({ source_format: 'qbo', output_format: 'xlsx', row_band: '1-10' })
    expect(JSON.stringify(sent[0].props)).not.toContain('bank-statement.qbo')
  })
})

describe('sourceFormatFromFileName', () => {
  it('classifies by extension, ignoring case', () => {
    expect(sourceFormatFromFileName('accounts.QBO')).toBe('qbo')
    expect(sourceFormatFromFileName('statement.ofx')).toBe('ofx')
    expect(sourceFormatFromFileName('export.QFX')).toBe('qfx')
    expect(sourceFormatFromFileName('unknown.txt')).toBe('qbo')
  })
})

describe('rowBand', () => {
  it('never carries the exact count', () => {
    expect(rowBand(1)).toBe('1-10')
    expect(rowBand(10)).toBe('1-10')
    expect(rowBand(11)).toBe('11-100')
    expect(rowBand(100)).toBe('11-100')
    expect(rowBand(101)).toBe('101-1000')
    expect(rowBand(1000)).toBe('101-1000')
    expect(rowBand(1001)).toBe('1000+')
  })
})
