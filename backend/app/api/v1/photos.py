"""
Photos API endpoints
"""

from fastapi import APIRouter, Depends, UploadFile, File, HTTPException
from sqlalchemy.orm import Session
from typing import List
from uuid import UUID

from app.core.database import get_db
from app.core.config import settings

router = APIRouter()


@router.post("/upload")
async def upload_photo(
    project_id: UUID,
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """Upload a photo for analysis"""
    # Validate file type
    if file.content_type not in settings.ALLOWED_IMAGE_TYPES:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed: {settings.ALLOWED_IMAGE_TYPES}"
        )
    
    # Validate file size
    contents = await file.read()
    if len(contents) > settings.MAX_UPLOAD_SIZE:
        raise HTTPException(
            status_code=400,
            detail=f"File too large. Max size: {settings.MAX_UPLOAD_SIZE} bytes"
        )
    
    # TODO: Save file to S3/storage
    # TODO: Create photo record in database
    
    return {
        "message": "Photo uploaded successfully",
        "photo_id": "uuid-here",
        "filename": file.filename
    }


@router.get("/{photo_id}")
async def get_photo(
    photo_id: UUID,
    db: Session = Depends(get_db)
):
    """Get photo details"""
    # TODO: Retrieve photo from database
    return {"photo_id": str(photo_id)}


@router.get("/project/{project_id}")
async def list_project_photos(
    project_id: UUID,
    db: Session = Depends(get_db)
):
    """List all photos for a project"""
    # TODO: Retrieve photos from database
    return {"photos": []}
