import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

// Lazy load the App component for better performance
// This splits the bundle and loads App only when needed
const App = lazy(() => import('./App.jsx'))

// Error Boundary Component
// Catches React render errors and displays a fallback UI
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    // Log error to error reporting service in production
    console.error('Error Boundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h1>Something went wrong.</h1>
          <p>{this.state.error?.message || 'An unexpected error occurred'}</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      )
    }
    return this.props.children
  }
}

// Loading fallback component
// Displays while lazy-loaded components are being loaded
const LoadingFallback = () => (
  <div style={{ 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    minHeight: '100vh' 
  }}>
    <p>Loading...</p>
  </div>
)

// Initialize the React application
const initializeApp = () => {
  const rootElement = document.getElementById('root')
  
  // Error handling: Verify root element exists before rendering
  if (!rootElement) {
    console.error('Failed to find the root element. Ensure <div id="root"></div> exists in your HTML.')
    return
  }

  const root = createRoot(rootElement)

  // Handle unmounting gracefully
  const cleanup = () => {
    root.unmount()
  }

  // Register cleanup for page unload (useful for SPA navigation)
  window.addEventListener('cleanup', cleanup)

  root.render(
    <StrictMode>
      <ErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <App />
        </Suspense>
      </ErrorBoundary>
    </StrictMode>
  )
}

// Performance: Use requestIdleCallback to delay initialization
// if the browser is busy, improving Time to Interactive (TTI)
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => initializeApp(), { timeout: 2000 })
} else {
  // Fallback for browsers without requestIdleCallback
  setTimeout(() => initializeApp(), 0)
}

// Optional: Report web vitals for performance monitoring
// In production, integrate with your analytics service
const reportWebVitals = (onPerfEntry) => {
  if (onPerfEntry && onPerfEntry instanceof Function) {
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
      getCLS(onPerfEntry)
      getFID(onPerfEntry)
      getFCP(onPerfEntry)
      getLCP(onPerfEntry)
      getTTFB(onPerfEntry)
    })
  }
}

// Export for external use if needed
export { reportWebVitals }
