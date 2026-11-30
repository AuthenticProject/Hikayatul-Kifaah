import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
}

interface State {
  hasError: boolean
}

/**
 * ErrorBoundary — prevents uncaught rendering errors from crashing the app
 * or exposing raw stack traces to end users.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log concise message for monitoring without exposing stack traces in UI
    console.error('[Hikayatul Kifaah] Boundary caught error:', error.message, info.componentStack?.slice(0, 200))
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#042A33] text-white flex items-center justify-center p-6 text-center">
          <div className="max-w-md space-y-5 border border-white/15 bg-[#004652]/40 p-8">
            <p className="archive-index text-[#10DFE6]">CHRONICLE RECOVERY</p>
            <h1 className="font-display text-3xl">Something went unexpectedly</h1>
            <p className="text-sm text-white/70 leading-relaxed">
              An unexpected display error occurred. Your session and data remain safe.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 bg-[#10DFE6] text-[#042A33] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                Reload Page
              </button>
              <a
                href="/dashboard"
                className="px-5 py-2.5 border border-white/25 text-white text-xs font-semibold uppercase tracking-wider hover:border-[#10DFE6] transition-colors"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
