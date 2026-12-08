import { useRef, useEffect, useCallback } from "react";
import { Bold, Italic, List, Type } from "lucide-react";

function ToolbarBtn({ onMouseDown, title, children, separator }) {
  if (separator) return <div className="w-px h-5 bg-white/10 mx-1 self-center" />;
  return (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => { e.preventDefault(); onMouseDown(); }}
      className="flex items-center justify-center min-w-[32px] h-8 px-2 rounded text-[11px] font-bold text-gray-400 hover:text-white hover:bg-white/10 transition-all"
    >
      {children}
    </button>
  );
}

export default function RichTextEditor({ value, onChange, placeholder = "Begin writing your article content here..." }) {
  const editorRef = useRef(null);
  const isComposing = useRef(false);

  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.innerHTML = value || "";
    }
  }, []);

  const exec = useCallback((cmd, val = null) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, val);
    if (editorRef.current && onChange) onChange(editorRef.current.innerHTML);
  }, [onChange]);

  const handleInput = useCallback(() => {
    if (!isComposing.current && editorRef.current && onChange) {
      onChange(editorRef.current.innerHTML);
    }
  }, [onChange]);

  const tools = [
    { label: "H2", title: "Heading 2", action: () => exec("formatBlock", "h2") },
    { label: "H3", title: "Heading 3", action: () => exec("formatBlock", "h3") },
    { separator: true },
    { icon: <Bold size={13} />, title: "Bold", action: () => exec("bold") },
    { icon: <Italic size={13} />, title: "Italic", action: () => exec("italic") },
    { separator: true },
    { icon: <List size={13} />, title: "Bullet List", action: () => exec("insertUnorderedList") },
    { label: "1.", title: "Numbered List", action: () => exec("insertOrderedList") },
    { separator: true },
    { label: "❝", title: "Blockquote", action: () => exec("formatBlock", "blockquote") },
    { icon: <Type size={13} />, title: "Normal Paragraph", action: () => exec("formatBlock", "p") },
    { label: "✕", title: "Clear Formatting", action: () => exec("removeFormat") },
  ];

  return (
    <div className="border border-white/10 rounded-sm overflow-hidden focus-within:border-[#d4af37] transition-colors duration-200">
      {/* Toolbar */}
      <div className="flex items-center flex-wrap gap-0.5 px-3 py-2 bg-[#111] border-b border-white/10">
        {tools.map((t, i) =>
          t.separator ? (
            <ToolbarBtn key={i} separator />
          ) : (
            <ToolbarBtn key={i} title={t.title} onMouseDown={t.action}>
              {t.icon || t.label}
            </ToolbarBtn>
          )
        )}
      </div>

      {/* Editable Area */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onInput={handleInput}
        onCompositionStart={() => { isComposing.current = true; }}
        onCompositionEnd={() => { isComposing.current = false; handleInput(); }}
        className={[
          "min-h-[300px] px-5 py-4 text-sm leading-7 outline-none bg-white/[0.02] text-gray-200",
          "[&_h2]:font-serif [&_h2]:text-white [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-6 [&_h2]:mb-3 [&_h2]:leading-tight",
          "[&_h3]:font-serif [&_h3]:text-white [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:mt-5 [&_h3]:mb-2",
          "[&_strong]:text-[#d4af37] [&_b]:text-[#d4af37]",
          "[&_em]:text-gray-400 [&_em]:italic [&_i]:text-gray-400 [&_i]:italic",
          "[&_p]:mb-4 [&_p]:text-gray-300",
          "[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-1 [&_ul>li]:text-gray-300",
          "[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4 [&_ol]:space-y-1 [&_ol>li]:text-gray-300",
          "[&_blockquote]:border-l-2 [&_blockquote]:border-[#d4af37]/40 [&_blockquote]:pl-5 [&_blockquote]:my-4 [&_blockquote]:text-gray-400 [&_blockquote]:italic [&_blockquote]:bg-white/[0.02] [&_blockquote]:py-2 [&_blockquote]:rounded-r",
          "empty:before:content-[attr(data-placeholder)] empty:before:text-gray-700 empty:before:pointer-events-none",
        ].join(" ")}
      />
    </div>
  );
}
