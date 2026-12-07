"use client";

import React, { useEffect } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Info,
  X,
  AlertTriangle,
  Loader2,
  Save,
} from "lucide-react";
import { ConfirmDialogState, ToastItem } from "./types";

/* ============================================================================
   ACCESSIBLE TOGGLE SWITCH
   ============================================================================ */
interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  ariaLabel,
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {(label || description) && (
        <div className="min-w-0 flex-1">
          {label && (
            <div className="text-sm font-medium text-[var(--adm-text)]">
              {label}
            </div>
          )}
          {description && (
            <p className="text-xs text-[var(--adm-muted)] mt-0.5 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={ariaLabel || label || "Toggle option"}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--adm-accent)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
          checked ? "bg-[var(--adm-accent)]" : "bg-[var(--adm-border-strong)]"
        }`}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

/* ============================================================================
   TOAST NOTIFICATIONS
   ============================================================================ */
export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      {toasts.map((toast) => {
        const isSuccess = toast.type === "success";
        const isError = toast.type === "error";
        return (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-xl bg-[var(--adm-surface)] border shadow-[var(--adm-shadow-lg)] animate-in fade-in slide-in-from-bottom-2"
            style={{
              borderColor: isSuccess
                ? "var(--adm-success-border)"
                : isError
                ? "var(--adm-danger-border)"
                : "var(--adm-accent-border)",
            }}
          >
            {isSuccess ? (
              <CheckCircle2 className="w-4 h-4 text-[var(--adm-success)] shrink-0 mt-0.5" />
            ) : isError ? (
              <AlertCircle className="w-4 h-4 text-[var(--adm-danger)] shrink-0 mt-0.5" />
            ) : (
              <Info className="w-4 h-4 text-[var(--adm-accent)] shrink-0 mt-0.5" />
            )}

            <p className="text-xs sm:text-[13px] font-medium text-[var(--adm-text)] flex-1 leading-snug">
              {toast.message}
            </p>

            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="p-0.5 rounded-md text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

/* ============================================================================
   CONFIRMATION MODAL (REPLACES window.confirm)
   ============================================================================ */
export function ConfirmModal({
  dialog,
  busy = false,
  onClose,
}: {
  dialog: ConfirmDialogState | null;
  busy?: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!dialog) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busy) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dialog, busy, onClose]);

  if (!dialog) return null;

  const isDanger = dialog.tone !== "primary";

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-150"
      style={{ backgroundColor: "var(--adm-backdrop)" }}
      onClick={() => !busy && onClose()}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-[var(--adm-surface)] border border-[var(--adm-border-strong)] p-6 shadow-[var(--adm-shadow-lg)] space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border"
            style={{
              backgroundColor: isDanger
                ? "var(--adm-danger-soft)"
                : "var(--adm-accent-soft)",
              borderColor: isDanger
                ? "var(--adm-danger-border)"
                : "var(--adm-accent-border)",
              color: isDanger ? "var(--adm-danger)" : "var(--adm-accent)",
            }}
          >
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-semibold text-[var(--adm-text)]">
              {dialog.title}
            </h3>
            <p className="text-sm text-[var(--adm-text-2)] mt-1 leading-relaxed">
              {dialog.description}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="adm-btn-secondary"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              await dialog.onConfirm();
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-lg text-sm font-semibold transition-opacity cursor-pointer disabled:opacity-50"
            style={{
              backgroundColor: isDanger
                ? "var(--adm-danger)"
                : "var(--adm-accent)",
              color: "#FFFFFF",
            }}
          >
            {busy && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{dialog.confirmLabel || "Confirm"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   UNSAVED CHANGES FLOATING BAR
   ============================================================================ */
export function StickySaveBar({
  dirty,
  saving,
  label = "You have unsaved changes",
  saveText = "Save Changes",
  onDiscard,
  onSave,
}: {
  dirty: boolean;
  saving: boolean;
  label?: string;
  saveText?: string;
  onDiscard?: () => void;
  onSave: () => void;
}) {
  if (!dirty) return null;

  return (
    <div className="sticky bottom-4 z-30 mt-6">
      <div className="rounded-xl bg-[var(--adm-surface)] border border-[var(--adm-accent-border)] px-4 py-3 shadow-[var(--adm-shadow-lg)] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[var(--adm-warning)] animate-pulse" />
          <span className="text-sm font-medium text-[var(--adm-text)]">
            {label}
          </span>
        </div>
        <div className="flex items-center gap-2.5 ml-auto">
          {onDiscard && (
            <button
              type="button"
              disabled={saving}
              onClick={onDiscard}
              className="adm-btn-secondary text-xs min-h-[36px] py-1.5 px-3"
            >
              Discard
            </button>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={onSave}
            className="adm-btn-primary text-xs min-h-[36px] py-1.5 px-4"
          >
            {saving ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Save className="w-3.5 h-3.5" />
            )}
            <span>{saving ? "Saving..." : saveText}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
