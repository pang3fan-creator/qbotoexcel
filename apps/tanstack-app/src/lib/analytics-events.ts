/**
 * The tracked events, declared once so a name or a property cannot drift between the
 * call site and the tracking plan (`docs/analytics/tracking-plan.md`).
 *
 * `track()` forwards only the properties listed for that event, so a caller cannot leak
 * a file name, a row count or an account id into analytics even by accident.
 */
export type SourceFormat = 'qbo' | 'ofx' | 'qfx' | 'qif' | 'csv'
export type OutputFormat = 'xlsx' | 'csv' | 'both' | 'qif' | 'pdf'
export type RowBand = '1-10' | '11-100' | '101-1000' | '1000+'
export type ConversionFailure = 'decode_error' | 'empty_result' | 'unknown'

export interface AnalyticsEventMap {
  page_view: { page_location: string; page_title: string }
  file_converted: { source_format: SourceFormat; output_format: OutputFormat; row_band: RowBand }
  conversion_failed: { reason: ConversionFailure }
  cta_clicked: { cta_location: string }
}

const ALLOWED_PROPS: { [E in keyof AnalyticsEventMap]: Array<keyof AnalyticsEventMap[E]> } = {
  page_view: ['page_location', 'page_title'],
  file_converted: ['source_format', 'output_format', 'row_band'],
  conversion_failed: ['reason'],
  cta_clicked: ['cta_location'],
}

type Sink = (event: string, props: Record<string, unknown>) => void

let sink: Sink | null = null

/**
 * Installed by the analytics component once its tags are live. While it is null —
 * no id configured, wrong host, consent not granted — every `track()` call is a no-op.
 */
export function setAnalyticsSink(next: Sink | null): void {
  sink = next
}

/** Record an event. Silently does nothing when analytics is not running. */
export function track<E extends keyof AnalyticsEventMap>(
  event: E,
  props: AnalyticsEventMap[E],
): void {
  if (!sink) return
  const payload: Record<string, unknown> = {}
  for (const key of ALLOWED_PROPS[event]) {
    const value = props[key]
    if (value !== undefined) payload[String(key)] = value
  }
  sink(event, payload)
}

/** Which of the three statement formats a file name belongs to. */
export function sourceFormatFromFileName(fileName: string): SourceFormat {
  const lower = fileName.toLowerCase()
  if (lower.endsWith('.ofx')) return 'ofx'
  if (lower.endsWith('.qfx')) return 'qfx'
  if (lower.endsWith('.qif')) return 'qif'
  if (lower.endsWith('.csv')) return 'csv'
  return 'qbo'
}

/**
 * Coarse size of the conversion, so reports can tell a small statement from a large one
 * without the exact count ever leaving the browser.
 */
export function rowBand(count: number): RowBand {
  if (count <= 10) return '1-10'
  if (count <= 100) return '11-100'
  if (count <= 1000) return '101-1000'
  return '1000+'
}
