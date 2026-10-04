import { useEffect, useRef, useState } from 'react'
import { UploadCloud } from 'lucide-react'
import { cn } from '@libs/ui/utils/cn'

/**
 * The converter card's drop zone, shared by every tool page (the statement converter on the
 * home and format pages, and the CSV-to-QIF tool) so the drag behavior never drifts between
 * them.
 *
 * What it adds on top of click-to-browse:
 *  - Drag feedback on the zone: while a file drag sits anywhere over the box it flips to a
 *    solid primary border and swaps its hint for the active label, so the drop reads as
 *    caught before the release.
 *  - A whole-page catch: with a file drag anywhere in the page an overlay appears, the file
 *    can be released anywhere, and the browser's default "open the file" is prevented for
 *    drags that would otherwise land on the document itself.
 *
 * The single catch lives at window level, so a drop that lands on the box and one that lands
 * on the page behave identically; the box's own drop only clears its highlight. A drop that
 * some other handler already delivered (it called preventDefault first) is not caught twice.
 *
 * Rules this component keeps: every string arrives via `labels` (no hardcoded copy), and no
 * Node API — it runs in the browser tab.
 */

export interface ToolDropzoneLabels {
  /** The resting hint: "Drag and drop your .qbo file here, or click to browse". */
  dropzone: string
  /** The support line under it ("processed locally..."). */
  fileHint: string
  /** Shown only while a file drag sits on the box: "Release the file to convert it". */
  dropzoneActive: string
  /** Shown on the full-page overlay the whole time a file drag is in the window. */
  dropzoneOverlay: string
}

interface ToolDropzoneProps {
  labels: ToolDropzoneLabels
  /** The `accept` attribute for the hidden input; omit to allow any file. */
  accept?: string
  className?: string
  onFile: (file: File | undefined) => void
}

const dragHasFiles = (event: DragEvent): boolean =>
  Array.from(event.dataTransfer?.types ?? []).includes('Files')

export function ToolDropzone({ labels, accept, className, onFile }: ToolDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const onFileRef = useRef(onFile)
  onFileRef.current = onFile
  // One drag gesture crosses many element boundaries; counting document enter/leave pairs
  // keeps the overlay from flickering between children.
  const dragDepth = useRef(0)
  const [boxActive, setBoxActive] = useState(false)
  const [windowDrag, setWindowDrag] = useState(false)

  useEffect(() => {
    const onDragEnter = (event: DragEvent): void => {
      if (!dragHasFiles(event)) return
      dragDepth.current += 1
      setWindowDrag(true)
    }
    // Required so a release anywhere in the page is a legal drop rather than browser
    // navigation to the file.
    const onDragOver = (event: DragEvent): void => {
      if (dragHasFiles(event)) event.preventDefault()
    }
    const onDragLeave = (event: DragEvent): void => {
      if (!dragHasFiles(event)) return
      if (--dragDepth.current <= 0) { dragDepth.current = 0; setWindowDrag(false) }
    }
    const onDrop = (event: DragEvent): void => {
      if (!dragHasFiles(event)) return
      const alreadyDelivered = event.defaultPrevented
      event.preventDefault()
      dragDepth.current = 0
      setWindowDrag(false)
      if (alreadyDelivered) return
      onFileRef.current(event.dataTransfer?.files?.[0])
    }
    // Two escape hatches for a gesture that never produces a drop: a drag cancelled outside
    // the window (no leave event fires, the counter would leak and stick the next overlay on)
    // resets on the window losing focus, and a source drag cancelled mid-page resets on dragend.
    const cancel = (): void => { dragDepth.current = 0; setWindowDrag(false) }
    window.addEventListener('dragenter', onDragEnter)
    window.addEventListener('dragover', onDragOver)
    window.addEventListener('dragleave', onDragLeave)
    window.addEventListener('drop', onDrop)
    window.addEventListener('dragend', cancel)
    window.addEventListener('blur', cancel)
    return () => {
      window.removeEventListener('dragenter', onDragEnter)
      window.removeEventListener('dragover', onDragOver)
      window.removeEventListener('dragleave', onDragLeave)
      window.removeEventListener('drop', onDrop)
      window.removeEventListener('dragend', cancel)
      window.removeEventListener('blur', cancel)
    }
  }, [])

  return (
    <div className={cn('flex flex-col', className)}>
      <button
        type="button"
        className={cn(
          'flex min-h-48 w-full flex-col items-center justify-center rounded-lg border-2 border-dashed border-border p-6 text-center transition-colors hover:border-primary hover:bg-muted/30',
          boxActive && 'border-primary bg-primary/5',
        )}
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          if (!dragHasFiles(event.nativeEvent)) return
          setBoxActive(true)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          // Child boundaries fire enter/leave in pairs; only leaving the box itself counts.
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setBoxActive(false)
        }}
        onDrop={() => setBoxActive(false)}
      >
        <UploadCloud className="mb-3 size-10 text-muted-foreground" />
        <span className="font-medium">{boxActive ? labels.dropzoneActive : labels.dropzone}</span>
        <span className="mt-1 text-sm text-muted-foreground">{labels.fileHint}</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => {
          onFile(event.target.files?.[0])
          // Clear the input so that picking the same file twice fires a change both times.
          event.target.value = ''
        }}
      />
      {windowDrag && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="rounded-lg border-2 border-dashed border-primary bg-primary/5 px-6 py-4 text-center text-sm font-medium text-primary">
            {labels.dropzoneOverlay}
          </div>
        </div>
      )}
    </div>
  )
}
