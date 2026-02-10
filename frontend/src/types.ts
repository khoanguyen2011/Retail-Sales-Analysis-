export type TranslationEngine = "openai" | "mock";

export interface ProjectSummary {
  id: string;
  name: string;
  sourceFile: string;
  pageCount: number;
  createdAt: string;
}

export interface PageTranslation {
  pageNumber: number;
  status: "idle" | "queued" | "translating" | "done" | "error";
  sourceText: string;
  translatedText: string;
}

export interface TranslationBundle {
  projectId: string;
  pages: PageTranslation[];
  generatedAt: string;
}
