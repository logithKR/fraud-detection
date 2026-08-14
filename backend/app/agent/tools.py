from sqlalchemy.orm import Session
from app.models import Record

def search_incidents(db: Session, query: str = None, status: str = None, severity: str = None):
    """Search IT incident records with filters."""
    q = db.query(Record)
    if status and status.upper() != "ALL":
        q = q.filter(Record.status == status.upper())
    if severity and severity.upper() != "ALL":
        q = q.filter(Record.severity == severity.upper())
    if query:
        search_pattern = f"%{query}%"
        q = q.filter(Record.title.like(search_pattern) | Record.description.like(search_pattern) | Record.ticket_code.like(search_pattern))
    
    results = q.all()
    return [
        {
            "id": r.id,
            "ticket_code": r.ticket_code,
            "title": r.title,
            "status": r.status,
            "severity": r.severity,
            "assignee": r.assignee,
            "created_at": r.created_at.isoformat() if r.created_at else None
        }
        for r in results
    ]

def get_incident_details(db: Session, ticket_code: str):
    """Retrieve full detail for a specific incident by ticket_code."""
    r = db.query(Record).filter(Record.ticket_code == ticket_code).first()
    if not r:
        return {"error": f"Ticket {ticket_code} not found."}
    return {
        "id": r.id,
        "ticket_code": r.ticket_code,
        "title": r.title,
        "description": r.description,
        "status": r.status,
        "severity": r.severity,
        "assignee": r.assignee,
        "ai_summary": r.ai_summary,
        "ai_category": r.ai_category,
        "created_at": r.created_at.isoformat() if r.created_at else None,
        "updated_at": r.updated_at.isoformat() if r.updated_at else None
    }

def update_incident_status(db: Session, ticket_code: str, new_status: str, ai_summary: str = None):
    """Update status and AI summary of a ticket."""
    r = db.query(Record).filter(Record.ticket_code == ticket_code).first()
    if not r:
        return {"error": f"Ticket {ticket_code} not found."}
    
    r.status = new_status.upper()
    if ai_summary:
        r.ai_summary = ai_summary
    db.commit()
    db.refresh(r)
    return {
        "success": True,
        "ticket_code": r.ticket_code,
        "new_status": r.status,
        "ai_summary": r.ai_summary
    }

def calculate_sla_impact(db: Session, ticket_code: str):
    """Calculate potential SLA violation risk and escalation priority score."""
    r = db.query(Record).filter(Record.ticket_code == ticket_code).first()
    if not r:
        return {"error": f"Ticket {ticket_code} not found."}
    
    sla_hours = {"CRITICAL": 1, "HIGH": 4, "MEDIUM": 24, "LOW": 72}.get(r.severity, 24)
    risk_score = 95 if r.severity == "CRITICAL" else (75 if r.severity == "HIGH" else 30)
    
    return {
        "ticket_code": r.ticket_code,
        "severity": r.severity,
        "target_sla_hours": sla_hours,
        "risk_score_percentage": risk_score,
        "recommended_action": "Immediate Tier-3 Escalation" if risk_score > 70 else "Standard Queue Triage"
    }

# Tool Registry Schema Definitions
TOOL_SCHEMAS = [
    {
        "name": "search_incidents",
        "description": "Search incident records by query, status, or severity",
        "parameters": {
            "query": "Optional text query",
            "status": "OPEN | IN_PROGRESS | TRIAGED | RESOLVED | ESCALATED",
            "severity": "LOW | MEDIUM | HIGH | CRITICAL"
        }
    },
    {
        "name": "get_incident_details",
        "description": "Fetch detailed description and state of a single ticket",
        "parameters": {
            "ticket_code": "e.g. INC-101"
        }
    },
    {
        "name": "update_incident_status",
        "description": "Change status of a ticket and record AI triage summary",
        "parameters": {
            "ticket_code": "e.g. INC-101",
            "new_status": "TRIAGED | RESOLVED | ESCALATED | IN_PROGRESS",
            "ai_summary": "Triage rationale summary"
        }
    },
    {
        "name": "calculate_sla_impact",
        "description": "Evaluate SLA breach risk and priority escalation score",
        "parameters": {
            "ticket_code": "e.g. INC-101"
        }
    }
]
