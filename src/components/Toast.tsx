import React from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastVariant = "success" | "error" | "info";

export interface ToastMessage {
  id: number;
  text: string;
  variant: ToastVariant;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const styles = {
    success: {
      container: "bg-[#14532D] text-white border-emerald-700/60",
      icon: <CheckCircle2 className="h-4.5 w-4.5 text-emerald-300 shrink-0" />,
    },
    error: {
      container: "bg-[#7F1D1D] text-white border-red-700/60",
      icon: <AlertCircle className="h-4.5 w-4.5 text-red-300 shrink-0" />,
    },
    info: {
      container: "bg-[#18181B] text-white border-zinc-700/70",
      icon: <Info className="h-4.5 w-4.5 text-blue-300 shrink-0" />,
    },
  }[toast.variant];

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md animate-toast"
    >
      <div
        className={`flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md ${styles.container}`}
      >
        {styles.icon}
        <p className="flex-1 text-sm font-medium leading-snug">{toast.text}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="rounded-lg p-1 text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
