import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected rendering error.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ClearWell render error:', error, info);
  }

  handleReset = () => {
    try {
      window.localStorage.removeItem('clearwell_reports_v1');
      window.localStorage.removeItem('clearwell_observations_v1');
      window.localStorage.removeItem('clearwell_confirmed_reports_v1');
      window.localStorage.removeItem('clearwell_checklist_v1');
    } catch {
      // Ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#F7F9FA] p-6 text-[#102029]">
          <div className="max-w-md rounded-lg border border-[#DCE3E8] bg-white p-6">
            <h1 className="font-display text-2xl font-semibold">Unable to load ClearWell</h1>
            <p className="mt-2 text-sm text-[#4C5F6A]">{this.state.message}</p>
            <button
              type="button"
              onClick={this.handleReset}
              className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0E5A6F] px-4 py-2 text-sm font-medium text-white hover:bg-[#0A4354]"
            >
              Reset local data and reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
