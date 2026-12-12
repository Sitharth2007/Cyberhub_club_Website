import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

/**
 * React ErrorBoundary around routes so runtime errors display a friendly
 * Paper & Ink fallback with a Reload button instead of a blank white screen.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Route rendering error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[60vh] max-w-xl items-center justify-center px-4 py-16">
          <div className="paper-card w-full p-8 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg border border-primary/20 bg-blue-soft text-primary-hover">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-ink">
              Something went wrong
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              We ran into an unexpected display error. Please reload the page to try again.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={this.handleReload}
                className="paper-btn-primary inline-flex items-center gap-2 px-6 py-3 font-mono text-xs uppercase tracking-wider"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reload</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
