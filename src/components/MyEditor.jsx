import { Editor } from "@tinymce/tinymce-react";
import React, { useMemo, useRef, useState } from "react";
import {
  getDocumentMetrics,
  identifyPasteOrigin,
  stripFormatting,
} from "../utils/pasteSanitizer";

const DRAFT_STORAGE_KEY = "text-editor-draft";

const MyEditor = () => {
  const [content, setContent] = useState(() => localStorage.getItem(DRAFT_STORAGE_KEY) || "");
  const [pasteMode, setPasteMode] = useState("ask");
  const [statusMessage, setStatusMessage] = useState("");
  const pasteModeRef = useRef(pasteMode);
  pasteModeRef.current = pasteMode;

  const apiKey = import.meta.env.VITE_TinyMCE_API;
  const metrics = useMemo(() => getDocumentMetrics(content), [content]);

  const showTemporaryStatus = (message) => {
    setStatusMessage(message);
    setTimeout(() => setStatusMessage(""), 2500);
  };

  const handleSaveDraft = () => {
    localStorage.setItem(DRAFT_STORAGE_KEY, content);
    showTemporaryStatus("Draft saved to browser storage");
  };

  const handleCopyPlainText = async () => {
    if (!metrics.plainText) return;
    await navigator.clipboard.writeText(metrics.plainText);
    showTemporaryStatus("Copied plain text to clipboard");
  };

  const handleCopyHtml = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    showTemporaryStatus("Copied HTML markup to clipboard");
  };

  const handleDownloadText = () => {
    if (!metrics.plainText) return;
    const blob = new Blob([metrics.plainText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "document.txt";
    link.click();
    URL.revokeObjectURL(url);
    showTemporaryStatus("Downloaded document.txt");
  };

  const handleClearEditor = () => {
    setContent("");
    localStorage.removeItem(DRAFT_STORAGE_KEY);
    showTemporaryStatus("Cleared editor content and draft");
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      {!apiKey && (
        <div className="mb-3 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Set VITE_TinyMCE_API in your .env file to enable full TinyMCE cloud features.
        </div>
      )}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="paste-mode" className="font-medium text-slate-700">
            Paste Mode:
          </label>
          <select
            id="paste-mode"
            value={pasteMode}
            onChange={(e) => setPasteMode(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-slate-700"
          >
            <option value="ask">Ask on Paste</option>
            <option value="clean">Auto Clean Formatting</option>
            <option value="keep">Keep Formatting</option>
          </select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-700"
          >
            Save Draft
          </button>
          <button
            type="button"
            disabled={!metrics.plainText}
            onClick={handleCopyPlainText}
            className="disabled:opacity-50 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Copy Text
          </button>
          <button
            type="button"
            disabled={!content}
            onClick={handleCopyHtml}
            className="disabled:opacity-50 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Copy HTML
          </button>
          <button
            type="button"
            disabled={!metrics.plainText}
            onClick={handleDownloadText}
            className="disabled:opacity-50 rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
          >
            Export .txt
          </button>
          <button
            type="button"
            onClick={handleClearEditor}
            className="rounded-md border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
          >
            Clear
          </button>
        </div>
      </div>
      <Editor
        apiKey={apiKey}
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
          paste_preprocess: (_pluginApi, args) => {
            const mode = pasteModeRef.current;
            const origin = identifyPasteOrigin(args.content);
            if (mode === "keep") return;
            if (mode === "clean") {
              args.content = stripFormatting(args.content);
              showTemporaryStatus(origin ? `Auto-cleaned ${origin} paste` : "Auto-cleaned pasted text");
              return;
            }
            const sourceLabel = origin ? `Content from ${origin} detected. ` : "";
            const keepFormat = window.confirm(`${sourceLabel}Keep original formatting?`);
            if (!keepFormat) {
              args.content = stripFormatting(args.content);
            }
          },
        }}
        onEditorChange={(newContent) => setContent(newContent)}
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
        <div className="flex items-center gap-4">
          <span>Words: <strong className="text-slate-700">{metrics.words}</strong></span>
          <span>Characters: <strong className="text-slate-700">{metrics.characters}</strong></span>
        </div>
        {statusMessage && (
          <span className="font-medium text-emerald-700">{statusMessage}</span>
        )}
      </div>
    </div>
  );
};

export default MyEditor;
