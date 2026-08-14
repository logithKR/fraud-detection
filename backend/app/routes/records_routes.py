import random
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Record, User
from app.schemas import RecordCreate, RecordUpdate, RecordResponse
from app.auth.dependencies import get_current_user, require_role

router = APIRouter(prefix="/api/records", tags=["records"])

@router.get("", response_model=dict)
def list_records(
    search: Optional[str] = None,
    status: Optional[str] = None,
    severity: Optional[str] = None,
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db)
):
    query = db.query(Record)
    if status and status.upper() != "ALL":
        query = query.filter(Record.status == status.upper())
    if severity and severity.upper() != "ALL":
        query = query.filter(Record.severity == severity.upper())
    if search:
        pattern = f"%{search}%"
        query = query.filter(
            Record.title.like(pattern) |
            Record.description.like(pattern) |
            Record.ticket_code.like(pattern)
        )
    
    total = query.count()
    offset = (page - 1) * limit
    items = query.order_by(Record.updated_at.desc()).offset(offset).limit(limit).all()
    
    return {
        "total": total,
        "page": page,
        "limit": limit,
        "total_pages": (total + limit - 1) // limit if limit > 0 else 1,
        "items": items
    }

@router.get("/{record_id}", response_model=RecordResponse)
def get_record(record_id: int, db: Session = Depends(get_db)):
    r = db.query(Record).filter(Record.id == record_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="Record not found")
    return r

@router.post("", response_model=RecordResponse)
def create_record(
    payload: RecordCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if not payload.ticket_code:
        rand_num = random.randint(100, 999)
        payload.ticket_code = f"INC-{rand_num}"
    
    record = Record(
        ticket_code=payload.ticket_code,
        title=payload.title,
        description=payload.description,
        status=payload.status,
        severity=payload.severity,
        assignee=payload.assignee,
        ai_summary=payload.ai_summary or f"Created by user {current_user.username}",
        ai_category=payload.ai_category or "General IT"
    )
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

@router.put("/{record_id}", response_model=RecordResponse)
def update_record(
    record_id: int,
    payload: RecordUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    r = db.query(Record).filter(Record.id == record_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="Record not found")
    
    update_data = payload.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(r, key, value)
    
    db.commit()
    db.refresh(r)
    return r

@router.delete("/{record_id}")
def delete_record(
    record_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["admin"]))
):
    r = db.query(Record).filter(Record.id == record_id).first()
    if not r:
        raise HTTPException(status_code=404, detail="Record not found")
    db.delete(r)
    db.commit()
    return {"message": "Record deleted successfully"}

@router.post("/bulk-triage")
def bulk_triage_records(
    ticket_codes: List[str],
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role(["admin"]))
):
    updated = 0
    for code in ticket_codes:
        r = db.query(Record).filter(Record.ticket_code == code).first()
        if r:
            r.status = "TRIAGED"
            r.ai_summary = f"Bulk AI Triage performed by admin {current_user.username}"
            updated += 1
    db.commit()
    return {"message": f"Successfully triaged {updated} records", "updated_count": updated}
