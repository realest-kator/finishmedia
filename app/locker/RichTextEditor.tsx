"use client";

import React, { useEffect } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
  height?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
  height = "320px",
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: { class: "text-[#E2B742] underline" },
      }),
      Image,
      Placeholder.configure({
        placeholder: placeholder || "Write content…",
      }),
    ],
    content: value,
    onUpdate({ editor: e }) {
      onChange(e.getHTML());
    },
  });

  // Sync external value changes without jumping the cursor
  useEffect(() => {
    if (!editor) return;
    if (editor.getHTML() !== value) {
      editor.commands.setContent(value, { emitUpdate: false });
    }
  }, [value, editor]);

  if (!editor) return null;

  const btnBase =
    "px-2 py-1 text-xs font-medium border transition-colors cursor-pointer";
  const btnActive = `${btnBase} bg-[#F24E1E] text-white border-[#F24E1E]`;
  const btnIdle = `${btnBase} bg-white text-[#1a1a1a] border-[rgba(26,26,26,0.14)] hover:border-[#F24E1E] hover:text-[#F24E1E]`;

  const handleLink = () => {
    const url = window.prompt("Enter URL", editor.getAttributes("link").href || "");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().setLink({ href: url }).run();
  };

  const handleImage = () => {
    const url = window.prompt("Image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  return (
    <div className="space-y-0">
      <div className="flex flex-wrap gap-1 p-2 bg-[#f9f9f9] border border-[rgba(26,26,26,0.14)] border-b-0">
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={editor.isActive("bold") ? btnActive : btnIdle}
        >
          B
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={editor.isActive("italic") ? btnActive : btnIdle}
          style={{ fontStyle: "italic" }}
        >
          I
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={editor.isActive("heading", { level: 2 }) ? btnActive : btnIdle}
        >
          H2
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={editor.isActive("heading", { level: 3 }) ? btnActive : btnIdle}
        >
          H3
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={editor.isActive("bulletList") ? btnActive : btnIdle}
        >
          • List
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={editor.isActive("orderedList") ? btnActive : btnIdle}
        >
          1. List
        </button>
        <button
          type="button"
          onClick={handleLink}
          className={editor.isActive("link") ? btnActive : btnIdle}
        >
          Link
        </button>
        <button
          type="button"
          onClick={handleImage}
          className={btnIdle}
        >
          Insert Image
        </button>
        <button
          type="button"
          onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}
          className={btnIdle}
        >
          Clear
        </button>
      </div>
      <div
        style={{ minHeight: height }}
        className="border border-[rgba(26,26,26,0.14)] bg-white px-3 py-2.5 text-sm [&_.tiptap]:outline-none [&_.tiptap]:min-h-[inherit] [&_.tiptap_p]:mb-3 [&_.tiptap_h2]:text-xl [&_.tiptap_h2]:font-bold [&_.tiptap_h2]:mb-2 [&_.tiptap_h3]:text-lg [&_.tiptap_h3]:font-semibold [&_.tiptap_h3]:mb-2 [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-5 [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-5 [&_.tiptap_.is-editor-empty:first-child::before]:content-[attr(data-placeholder)] [&_.tiptap_.is-editor-empty:first-child::before]:text-[#9B9B9B] [&_.tiptap_.is-editor-empty:first-child::before]:float-left [&_.tiptap_.is-editor-empty:first-child::before]:pointer-events-none [&_.tiptap_img]:max-w-full"
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
