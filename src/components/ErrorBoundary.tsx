import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { STRINGS } from '../data/strings';

interface Props {
  children: React.ReactNode;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  handleReset = () => {
    this.setState({ hasError: false });
    if (this.props.onReset) {
      this.props.onReset();
    } else {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-full flex-col items-center justify-center bg-[#f6f8fb] px-6 py-12 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">{STRINGS.errorBoundary.title}</h2>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
            {STRINGS.errorBoundary.subtitle}
          </p>
          <button
            type="button"
            onClick={this.handleReset}
            className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand-800 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            {STRINGS.errorBoundary.resetBtn}
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
