import { TranslationEngine } from "../types";

interface TopBarProps {
  projectName: string;
  engine: TranslationEngine;
  onEngineChange: (engine: TranslationEngine) => void;
}

const engines: TranslationEngine[] = ["openai", "mock"];

export default function TopBar({ projectName, engine, onEngineChange }: TopBarProps) {
  return (
    <header className="topbar">
      <div className="topbar__group">
        <button className="button">Import PDF</button>
        <span className="topbar__label">Project:</span>
        <strong>{projectName}</strong>
      </div>
      <div className="topbar__group">
        <label className="topbar__label" htmlFor="engine">
          Translation Engine
        </label>
        <select
          id="engine"
          value={engine}
          onChange={(event) => onEngineChange(event.target.value as TranslationEngine)}
        >
          {engines.map((item) => (
            <option key={item} value={item}>
              {item.toUpperCase()}
            </option>
          ))}
        </select>
        <button className="button button--primary">Translate (Page)</button>
        <button className="button">Translate (Range)</button>
        <button className="button">Translate (All)</button>
      </div>
      <div className="topbar__group">
        <button className="button">Generate Translation File</button>
        <button className="button">Export DOCX</button>
        <button className="button">Export PDF</button>
      </div>
    </header>
  );
}
