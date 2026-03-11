import { useEditor, EditorContent, Editor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Bold, Italic, List, ListOrdered, Heading1, Heading2, Quote } from 'lucide-react';
import { useEffect } from 'react';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    onBlur?: () => void;
    error?: boolean;
}

const MenuBar = ({ editor }: { editor: Editor | null }) => {
    if (!editor) {
        return null;
    }

    const toggleClass = (isActive: boolean) =>
        `p-2 rounded-lg transition-colors duration-200 ${isActive
            ? 'bg-blue-100 text-blue-700'
            : 'text-slate-600 hover:bg-slate-100'
        }`;

    return (
        <div className="flex flex-wrap gap-1 p-2 border-b border-slate-200 bg-slate-50 rounded-t-xl">
            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleBold().run();
                }}
                className={toggleClass(editor.isActive('bold'))}
                title="Bold"
            >
                <Bold className="w-5 h-5" />
            </button>

            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleItalic().run();
                }}
                className={toggleClass(editor.isActive('italic'))}
                title="Italic"
            >
                <Italic className="w-5 h-5" />
            </button>

            <div className="w-px h-6 bg-slate-300 mx-1 self-center" />

            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleHeading({ level: 1 }).run();
                }}
                className={toggleClass(editor.isActive('heading', { level: 1 }))}
                title="Heading 1"
            >
                <Heading1 className="w-5 h-5" />
            </button>

            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleHeading({ level: 2 }).run();
                }}
                className={toggleClass(editor.isActive('heading', { level: 2 }))}
                title="Heading 2"
            >
                <Heading2 className="w-5 h-5" />
            </button>

            <div className="w-px h-6 bg-slate-300 mx-1 self-center" />

            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleBulletList().run();
                }}
                className={toggleClass(editor.isActive('bulletList'))}
                title="Bullet List"
            >
                <List className="w-5 h-5" />
            </button>

            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleOrderedList().run();
                }}
                className={toggleClass(editor.isActive('orderedList'))}
                title="Numbered List"
            >
                <ListOrdered className="w-5 h-5" />
            </button>

            <div className="w-px h-6 bg-slate-300 mx-1 self-center" />

            <button
                type="button"
                onMouseDown={(e) => {
                    e.preventDefault();
                    editor.chain().focus().toggleBlockquote().run();
                }}
                className={toggleClass(editor.isActive('blockquote'))}
                title="Quote"
            >
                <Quote className="w-5 h-5" />
            </button>
        </div>
    );
};

export function RichTextEditor({ value, onChange, onBlur, error }: RichTextEditorProps) {
    const editor = useEditor({
        extensions: [StarterKit],
        content: value,
        onUpdate: ({ editor }) => {
            // Empty paragraphs like <p></p> cause validation problems if we just want raw string
            const html = editor.getHTML();
            // Only emit empty string if it's completely empty to bypass required validators properly
            onChange(html === '<p></p>' ? '' : html);
        },
        onBlur: () => {
            onBlur?.();
        },
        editorProps: {
            attributes: {
                class:
                    'prose max-w-none prose-slate prose-p:leading-relaxed prose-headings:font-serif focus:outline-none min-h-[250px] px-4 py-4',
            },
        },
    });

    // Sync external value changes into the editor (useful for initialization or resets)
    useEffect(() => {
        if (editor && value !== editor.getHTML()) {
            editor.commands.setContent(value);
        }
    }, [value, editor]);

    return (
        <div
            className={`rounded-xl border bg-white transition-colors duration-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 ${error ? 'border-red-300' : 'border-slate-200'
                }`}
        >
            <MenuBar editor={editor} />
            <EditorContent editor={editor} />
        </div>
    );
}
