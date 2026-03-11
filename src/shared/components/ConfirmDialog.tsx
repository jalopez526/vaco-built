/**
 * ConfirmDialog — Shared Presentational Component
 *
 * A modal dialog for confirming destructive actions.
 * Purely presentational: receives callbacks and content as props.
 * Uses the HTML <dialog> element for built-in accessibility.
 */

import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Button } from './Button';

interface ConfirmDialogProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isLoading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
}

export function ConfirmDialog({
    isOpen,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    isLoading = false,
    onConfirm,
    onCancel,
}: ConfirmDialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    // Handle backdrop click
    const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
        if (e.target === dialogRef.current) {
            onCancel();
        }
    };

    // Handle ESC key
    const handleCancel = (e: React.SyntheticEvent) => {
        e.preventDefault();
        onCancel();
    };

    return (
        <dialog
            ref={dialogRef}
            onClick={handleBackdropClick}
            onCancel={handleCancel}
            className="fixed inset-0 z-50 m-auto max-w-md w-full rounded-2xl border-0 bg-white p-0 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm open:animate-in"
            aria-labelledby="dialog-title"
            aria-describedby="dialog-message"
        >
            <div className="p-6">
                <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50">
                        <AlertTriangle className="h-5 w-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                        <h3
                            id="dialog-title"
                            className="text-lg font-semibold text-slate-900"
                        >
                            {title}
                        </h3>
                        <p
                            id="dialog-message"
                            className="mt-2 text-sm text-slate-600 leading-relaxed"
                        >
                            {message}
                        </p>
                    </div>
                </div>
                <div className="mt-6 flex justify-end gap-3">
                    <Button
                        variant="secondary"
                        onClick={onCancel}
                        disabled={isLoading}
                    >
                        {cancelLabel}
                    </Button>
                    <Button
                        variant="danger"
                        onClick={onConfirm}
                        isLoading={isLoading}
                    >
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </dialog>
    );
}
