"""
SP-T020 & SP-T021: Pydantic request/response schemas

Defines API contracts for task operations using Pydantic models.
Separate from database models to maintain clean architecture separation.
"""

from datetime import datetime
from typing import Optional
from pydantic import BaseModel, Field, ConfigDict


# SP-T020: Task creation request schema
class TaskCreateRequest(BaseModel):
    """
    Request schema for creating a new task (POST /api/v1/tasks).

    Only title and description are provided by client.
    user_id comes from JWT (not request body).
    Other fields are auto-generated.
    """

    title: str = Field(
        min_length=1,
        max_length=500,
        description="Task title (required, 1-500 characters)",
        examples=["Complete project report"],
    )

    description: Optional[str] = Field(
        default=None,
        max_length=2000,
        description="Task description (optional, max 2000 characters)",
        examples=["Finish Q4 report by Friday"],
    )

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "title": "Review documentation",
                "description": "Check API docs for completeness",
            }
        }
    )


# SP-T058: Task update request schema
class TaskUpdateRequest(BaseModel):
    """
    Request schema for updating an existing task (PATCH /api/v1/tasks/{task_id}).

    All fields are optional (partial update).
    At least one field must be provided for the update to be valid.
    """

    title: Optional[str] = Field(
        default=None,
        min_length=1,
        max_length=500,
        description="Updated task title (optional, 1-500 characters)",
        examples=["Updated task title"],
    )

    description: Optional[str] = Field(
        default=None,
        max_length=2000,
        description="Updated task description (optional, max 2000 characters)",
        examples=["Updated description"],
    )

    completed: Optional[bool] = Field(
        default=None,
        description="Updated completion status (optional)",
        examples=[True],
    )

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "title": "Updated task title",
                "description": "Updated description",
                "completed": True,
            }
        }
    )


# SP-T021: Task response schema
class TaskResponse(BaseModel):
    """
    Response schema for task operations (all endpoints).

    Represents the complete task object returned to clients.
    """

    id: int = Field(description="Task unique identifier")
    user_id: str = Field(description="Owner user ID")
    title: str = Field(description="Task title")
    description: Optional[str] = Field(default=None, description="Task description")
    completed: bool = Field(description="Completion status")
    created_at: datetime = Field(description="Creation timestamp (ISO 8601 UTC)")
    updated_at: datetime = Field(description="Last update timestamp (ISO 8601 UTC)")

    model_config = ConfigDict(
        from_attributes=True,  # Enable SQLModel -> Pydantic conversion
        json_schema_extra={
            "example": {
                "id": 123,
                "user_id": "user_abc123",
                "title": "Complete project report",
                "description": "Finish Q4 report by Friday",
                "completed": False,
                "created_at": "2026-01-08T10:30:00Z",
                "updated_at": "2026-01-08T10:30:00Z",
            }
        },
    )


# SP-T030: Pagination metadata schema
class PaginationMetadata(BaseModel):
    """
    Pagination metadata for list responses.

    Provides information about paginated results (total count, current page, etc.).
    """

    total_count: int = Field(description="Total number of tasks matching filter")
    page: int = Field(description="Current page number (1-indexed)")
    page_size: int = Field(description="Number of tasks per page")
    total_pages: int = Field(description="Total number of pages")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "total_count": 42,
                "page": 2,
                "page_size": 20,
                "total_pages": 3,
            }
        }
    )


# SP-T031: Task list response schema
class TaskListResponse(BaseModel):
    """
    Response schema for listing tasks (GET /api/v1/tasks).

    Includes both task data and pagination metadata.
    """

    tasks: list[TaskResponse] = Field(description="List of tasks")
    pagination: PaginationMetadata = Field(description="Pagination information")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "tasks": [
                    {
                        "id": 123,
                        "user_id": "user_abc123",
                        "title": "Complete project report",
                        "description": "Finish Q4 report by Friday",
                        "completed": False,
                        "created_at": "2026-01-08T10:30:00Z",
                        "updated_at": "2026-01-08T10:30:00Z",
                    }
                ],
                "pagination": {
                    "total_count": 42,
                    "page": 2,
                    "page_size": 20,
                    "total_pages": 3,
                },
            }
        }
    )


# ============================================================================
# Authentication Schemas
# ============================================================================


class SignupRequest(BaseModel):
    """
    Request schema for user registration (POST /api/v1/auth/signup).

    Validates email format and password requirements.
    """

    email: str = Field(
        min_length=1,
        max_length=255,
        description="User email address (required, valid email format)",
        examples=["user@example.com"],
    )

    password: str = Field(
        min_length=8,
        max_length=128,
        description="User password (required, minimum 8 characters)",
        examples=["SecurePass123!"],
    )

    name: Optional[str] = Field(
        default=None,
        max_length=255,
        description="User display name (optional)",
        examples=["John Doe"],
    )

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "email": "user@example.com",
                "password": "SecurePass123!",
                "name": "John Doe",
            }
        }
    )


class LoginRequest(BaseModel):
    """
    Request schema for user authentication (POST /api/v1/auth/login).
    """

    email: str = Field(
        min_length=1,
        max_length=255,
        description="User email address",
        examples=["user@example.com"],
    )

    password: str = Field(
        min_length=1,
        max_length=128,
        description="User password",
        examples=["SecurePass123!"],
    )

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "email": "user@example.com",
                "password": "SecurePass123!",
            }
        }
    )


class AuthResponse(BaseModel):
    """
    Response schema for authentication operations (signup/login).

    Returns JWT access token and user info.
    """

    access_token: str = Field(description="JWT access token")
    token_type: str = Field(default="bearer", description="Token type (always 'bearer')")
    user: "UserResponse" = Field(description="User information")

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
                "token_type": "bearer",
                "user": {
                    "id": "550e8400-e29b-41d4-a716-446655440000",
                    "email": "user@example.com",
                    "name": "John Doe",
                    "is_active": True,
                    "created_at": "2026-01-09T10:30:00Z",
                },
            }
        }
    )


class UserResponse(BaseModel):
    """
    Response schema for user information.

    Excludes sensitive fields like password_hash.
    """

    id: str = Field(description="User UUID")
    email: str = Field(description="User email address")
    name: Optional[str] = Field(default=None, description="User display name")
    is_active: bool = Field(description="Account active status")
    created_at: datetime = Field(description="Account creation timestamp")

    model_config = ConfigDict(
        from_attributes=True,
        json_schema_extra={
            "example": {
                "id": "550e8400-e29b-41d4-a716-446655440000",
                "email": "user@example.com",
                "name": "John Doe",
                "is_active": True,
                "created_at": "2026-01-09T10:30:00Z",
            }
        },
    )


class MessageResponse(BaseModel):
    """
    Generic message response for operations without data return.
    """

    message: str = Field(description="Response message")

    model_config = ConfigDict(
        json_schema_extra={"example": {"message": "Operation successful"}}
    )
