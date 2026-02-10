from datetime import datetime
from pydantic import BaseModel, Field


class PageTranslation(BaseModel):
    page_number: int
    status: str = "idle"
    source_text: str = ""
    translated_text: str = ""


class Project(BaseModel):
    id: str
    name: str
    source_file: str
    page_count: int
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


class TranslationBundle(BaseModel):
    project_id: str
    pages: list[PageTranslation]
    generated_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
