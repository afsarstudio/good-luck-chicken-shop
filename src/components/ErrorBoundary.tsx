import React, { ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  props: Props;
  state: State;

  constructor(props: Props) {
    super(props);
    this.props = props;
    this.state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error caught by ErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#111111] text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#C62828]/20 border border-[#C62828] flex items-center justify-center text-[#C62828] text-2xl font-bold">
            !
          </div>
          <h1 className="text-2xl font-black uppercase font-['Poppins']">
            GOOD LUCK CHICKEN SHOP
          </h1>
          <p className="text-sm text-zinc-400 max-w-md">
            Something unexpected occurred, but your fresh shop application is ready. Click below to refresh.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-xl bg-[#C62828] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider transition-all"
          >
            Reload Shop App
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
