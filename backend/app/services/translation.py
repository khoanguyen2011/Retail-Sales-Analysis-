from datetime import datetime

from ..models import PageTranslation, TranslationBundle


def translate_page(bundle: TranslationBundle, page_number: int) -> PageTranslation:
    page = bundle.pages[page_number - 1]
    source = page.source_text or f"Extracted text for page {page_number}."
    translated = f"[VI] {source}"
    return PageTranslation(
        page_number=page_number,
        status="done",
        source_text=source,
        translated_text=translated
    )


def refresh_bundle_timestamp(bundle: TranslationBundle) -> TranslationBundle:
    bundle.generated_at = datetime.utcnow().isoformat()
    return bundle
