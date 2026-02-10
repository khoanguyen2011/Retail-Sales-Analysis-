from __future__ import annotations

from .models import PageTranslation, Project, TranslationBundle


class InMemoryStore:
    def __init__(self) -> None:
        self._projects: dict[str, Project] = {}
        self._bundles: dict[str, TranslationBundle] = {}

    def list_projects(self) -> list[Project]:
        return list(self._projects.values())

    def create_project(self, project: Project) -> Project:
        self._projects[project.id] = project
        self._bundles[project.id] = TranslationBundle(
            project_id=project.id,
            pages=[
                PageTranslation(page_number=index + 1, status="idle")
                for index in range(project.page_count)
            ]
        )
        return project

    def get_bundle(self, project_id: str) -> TranslationBundle | None:
        return self._bundles.get(project_id)

    def update_page(self, project_id: str, page: PageTranslation) -> None:
        bundle = self._bundles[project_id]
        bundle.pages[page.page_number - 1] = page
        self._bundles[project_id] = bundle
