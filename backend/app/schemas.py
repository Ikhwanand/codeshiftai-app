"""Pydantic schemas for request/response models"""

from pydantic import BaseModel, Field
from typing import Optional, Literal

# Supported programming languages
SUPPORTED_LANGUAGES = Literal[
    "python",
    "javascript",
    "typescript",
    "java",
    "csharp",
    "cpp",
    "go",
    "rust",
    "ruby",
    "php",
    "swift",
    "kotlin",
]


class CodeConversionRequest(BaseModel):
    """Request model for code conversion"""

    source_code: str = Field(
        ..., min_length=1, description="The source code to convert"
    )
    source_language: SUPPORTED_LANGUAGES = Field(
        ..., description="The programming language of the source code"
    )
    target_language: SUPPORTED_LANGUAGES = Field(
        ..., description="The target programming language"
    )
    preserve_comments: bool = Field(
        default=True, description="Whether to preserve comments in the converted code"
    )

    model_config = {
        "json_schema_extra": {
            "examples": [
                {
                    "source_code": "def hello():\n  print('Hello World!')",
                    "source_language": "python",
                    "target_language": "javascript",
                    "preserve_comments": True,
                }
            ]
        }
    }


class CodeConversionResponse(BaseModel):
    """Response model for code conversion"""

    converted_code: str = Field(
        ..., description="The converted code in the target language"
    )
    source_language: str = Field(..., description="The original source language")
    target_language: str = Field(..., description="The target language")
    success: bool = Field(
        default=True, description="Whether the conversation was successful"
    )
    error: Optional[str] = Field(
        default=None, description="Error message if the conversation failed"
    )


class HealthResponse(BaseModel):
    """Health check response"""

    status: str = "healthy"
    version: str
    model: str
