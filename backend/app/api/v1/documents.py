"""
Documents API endpoints - DAS generation and export
"""

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from uuid import UUID

from app.core.database import get_db
from app.services.document_generator import DocumentGenerator

router = APIRouter()


@router.post("/das/generate/{project_id}")
async def generate_das(
    project_id: UUID,
    db: Session = Depends(get_db)
):
    """Generate Design & Access Statement for a project"""
    # TODO: Implement DAS generation
    # - Load project data
    # - Generate sections
    # - Apply templates
    # - Return DAS sections
    
    return {
        "project_id": str(project_id),
        "das_sections": {},
        "message": "DAS generation initiated"
    }


@router.get("/das/{project_id}")
async def get_das(
    project_id: UUID,
    db: Session = Depends(get_db)
):
    """Get generated DAS for a project"""
    # TODO: Retrieve from database
    return {"project_id": str(project_id), "das_sections": {}}


@router.post("/das/{project_id}/export/docx")
async def export_das_docx(
    project_id: UUID,
    db: Session = Depends(get_db)
):
    """Export DAS as DOCX file"""
    # TODO: Generate DOCX file
    # - Load project and DAS data
    # - Apply template
    # - Generate DOCX
    # - Return file
    
    raise HTTPException(status_code=501, detail="Not implemented yet")


@router.post("/das/{project_id}/export/pdf")
async def export_das_pdf(
    project_id: UUID,
    db: Session = Depends(get_db)
):
    """Export DAS as PDF file"""
    # TODO: Generate PDF file
    raise HTTPException(status_code=501, detail="Not implemented yet")
