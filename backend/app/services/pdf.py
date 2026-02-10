from pathlib import Path


def detect_pdf_type(path: Path) -> str:
    return "text-based"


def extract_text_per_page(path: Path, page_count: int) -> list[str]:
    return [f"Extracted text from page {page + 1}." for page in range(page_count)]
