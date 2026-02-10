import { useMemo, useState } from "react";
import TopBar from "./components/TopBar";
import PdfPane from "./components/PdfPane";
import TranslationPane from "./components/TranslationPane";
import StatusBar from "./components/StatusBar";
import { PageTranslation, TranslationEngine } from "./types";

const samplePage: PageTranslation = {
  pageNumber: 1,
  status: "idle",
  sourceText: "Sample source text extracted from page 1.",
  translatedText: "Bản dịch mẫu cho trang 1."
};

export default function App() {
  const [engine, setEngine] = useState<TranslationEngine>("openai");
  const [currentPage, setCurrentPage] = useState(1);

  const page = useMemo(
    () => ({
      ...samplePage,
      pageNumber: currentPage
    }),
    [currentPage]
  );

  return (
    <div className="app">
      <TopBar projectName="Local Project" engine={engine} onEngineChange={setEngine} />
      <main className="workspace">
        <PdfPane currentPage={currentPage} totalPages={12} />
        <TranslationPane page={page} />
      </main>
      <StatusBar message={`Ready · Engine: ${engine.toUpperCase()} · Page ${currentPage}/12`} />
      <div className="floating-controls">
        <button className="button" onClick={() => setCurrentPage((pageValue) => Math.max(1, pageValue - 1))}>
          Previous Page
        </button>
        <button className="button" onClick={() => setCurrentPage((pageValue) => pageValue + 1)}>
          Next Page
        </button>
      </div>
    </div>
  );
}
