import { AlertCircle, CheckCircle2, FolderOpen, Loader2, RefreshCw } from 'lucide-react';

export const LoadingState = ({ message = 'მონაცემები იტვირთება...' }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-12 text-center shadow-xs">
    <Loader2 className="h-9 w-9 animate-spin text-sky-600" />
    <p className="mt-3 text-sm font-medium text-slate-600">{message}</p>
  </div>
);

export const ErrorState = ({ message = 'დაფიქსირდა შეცდომა', onRetry }) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-rose-200 bg-rose-50/70 p-10 text-center">
    <AlertCircle className="h-10 w-10 text-rose-600" />
    <h3 className="mt-3 text-base font-bold text-rose-900">ოპერაცია ვერ შესრულდა</h3>
    <p className="mt-1 max-w-md text-sm text-rose-700">{message}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="mt-4 inline-flex items-center gap-2 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-700 cursor-pointer"
      >
        <RefreshCw className="h-4 w-4" />
        თავიდან ცდა
      </button>
    )}
  </div>
);

export const EmptyState = ({
  title = 'მონაცემები ვერ მოიძებნა',
  description = 'დაამატეთ პირველი გაკვეთილი ან გამოიყენეთ AI ასისტენტი მასალის შესაქმნელად.',
  action,
}) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-500">
      <FolderOpen className="h-7 w-7" />
    </div>
    <h3 className="mt-4 text-base font-bold text-slate-900">{title}</h3>
    <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const StatusAlert = ({ type = 'success', message, onClose }) => {
  if (!message) return null;
  const isError = type === 'error';

  return (
    <div
      className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-medium ${
        isError
          ? 'border-rose-200 bg-rose-50 text-rose-800'
          : 'border-emerald-200 bg-emerald-50 text-emerald-800'
      }`}
    >
      <div className="flex items-center gap-2.5">
        {isError ? (
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600" />
        ) : (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
        )}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-xs font-semibold opacity-70 hover:opacity-100 cursor-pointer"
        >
          დახურვა
        </button>
      )}
    </div>
  );
};
