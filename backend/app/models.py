from datetime import datetime
import json
from sqlalchemy import Column, Integer, String, Text, DateTime, Float
from app.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="agent_user") # admin, agent_user, viewer
    created_at = Column(DateTime, default=datetime.utcnow)

class Record(Base):
    __tablename__ = "records"

    id = Column(Integer, primary_key=True, index=True)
    ticket_code = Column(String, unique=True, index=True, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    status = Column(String, default="OPEN") # OPEN, IN_PROGRESS, TRIAGED, RESOLVED, ESCALATED
    severity = Column(String, default="MEDIUM") # LOW, MEDIUM, HIGH, CRITICAL
    assignee = Column(String, default="Unassigned")
    ai_summary = Column(Text, nullable=True)
    ai_category = Column(String, default="General IT")
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

class AgentRun(Base):
    __tablename__ = "agent_runs"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True, nullable=False)
    input_prompt = Column(Text, nullable=False)
    plan_trace = Column(Text, default="[]") # JSON array of step objects
    tool_calls = Column(Text, default="[]") # JSON array of tool execution objects
    final_output = Column(Text, nullable=True)
    confidence = Column(String, default="HIGH") # HIGH, MEDIUM, LOW
    status = Column(String, default="COMPLETED") # COMPLETED, FAILED, ESCALATED
    step_count = Column(Integer, default=1)
    execution_time_ms = Column(Integer, default=450)
    created_at = Column(DateTime, default=datetime.utcnow)

class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(String, index=True, nullable=False)
    role = Column(String, nullable=False) # user, assistant, system, tool
    content = Column(Text, nullable=False)
    action_data = Column(Text, nullable=True) # JSON object for tool action cards
    created_at = Column(DateTime, default=datetime.utcnow)
