from datetime import datetime
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from .models import Project, TranslationBundle
from .storage import InMemoryStore
from .services.export import export_bundle
from .services.translation import translate_page

app = FastAPI(title="Bilingual PDF Reader API")
store = InMemoryStore()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)


class ExportRequest(BaseModel):
    format: str


@app.get("/projects")
async def list_projects() -> list[Project]:
    return store.list_projects()


@app.post("/projects")
async def create_project(project: Project) -> Project:
    return store.create_project(project)


@app.get("/projects/{project_id}/bundle")
async def get_bundle(project_id: str) -> TranslationBundle:
    bundle = store.get_bundle(project_id)
    if not bundle:
        raise HTTPException(status_code=404, detail="Project not found")
    return bundle


@app.post("/projects/{project_id}/pages/{page_number}/translate")
async def translate_project_page(project_id: str, page_number: int):
    bundle = store.get_bundle(project_id)
    if not bundle:
        raise HTTPException(status_code=404, detail="Project not found")

    translated_page = translate_page(bundle, page_number)
    store.update_page(project_id, translated_page)
    return translated_page


@app.post("/projects/{project_id}/export")
async def export_project(project_id: str, payload: ExportRequest):
    bundle = store.get_bundle(project_id)
    if not bundle:
        raise HTTPException(status_code=404, detail="Project not found")

    path = export_bundle(bundle, payload.format)
    return {
        "project_id": project_id,
        "format": payload.format,
        "path": path,
        "generated_at": datetime.utcnow().isoformat()
    }
