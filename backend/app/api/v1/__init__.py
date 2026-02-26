"""
API v1 routes
"""

from fastapi import APIRouter

from app.api.v1 import projects, photos, analysis, documents

router = APIRouter()

# Include sub-routers
router.include_router(projects.router, prefix="/projects", tags=["projects"])
router.include_router(photos.router, prefix="/photos", tags=["photos"])
router.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
router.include_router(documents.router, prefix="/documents", tags=["documents"])
