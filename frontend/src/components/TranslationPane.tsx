import { PageTranslation } from "../types";

interface TranslationPaneProps {
  page: PageTranslation;
}

export default function TranslationPane({ page }: TranslationPaneProps) {
  return (
    <section className="pane">
      <div className="pane__header">
        <span>Translation Panel</span>
        <span className={`status status--${page.status}`}>
          {page.status.toUpperCase()}
        </span>
      </div>
      <div className="pane__body pane__body--translation">
        <div>
          <h4>Source Text</h4>
          <p className="text-block">{page.sourceText || "(extracting text)"}</p>
        </div>
        <div>
          <h4>Translated Text</h4>
          <p className="text-block">{page.translatedText || "(pending translation)"}</p>
        </div>
      </div>
      <div className="pane__footer">
        <button className="button">Translate</button>
        <button className="button">Re-translate</button>
        <button className="button">Copy Text</button>
      </div>
    </section>
  );
}
