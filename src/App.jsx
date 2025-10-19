import MyEditor from "./components/MyEditor";

function App() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-center font-serif text-3xl font-bold text-slate-800">
          Rich Text Editor
        </h1>
        <p className="mt-1 pb-4 text-center text-sm text-slate-600">
          Paste content cleanly from MS Office, Google Docs, and Excel
        </p>
        <MyEditor />
      </div>
    </div>
  );
}

export default App;
