import { mount } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import ScalemiqFooterMark from '@/components/common/ScalemiqFooterMark.vue'
import { themeCssVars } from '@/webclient/widget-theme'

describe('Scalemiq widget footer branding', () => {
    it('uses the exact two official monogram paths without a duplicate screen-reader label', () => {
        const official = readFileSync(resolve(process.cwd(), 'public/scalemiq-mini-icon.svg'), 'utf8')
        const paths = [...official.matchAll(/ d="([^"]+)"/g)].map(match => match[1])
        const mark = mount(ScalemiqFooterMark)
        expect(mark.findAll('path').map(path => path.attributes('d'))).toEqual(paths)
        expect(mark.findAll('circle')).toHaveLength(0)
        expect(mark.get('svg').attributes('aria-hidden')).toBe('true')
        mark.unmount()
    })

    it.each(['scalemiq-mini.svg', 'scalemiq-mini-white.svg'])('draws only the Scalemiq wordmark in %s', (file) => {
        const svg = readFileSync(resolve(process.cwd(), 'public', file), 'utf8')
        expect(svg).toContain('<title>Scalemiq</title>')
        expect(svg).not.toMatch(/Scalemiq mini/i)
        // Two monogram paths and exactly eight letter paths: S-c-a-l-e-m-i-q.
        expect(svg.match(/<path\b/g)).toHaveLength(10)
    })

    it('chooses the approved dark and light fills for the configured surface', () => {
        expect(themeCssVars('SUNRISE')).toMatchObject({
            '--cm-footer-mark-ink': '#141815', '--cm-footer-mark-sage': '#537764',
        })
        expect(themeCssVars('CALM_MINT')).toMatchObject({
            '--cm-footer-mark-ink': '#F8FCF8', '--cm-footer-mark-sage': '#A8CBB2',
        })
        expect(themeCssVars('SUNRISE', {chat_background_color:'#0a2342'})).toMatchObject({
            '--cm-footer-mark-ink': '#F8FCF8',
        })
    })
})
