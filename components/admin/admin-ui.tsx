"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

const LATCH_SPRING = {
  type: "spring" as const,
  stiffness: 480,
  damping: 30,
  mass: 1,
};

const PANEL_EASE = [0.16, 1, 0.3, 1] as const;

/* ============================================================================
   MECHANICAL TRACK-GATE TOGGLE SWITCH
   ============================================================================ */
interface ToggleSwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  ariaLabel?: string;
  showStateBadge?: boolean;
  onText?: string;
  offText?: string;
}

export function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  ariaLabel,
  showStateBadge = false,
  onText = "LIVE",
  offText = "HIDDEN",
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      {(label || description) && (
        <div className="min-w-0 flex-1">
          {label && (
            <div className="text-sm font-semibold text-[var(--adm-text)] leading-snug">
              {label}
            </div>
          )}
          {description && (
            <p className="text-xs text-[var(--adm-muted)] mt-0.5 leading-relaxed max-w-[58ch]">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="flex items-center gap-2.5 shrink-0">
        {showStateBadge && (
          <span
            className="px-2 py-0.5 rounded-[4px] border text-[10px] font-mono font-bold tracking-wider uppercase"
            style={{
              backgroundColor: checked
                ? "var(--adm-accent-soft)"
                : "var(--adm-amber-soft)",
              borderColor: checked
                ? "var(--adm-accent-border)"
                : "var(--adm-amber-border)",
              color: checked ? "var(--adm-accent)" : "var(--adm-amber)",
            }}
          >
            {checked ? onText : offText}
          </span>
        )}

        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={ariaLabel || label || "Toggle option"}
          disabled={disabled}
          onClick={() => onChange(!checked)}
          className="relative inline-flex h-6 w-11 shrink-0 items-center rounded-[4px] border p-0.5 transition-colors duration-150 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
          style={{
            backgroundColor: checked
              ? "var(--adm-accent-soft)"
              : "var(--adm-surface-2)",
            borderColor: checked
              ? "var(--adm-accent-border)"
              : "var(--adm-border-strong)",
          }}
        >
          <motion.span
            layout
            transition={LATCH_SPRING}
            className="pointer-events-none block h-[18px] w-[18px] rounded-[3px]"
            style={{
              x: checked ? 20 : 0,
              backgroundColor: checked
                ? "var(--adm-accent)"
                : "var(--adm-muted)",
            }}
          />
        </button>
      </div>
    </div>
  );
}

/* ============================================================================
   TOAST NOTIFICATIONS (AnimatePresence)
   ============================================================================ */
export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
    >
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
          const isSuccess = toast.type === "success";
          const isError = toast.type === "error";
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.22, ease: PANEL_EASE }}
              className="pointer-events-auto flex items-start gap-3 px-4 py-3 rounded-[8px] bg-[var(--adm-surface)] border shadow-[var(--adm-shadow-lg)]"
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
                className="p-0.5 rounded-[4px] text-[var(--adm-muted)] hover:text-[var(--adm-text)] hover:bg-[var(--adm-hover)] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

/* ============================================================================
   CONFIRMATION MODAL (AnimatePresence, NO backdrop blur)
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

  const isDanger = dialog?.tone !== "primary";

  return (
    <AnimatePresence>
      {dialog && (
        <motion.div
          key="confirm-backdrop"
          role="dialog"
          aria-modal="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: PANEL_EASE }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          style={{ backgroundColor: "var(--adm-backdrop)" }}
          onClick={() => !busy && onClose()}
        >
          <motion.div
            key="confirm-card"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.22, ease: PANEL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-[10px] bg-[var(--adm-surface)] border border-[var(--adm-border-strong)] p-6 shadow-[var(--adm-shadow-lg)] space-y-5"
          >
            <div className="flex items-start gap-3.5">
              <div
                className="w-10 h-10 rounded-[6px] flex items-center justify-center shrink-0 border"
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
                <h3 className="font-display text-xl font-semibold text-[var(--adm-text)] leading-snug">
                  {dialog.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--adm-text-2)] mt-1 leading-relaxed">
                  {dialog.description}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[var(--adm-border)]">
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
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-[6px] text-sm font-semibold transition-opacity cursor-pointer disabled:opacity-50"
                style={{
                  backgroundColor: isDanger
                    ? "var(--adm-danger)"
                    : "var(--adm-accent)",
                  color: isDanger ? "#FFFFFF" : "var(--adm-accent-fg)",
                }}
              >
                {busy && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{dialog.confirmLabel || "Confirm"}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   UNSAVED CHANGES FLOATING BAR (AnimatePresence, static amber marker)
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
  return (
    <AnimatePresence>
      {dirty && (
        <motion.div
          key="sticky-save-bar"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.22, ease: PANEL_EASE }}
          className="sticky bottom-4 z-30 mt-6"
        >
          <div className="rounded-[8px] bg-[var(--adm-surface)] border border-[var(--adm-amber-border)] px-4 py-3 shadow-[var(--adm-shadow-lg)] flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="w-2.5 h-2.5 rounded-[2px] shrink-0"
                style={{ backgroundColor: "var(--adm-amber)" }}
              />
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
        </motion.div>
      )}
    </AnimatePresence>
  );
}
