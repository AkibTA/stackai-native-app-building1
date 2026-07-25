import React from 'react';
import { WifiOff, RefreshCw, AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
  isRetrying?: boolean;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  isRetrying,
}) => {
  return (
    <div className="bg-slate-800/90 border border-rose-500/30 rounded-3xl p-8 text-center max-w-2xl mx-auto my-8 shadow-2xl space-y-6">
      <div className="w-16 h-16 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center mx-auto text-rose-400">
        <WifiOff className="w-8 h-8" />
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white tracking-tight flex items-center justify-center gap-2">
          <AlertCircle className="w-5 h-5 text-rose-400" />
          Service Error
        </h3>
        <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
          {message || 'The weather service is currently unreachable or encountered an error. Please verify your connection.'}
        </p>
      </div>

      <div className="pt-2">
        <button
          onClick={onRetry}
          disabled={isRetrying}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 transition-all disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
          {isRetrying ? 'Retrying Connection...' : 'Try Again'}
        </button>
      </div>
    </div>
  );
};
