# Project Name: Text-Editor

## Overview
A React and TinyMCE rich text editor designed to handle content pasted seamlessly from Microsoft Office, Google Docs, and Excel spreadsheets.

## Key Features
- **Source Detection**: Automatically detects pasted content from MS Office, Excel tables, and Google Docs (`docs-internal-guid`).
- **Configurable Paste Mode**: Switch between **Ask on Paste**, **Auto Clean**, and **Keep Formatting** modes without blocking workflow.
- **Content Sanitization**: Strips proprietary styling and rogue markup cleanly when cleaning pasted content.
- **Live Writing Stats**: Displays real-time plain-text word and character counts.
- **Draft Persistence & Actions**: Save/restore drafts via `localStorage`, copy plain text or HTML, and reset editor content cleanly.

## Tech Stack
ReactJS, TinyMCE (`@tinymce/tinymce-react`), Tailwind CSS, Vite

## Getting Started
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `VITE_TinyMCE_API`
3. Start development server: `npm run dev`
