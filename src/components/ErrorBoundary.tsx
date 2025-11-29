import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error to console (you can also send to error reporting service)
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });

    // TODO: Send error to error reporting service (Sentry, LogRocket, etc.)
    // Example: logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // Custom fallback UI
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error UI
      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-wildflower-light to-wildflower-purple/10 dark:from-wildflower-dark dark:to-black px-4">
          <div className="max-w-2xl w-full">
            <div className="bg-white/80 dark:bg-wildflower-dark/80 backdrop-blur-xl rounded-2xl shadow-2xl p-8 md:p-12 border border-wildflower-purple/20">
              {/* Error Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center">
                  <AlertTriangle className="w-10 h-10 text-red-600 dark:text-red-400" />
                </div>
              </div>

              {/* Error Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-center mb-4 text-wildflower-dark dark:text-wildflower-light">
                Oops! Something went wrong
              </h1>

              {/* Error Description */}
              <p className="text-center text-wildflower-dark/70 dark:text-wildflower-light/70 mb-8">
                We're sorry for the inconvenience. An unexpected error has occurred.
                Please try refreshing the page or contact support if the problem persists.
              </p>

              {/* Error Details (Development Only) */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mb-8 bg-red-50 dark:bg-red-900/10 rounded-lg p-4 border border-red-200 dark:border-red-800">
                  <summary className="cursor-pointer font-semibold text-red-800 dark:text-red-300 mb-2">
                    Error Details (Development Mode)
                  </summary>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-red-700 dark:text-red-400 mb-1">Error Message:</h3>
                      <code className="block bg-red-100 dark:bg-red-900/20 p-3 rounded text-sm text-red-900 dark:text-red-200 overflow-x-auto">
                        {this.state.error.toString()}
                      </code>
                    </div>
                    {this.state.errorInfo && (
                      <div>
                        <h3 className="font-semibold text-red-700 dark:text-red-400 mb-1">Component Stack:</h3>
                        <code className="block bg-red-100 dark:bg-red-900/20 p-3 rounded text-sm text-red-900 dark:text-red-200 overflow-x-auto whitespace-pre-wrap">
                          {this.state.errorInfo.componentStack}
                        </code>
                      </div>
                    )}
                  </div>
                </details>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={this.handleReset}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <RefreshCw size={18} />
                  Try Again
                </Button>
                <Button
                  onClick={this.handleReload}
                  className="flex items-center gap-2 bg-secondary hover:bg-secondary/90"
                >
                  <RefreshCw size={18} />
                  Reload Page
                </Button>
              </div>

              {/* Support Info */}
              <div className="mt-8 pt-6 border-t border-wildflower-purple/20 text-center">
                <p className="text-sm text-wildflower-dark/60 dark:text-wildflower-light/60">
                  If this issue continues, please contact{' '}
                  <a
                    href="mailto:parekhkahil11@gmail.com"
                    className="text-secondary hover:underline font-medium"
                  >
                    parekhkahil11@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
