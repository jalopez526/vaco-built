/**
 * HtmlContent — Presentational Component
 *
 * IMPORTANT: This component isolates the use of dangerouslySetInnerHTML
 * in a single, documented location. The API returns pre-rendered HTML
 * in the `text` field. We render it here so that:
 *
 * 1. The risk is contained to one component
 * 2. It's easy to audit and find
 * 3. If we later add a sanitization library (e.g., DOMPurify),
 *    we only need to modify this one file
 *
 * SECURITY NOTE: In a production app with user-generated content,
 * you should sanitize the HTML with DOMPurify before rendering.
 * For this exercise, the content comes from a trusted API.
 */

interface HtmlContentProps {
    html: string;
    className?: string;
}

export function HtmlContent({ html, className = '' }: HtmlContentProps) {
    return (
        <div
            className={`prose prose-slate max-w-none prose-headings:text-slate-800 prose-p:text-slate-600 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-700 prose-img:rounded-lg ${className}`}
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
