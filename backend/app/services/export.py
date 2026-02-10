from pathlib import Path

from ..models import TranslationBundle


def export_bundle(bundle: TranslationBundle, format: str) -> str:
    output_dir = Path("./exports")
    output_dir.mkdir(parents=True, exist_ok=True)
    target = output_dir / f"{bundle.project_id}.{format}"
    target.write_text("\n\n".join(page.translated_text for page in bundle.pages))
    return str(target)
