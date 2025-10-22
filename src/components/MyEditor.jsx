import { Editor } from "@tinymce/tinymce-react";
import React, { useMemo, useRef, useState } from "react";
import {
  getDocumentMetrics,
  identifyPasteOrigin,
  stripFormatting,
} from "../utils/pasteSanitizer";

const DRAFT_STORAGE_KEY = "text-editor-draft";

const MyEditor = () => {
  const [content, setContent] = useState("");
  const [pasteMode, setPasteMode] = useState("ask");
  const [statusMessage, setStatusMessage] = useState("");
  const pasteModeRef = useRef(pasteMode);
  pasteModeRef.current = pasteMode;

  const metrics = useMemo(() => getDocumentMetrics(content), [content]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <Editor
        apiKey={import.meta.env.VITE_TinyMCE_API}
        value={content}
        init={{
          height: 540,
          menubar: false,
          plugins: [
            "advlist", "autolink", "lists", "link", "image", "charmap",
            "preview", "anchor", "searchreplace", "visualblocks", "code",
            "fullscreen", "insertdatetime", "media", "table", "help", "wordcount",
          ],
          toolbar:
            "undo redo | blocks | bold italic forecolor | alignleft aligncenter " +
            "alignright alignjustify | bullist numlist outdent indent | removeformat | help",
          statusbar: false,
        }}
        onEditorChange={(newContent) => setContent(newContent)}
      />
    </div>
  );
};

export default MyEditor;
