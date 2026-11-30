import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { createElement } from 'react'
import { isSafeMediaUrl, SafeMarkdown } from '../components/editorial/SafeMarkdown'

describe('Security & XSS Protection', () => {
  it('blocks javascript:, data:, and vbscript: URLs in markdown images', () => {
    expect(isSafeMediaUrl('javascript:alert(1)')).toBe(false)
    expect(isSafeMediaUrl('data:text/html,<script>alert(1)</script>')).toBe(false)
    expect(isSafeMediaUrl('vbscript:msgbox(1)')).toBe(false)
    expect(isSafeMediaUrl('/images/01-committee-gathering.jpg')).toBe(true)
    expect(isSafeMediaUrl('https://example.com/photo.jpg')).toBe(true)
  })

  it('renders raw HTML/script tags safely as text instead of executing them', () => {
    const { container } = render(
      createElement(SafeMarkdown, { content: '<script>window.__xss=true</script>\n## Safe Heading' })
    )
    expect(container.querySelector('script')).toBeNull()
    expect(screen.getByText('<script>window.__xss=true</script>')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Safe Heading' })).toBeInTheDocument()
  })
})
