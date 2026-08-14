from datetime import datetime
from typing import Optional, List, Any, Dict
from pydantic import BaseModel

# Auth Schemas
class LoginRequest(BaseModel):
    username: str
    password: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str
    role: str

class UserResponse(BaseModel):
    id: int
    username: str
    role: str

# Record (Incident) Schemas
class RecordBase(BaseModel):
    title: str
    description: str
    status: str = "OPEN"
    severity: str = "MEDIUM"
    assignee: str = "Unassigned"
    ai_summary: Optional[str] = None
    ai_category: Optional[str] = "General IT"

class RecordCreate(RecordBase):
    ticket_code: Optional[str] = None

class RecordUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    severity: Optional[str] = None
    assignee: Optional[str] = None
    ai_summary: Optional[str] = None
    ai_category: Optional[str] = None

class RecordResponse(RecordBase):
    id: int
    ticket_code: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Agent Run Schemas
class AgentRunRequest(BaseModel):
    session_id: str
    prompt: str

class TraceStep(BaseModel):
    step: int
    type: str # perception, plan, tool_call, observation, reflection, final
    name: str
    description: str
    status: str # running, success, error
    timestamp: str
    data: Optional[Dict[str, Any]] = None

class AgentRunResponse(BaseModel):
    id: int
    session_id: str
    input_prompt: str
    plan_trace: Any
    tool_calls: Any
    final_output: Optional[str]
    confidence: str
    status: str
    step_count: int
    execution_time_ms: int
    created_at: datetime

    class Config:
        from_attributes = True

# Chat Message Schemas
class ChatMessageResponse(BaseModel):
    id: int
    session_id: str
    role: str
    content: str
    action_data: Optional[Any] = None
    created_at: datetime

    class Config:
        from_attributes = True

# Metrics Schema
class MetricsResponse(BaseModel):
    total_agent_runs: int
    success_rate: float
    avg_time_saved_mins: float
    escalation_rate: float
    incidents_by_status: Dict[str, int]
    incidents_by_severity: Dict[str, int]
    daily_runs_chart: List[Dict[str, Any]]
