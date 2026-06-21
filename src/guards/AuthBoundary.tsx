import React, { Component, ErrorInfo, ReactNode } from "react";
import { Terminal, Shield, RotateCcw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class AuthBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ error, errorInfo });
    console.error("CONSTITUTIONAL BOUNDARY BREAKDOWN:", error, errorInfo);
  }

  public handleRecovery = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.hash = "#/dashboard";
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="p-8 border border-red-500/40 bg-red-500/5 text-slate-100 rounded-2xl max-w-2xl mx-auto space-y-6 my-16">
          <div className="flex items-center gap-3 border-b border-red-500/20 pb-4">
            <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-sm font-mono font-extrabold tracking-wider text-red-400 uppercase">
                [SYSTEM FAULT: CONSTITUTIONAL INTEGRITY BREACHED]
              </h1>
              <p className="text-[10px] text-slate-500 font-mono">
                ENFORCER LAYER: ANTIGRAVITY EXCEPTION HANDLER
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-350 font-sans leading-relaxed">
            The workspace context has encountered an unexpected reference trap state. Business state has been locked out to prevent integrity degradation.
          </p>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 font-mono text-[10px] space-y-2 text-slate-400 max-h-[140px] overflow-auto select-all">
            <p className="text-red-400 font-bold border-b border-slate-900 pb-1">EXCEPTION DETAIL:</p>
            <p>{this.state.error?.toString()}</p>
            <p className="text-slate-600 font-bold">STACK PATH:</p>
            <p className="line-clamp-2">{this.state.error?.stack}</p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-900 pt-4">
            <span className="text-[10px] font-mono text-slate-600">
              VOLUME 16 // SUPREME CERTIFICATION LAWS
            </span>
            <button
              onClick={this.handleRecovery}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg hover:text-white border border-slate-800 flex items-center gap-2 font-mono text-xs transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Terminal Routing
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
