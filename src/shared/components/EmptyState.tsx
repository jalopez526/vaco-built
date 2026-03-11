/**
 * EmptyState — Shared Presentational Component
 *
 * Displayed when there's no content to show.
 * Receives all content and actions as props.
 */

import type { ReactNode } from 'react';
import { FileText } from 'lucide-react';

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description: string;
    action?: ReactNode;
}

export function EmptyState({
    icon,
    title,
    description,
    action,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 mb-4">
                {icon || <FileText className="h-8 w-8" />}
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
            <p className="text-sm text-slate-500 max-w-sm leading-relaxed mb-6">
                {description}
            </p>
            {action && <div>{action}</div>}
        </div>
    );
}
