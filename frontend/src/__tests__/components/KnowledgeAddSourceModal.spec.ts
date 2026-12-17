import { beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, h } from 'vue'

const { post, get, success, error } = vi.hoisted(() => ({
  post: vi.fn(), get: vi.fn(), success: vi.fn(), error: vi.fn(),
}))
vi.mock('@/services/api', () => ({ default: { post, get } }))
vi.mock('vue-sonner', () => ({ toast: { success, error } }))

import KnowledgeAddSourceModal from '@/components/knowledge/KnowledgeAddSourceModal.vue'
import { useKnowledgeExplorer } from '@/composables/useKnowledgeExplorer'

function mountAddSource() {
  return mount(defineComponent({
    setup() {
      const explorer = useKnowledgeExplorer('agent', 'agent-test', 'org-test')
      return () => h(KnowledgeAddSourceModal, { onSubmit: explorer.submitSource })
    },
  }))
}

describe('Add knowledge source modal', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    post.mockResolvedValue({ data: { message: 'ok', queue_items: [{ id: 1 }] } })
    get.mockResolvedValue({ data: { knowledge: [], queue_items: [] } })
  })

  it.each([false, true])('sends the selected Website crawl scope (follow = %s)', async (follow) => {
    const wrapper = mountAddSource()
    await wrapper.get('#kb-add-url').setValue('  docs.example.com/help ')
    await wrapper.findAll('.scope__opt')[follow ? 1 : 0].trigger('click')
    await wrapper.get('.btn--primary').trigger('click')
    await flushPromises()
    expect(post).toHaveBeenCalledWith('/knowledge/add/urls', {
      org_id: 'org-test', agent_id: 'agent-test', pdf_urls: [],
      websites: ['https://docs.example.com/help'],
      ...(follow ? {} : { max_links: 1 }),
    })
    expect(get).toHaveBeenCalledTimes(2)
    expect(success).toHaveBeenCalledWith('Queued for crawling', expect.anything())
  })

  it('sends a dedicated sitemap payload and preserves a separate Website draft', async () => {
    const wrapper = mountAddSource()
    await wrapper.get('#kb-add-url').setValue('docs.example.com/help')
    await wrapper.findAll('.type')[1].trigger('click')
    const sitemap = wrapper.get<HTMLInputElement>('#kb-add-sitemap')
    expect(sitemap.element.value).toBe('')
    await sitemap.setValue('docs.example.com/sitemap.xml')
    await wrapper.get('.btn--primary').trigger('click')
    await flushPromises()
    expect(post).toHaveBeenCalledWith('/knowledge/add/urls', {
      org_id: 'org-test', agent_id: 'agent-test', sitemaps: ['https://docs.example.com/sitemap.xml'],
    })
    await wrapper.findAll('.type')[0].trigger('click')
    expect(wrapper.get<HTMLInputElement>('#kb-add-url').element.value).toBe('docs.example.com/help')
  })

  it('uploads a document as multipart and supplies a PDF MIME type when missing', async () => {
    const wrapper = mountAddSource()
    await wrapper.findAll('.type')[2].trigger('click')
    const input = wrapper.get<HTMLInputElement>('input[type=file]')
    const pdf = new File(['%PDF-1.4 fixture'], 'handbook.pdf')
    Object.defineProperty(input.element, 'files', { configurable: true, value: [pdf] })
    await input.trigger('change')
    await wrapper.get('.btn--primary').trigger('click')
    await flushPromises()
    const [endpoint, body] = post.mock.calls[0]
    expect(endpoint).toBe('/knowledge/upload/pdf')
    expect(body).toBeInstanceOf(FormData)
    expect(body.get('org_id')).toBe('org-test')
    expect(body.get('agent_id')).toBe('agent-test')
    expect(body.get('files')).toMatchObject({ type: 'application/pdf', name: 'handbook.pdf' })
  })

  it('adds text directly, trimming the title while preserving the content', async () => {
    const wrapper = mountAddSource()
    await wrapper.findAll('.type')[3].trigger('click')
    await wrapper.get('#kb-add-title').setValue('  Example policy  ')
    await wrapper.get('#kb-add-content').setValue('First paragraph.\n\nSecond paragraph.')
    await wrapper.get('.btn--primary').trigger('click')
    await flushPromises()
    expect(post).toHaveBeenCalledWith('/knowledge/add/text', {
      org_id: 'org-test', agent_id: 'agent-test', title: 'Example policy',
      content: 'First paragraph.\n\nSecond paragraph.',
    })
    expect(success).toHaveBeenCalledWith('Page added', expect.anything())
  })

  it('rejects unsupported URLs and mixed file selections before sending', async () => {
    const wrapper = mountAddSource()
    await wrapper.get('#kb-add-url').setValue('http://docs.example.com/help')
    expect(wrapper.get('[role=alert]').text()).toContain('HTTPS page URL')
    expect(wrapper.get<HTMLButtonElement>('.btn--primary').element.disabled).toBe(true)
    await wrapper.get('#kb-add-url').trigger('keyup.enter')
    await wrapper.findAll('.type')[2].trigger('click')
    const input = wrapper.get<HTMLInputElement>('input[type=file]')
    Object.defineProperty(input.element, 'files', { value: [
      new File(['%PDF-1.4'], 'valid.pdf', { type: 'application/pdf' }),
      new File(['hello'], 'invalid.txt', { type: 'text/plain' }),
    ] })
    await input.trigger('change')
    expect(wrapper.get('[role=alert]').text()).toContain('invalid.txt')
    expect(wrapper.get<HTMLButtonElement>('.btn--primary').element.disabled).toBe(true)
    expect(post).not.toHaveBeenCalled()
  })
})
