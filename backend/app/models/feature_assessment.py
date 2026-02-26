"""
Feature Assessment model - AI analysis results for architectural features
"""

from sqlalchemy import Column, String, Text, ForeignKey, Float, JSON, Enum as SQLEnum
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
import uuid
import enum

from app.core.database import Base


class FeatureType(str, enum.Enum):
    """Type of architectural feature"""
    SASH_WINDOW = "sash window"
    CASEMENT_WINDOW = "casement window"
    DOOR = "door"
    CORNICE = "cornice"
    ROOF_COVERING = "roof covering"
    BRICKWORK = "brickwork"
    IRONWORK = "ironwork"
    OTHER = "other"


class SignificanceLevel(str, enum.Enum):
    """Significance contribution level"""
    HIGH = "High"
    MEDIUM = "Medium"
    LOW = "Low"


class FeatureAssessment(Base):
    """Feature Assessment model"""
    __tablename__ = "feature_assessments"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    project_id = Column(UUID(as_uuid=True), ForeignKey("projects.id"), nullable=False)
    photo_id = Column(UUID(as_uuid=True), nullable=True)  # Reference to uploaded photo
    
    # Feature details
    feature_type = Column(SQLEnum(FeatureType))
    location_on_building = Column(String)  # e.g., "front elevation, first floor"
    condition_summary = Column(Text)
    
    # Period/style hypothesis
    period_style_primary = Column(String)  # e.g., "Late Georgian"
    period_style_confidence = Column(Float)  # 0.0 to 1.0
    period_style_alternatives = Column(JSON)  # List of {label, confidence}
    
    # Character-defining elements
    character_defining_elements = Column(JSON)  # List of strings
    
    # Significance
    significance_level = Column(SQLEnum(SignificanceLevel))
    significance_reasoning = Column(Text)
    
    # Evidence references
    evidence_refs = Column(JSON)  # List of evidence item IDs
    
    # AI model metadata
    model_version = Column(String, nullable=True)
    analysis_timestamp = Column(String, nullable=True)
    
    # Relationship
    project = relationship("Project", backref="feature_assessments")
