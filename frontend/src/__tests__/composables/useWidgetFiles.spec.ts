// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useWidgetFiles } from '../../composables/useWidgetFiles'

const textFile = (name = 'brief.txt') => new File(['Hello'], name, { type: 'text/plain' })

afterEach(() => vi.restoreAllMocks())

describe('widget attachment staging', () => {
  it('blocks file selection and drop when disabled', async () => {
    const files = useWidgetFiles(() => false)
    await files.uploadFiles([textFile()])
    await files.handleDrop({ preventDefault: vi.fn(), dataTransfer: { files: [textFile()] } } as unknown as DragEvent)
    expect(files.uploadedAttachments.value).toEqual([])
  })

  it('awaits encoding and removes the local file without contacting a server', async () => {
    const fetchStub = vi.spyOn(globalThis, 'fetch')
    const files = useWidgetFiles(() => true)
    await files.uploadFiles([textFile()])
    expect(files.uploadedAttachments.value[0]).toMatchObject({
      filename: 'brief.txt', size: 5, content: 'SGVsbG8=', type: 'text/plain'
    })
    files.removeAttachment(0)
    expect(files.uploadedAttachments.value).toEqual([])
    expect(fetchStub).not.toHaveBeenCalled()
  })

  it('does not bring a draft back after settings or conversation change', async () => {
    const files = useWidgetFiles(() => true)
    const pending = files.uploadFiles([textFile()])
    files.clearAttachments()
    await pending
    expect(files.uploadedAttachments.value).toEqual([])
  })

  it('respects the file types set for the agent', async () => {
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {})
    const files = useWidgetFiles(() => true, () => ['application/pdf'])
    await files.uploadFiles([textFile()])
    expect(files.uploadedAttachments.value).toEqual([])
    expect(alert).toHaveBeenCalledWith('This file type is disabled for this chat.')
  })

  it('rejects unsupported extensions instead of staging them', async () => {
    const alert = vi.spyOn(window, 'alert').mockImplementation(() => {})
    const files = useWidgetFiles(() => true)
    await files.uploadFiles([textFile('brief.html')])
    expect(files.uploadedAttachments.value).toEqual([])
    expect(alert).toHaveBeenCalledOnce()
  })
})
