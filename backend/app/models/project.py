"""
Project model - represents a listed building consent application project
"""

from sqlalchemy import Column, String, DateTime, Enum as SQLEnum, JSON, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
import uuid
import enum

from app.core.database import Base


class ConsentType(str, enum.Enum):
    """Type of consent application"""
    LISTED_BUILDING_CONSENT = "Listed Building Consent"
    PLANNING_PERMISSION = "Planning Permission"
    BOTH = "Both"


class ListingGrade(str, enum.Enum):
    """Listing grade"""
    GRADE_I = "I"
    GRADE_II_STAR = "II*"
    GRADE_II = "II"
    UNKNOWN = "Unknown"


class UserRole(str, enum.Enum):
    """User role"""
    HOMEOWNER = "Homeowner"
    ARCHITECT = "Architect"
    AGENT = "Agent"


class Project(Base):
    """Project model"""
    __tablename__ = "projects"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Document metadata
    doc_type = Column(String, default="DesignAndAccessStatement")
    version = Column(String, default="1.0.0")
    
    # Author information
    author_name = Column(String)
    author_role = Column(SQLEnum(UserRole))
    author_org = Column(String, nullable=True)
    contact_email = Column(String, nullable=True)
    
    # Application context
    consent_type = Column(SQLEnum(ConsentType))
    lpa_name = Column(String)  # Local Planning Authority
    lpa_case_ref = Column(String, nullable=True)
    submission_date = Column(DateTime(timezone=True), nullable=True)
    
    # Site information
    address_full = Column(Text)
    postcode = Column(String)
    uprn = Column(String, nullable=True)  # Unique Property Reference Number
    nhle_list_entry_id = Column(String, nullable=True)  # National Heritage List for England
    listing_grade = Column(SQLEnum(ListingGrade))
    
    # Heritage assets
    asset_type = Column(String)  # Listed building, Conservation area, etc.
    designation_ref = Column(String, nullable=True)
    
    # Proposal
    proposal_title = Column(String)
    proposal_summary = Column(Text)
    
    # Generated content (JSON)
    das_sections = Column(JSON, nullable=True)
    validation_result = Column(JSON, nullable=True)
    
    # Status
    status = Column(String, default="draft")  # draft, review, ready_to_submit
