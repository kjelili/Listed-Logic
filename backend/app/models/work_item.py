"""
Work Item model - represents individual works in a project
"""

from sqlalchemy import Column, String, Text, ForeignKey, Enum as SQLEnum, JSON
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
import enum

from app.core.database import Base


class WorkCategory(str, enum.Enum):
    """Category of work"""
    REPAIR = "Repair"
    LIKE_FOR_LIKE_REPLACEMENT = "Like-for-like replacement"
    ALTERATION = "Alteration"
    REVERSAL = "Reversal"
    NEW_ELEMENT = "New element"


class HarmLevel(str, enum.Enum):
    """Level of heritage harm"""
    NO_HARM = "No harm"
    LESS_THAN_SUBSTANTIAL_HARM = "Less than substantial harm"
    SUBSTANTIAL_HARM = "Substantial harm"
    NOT_ASSESSED = "Not assessed"


class WorkItem(Base):
    """Work Item model"""
    __tablename__ = "work_items"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    project_id = Column(UUID(as_uuid=True), ForeignKey("projects.id"), nullable=False)
    
    # Work details
    work_category = Column(SQLEnum(WorkCategory))
    element = Column(String)  # e.g., "front elevation sash windows"
    existing_description = Column(Text)
    proposed_description = Column(Text)
    
    # Materials and methods
    materials = Column(JSON)  # List of materials with specs
    methods = Column(Text)  # Traditional techniques, contractor notes
    
    # Impact assessment
    harm_level = Column(SQLEnum(HarmLevel))
    justification_summary = Column(Text)
    mitigation = Column(JSON)  # List of mitigation measures
    
    # References
    drawings_refs = Column(JSON, nullable=True)  # List of drawing references
    evidence_refs = Column(JSON)  # List of evidence item IDs
    
    # Relationship
    project = relationship("Project", backref="work_items")
