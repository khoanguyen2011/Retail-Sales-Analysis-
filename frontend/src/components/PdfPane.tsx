interface PdfPaneProps {
  currentPage: number;
  totalPages: number;
}

export default function PdfPane({ currentPage, totalPages }: PdfPaneProps) {
  return (
    <section className="pane">
      <div className="pane__header">
        <span>PDF Viewer</span>
        <span className="pane__meta">
          Page {currentPage} / {totalPages}
        </span>
      </div>
      <div className="pane__body pane__body--viewer">
        <div className="pdf-placeholder">
          <p>PDF preview will render here.</p>
          <p>Use Prev/Next to sync with translation.</p>
        </div>
      </div>
      <div className="pane__footer">
        <button className="button">Prev</button>
        <button className="button">Next</button>
        <button className="button">Jump to page</button>
      </div>
    </section>
  );
}
