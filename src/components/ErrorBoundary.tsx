import React, {Component, type ErrorInfo, type ReactNode} from 'react';

type Props = {children: ReactNode};
type State = {error: Error | null};

/** Named AppErrorBoundary to avoid clashing with DOM / future TS lib globals. */
export class AppErrorBoundary extends Component<Props, State> {
  state: State = {error: null};

  static getDerivedStateFromError(error: Error): State {
    return {error};
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-6 bg-background-light text-slate-900">
          <h1 className="text-lg font-bold text-primary">Something went wrong</h1>
          <pre className="text-xs whitespace-pre-wrap break-all max-w-full bg-white p-4 rounded-lg border border-slate-200">
            {this.state.error.message}
          </pre>
          <button
            type="button"
            className="rounded-xl bg-primary text-white px-6 py-3 font-semibold"
            onClick={() => this.setState({error: null})}
          >
            Try again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
