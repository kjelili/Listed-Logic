"""
Evidence Item model - references to guidance, photos, documents
"""

from sqlalchemy import Column, String, Text, ForeignKey, DateTime, JSON, Enum as SQLEnum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
import enum

from app.core.database import Base


class EvidenceType(str, enum.Enum):
    """Type of evidence"""
    PHOTO = "Photo"
    LISTING_DESCRIPTION = "Listing description"
    GUIDANCE_EXCERPT = "Guidance excerpt"
    MEASURED_SURVEY = "Measured survey"
    DRAWING = "Drawing"
    PRECEDENT_DECISION = "Precedent decision"


class EvidenceItem(Base):
    """Evidence Item model"""
    __tablename__ = "evidence_items"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    project_id = Column(UUID(as_uuid=True), ForeignKey("projects.id"), nullable=False)
    
    # Evidence details
    evidence_type = Column(SQLEnum(EvidenceType))
    title = Column(String)
    publisher = Column(String)  # Historic England, SPAB, LPA, etc.
    date = Column(DateTime(timezone=True), nullable=True)
    url = Column(String, nullable=True)
    
    # Content
    excerpt_or_note = Column(Text)  # Short paraphrase
    relevance = Column(Text)  # What it supports
    
    # Attachment
    attachment_ref = Column(String, nullable=True)  # File name or storage ID
    
    # Relationship
    project = relationship("Project", backref="evidence_items")
