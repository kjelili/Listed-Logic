"""
Project Pydantic schemas
"""

from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime
from uuid import UUID

from app.models.project import ConsentType, ListingGrade, UserRole


class ProjectBase(BaseModel):
    """Base project schema"""
    author_name: str
    author_role: UserRole
    author_org: Optional[str] = None
    contact_email: Optional[EmailStr] = None
    consent_type: ConsentType
    lpa_name: str
    lpa_case_ref: Optional[str] = None
    address_full: str
    postcode: str
    uprn: Optional[str] = None
    nhle_list_entry_id: Optional[str] = None
    listing_grade: ListingGrade
    asset_type: str
    designation_ref: Optional[str] = None
    proposal_title: str
    proposal_summary: str


class ProjectCreate(ProjectBase):
    """Schema for creating a project"""
    pass


class ProjectUpdate(BaseModel):
    """Schema for updating a project"""
    author_name: Optional[str] = None
    author_role: Optional[UserRole] = None
    author_org: Optional[str] = None
    contact_email: Optional[EmailStr] = None
    consent_type: Optional[ConsentType] = None
    lpa_name: Optional[str] = None
    lpa_case_ref: Optional[str] = None
    address_full: Optional[str] = None
    postcode: Optional[str] = None
    uprn: Optional[str] = None
    nhle_list_entry_id: Optional[str] = None
    listing_grade: Optional[ListingGrade] = None
    asset_type: Optional[str] = None
    designation_ref: Optional[str] = None
    proposal_title: Optional[str] = None
    proposal_summary: Optional[str] = None
    status: Optional[str] = None


class ProjectResponse(ProjectBase):
    """Schema for project response"""
    id: UUID
    created_at: datetime
    updated_at: Optional[datetime] = None
    status: str
    
    class Config:
        from_attributes = True
