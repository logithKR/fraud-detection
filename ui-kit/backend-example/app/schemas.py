from pydantic import BaseModel
from datetime import datetime
from typing import Optional, List

class UserOut(BaseModel):
    id: int
    username: str
    role: str

    class Config:
        from_attributes = True

class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut

class ItemCreate(BaseModel):
    title: str
    description: str
    status: Optional[str] = "active"

class ItemUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None

class ItemOut(BaseModel):
    id: int
    title: str
    description: str
    status: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

class ItemListResponse(BaseModel):
    items: List[ItemOut]
    total: int
