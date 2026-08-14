from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import Optional
from app.database import get_db
from app.models import Item
from app.schemas import ItemCreate, ItemUpdate, ItemOut, ItemListResponse
from app.auth.dependencies import get_current_user

router = APIRouter(prefix="/items", tags=["items"])

@router.get("", response_model=ItemListResponse)
def list_items(
    q: Optional[str] = Query(None),
    status: Optional[str] = Query(None),
    skip: int = 0,
    limit: int = 50,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user),
):
    query = db.query(Item)
    if status and status.upper() != "ALL":
        query = query.filter(Item.status == status.lower())
    if q:
        search_fmt = f"%{q}%"
        query = query.filter((Item.title.like(search_fmt)) | (Item.description.like(search_fmt)))
    
    total = query.count()
    items = query.order_by(Item.id.desc()).offset(skip).limit(limit).all()
    return {"items": items, "total": total}

@router.get("/{item_id}", response_model=ItemOut)
def get_item(item_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.post("", response_model=ItemOut)
def create_item(payload: ItemCreate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    item = Item(
        title=payload.title,
        description=payload.description,
        status=payload.status or "active",
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.put("/{item_id}", response_model=ItemOut)
def update_item(item_id: int, payload: ItemUpdate, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    if payload.title is not None:
        item.title = payload.title
    if payload.description is not None:
        item.description = payload.description
    if payload.status is not None:
        item.status = payload.status
    
    db.commit()
    db.refresh(item)
    return item

@router.delete("/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db), current_user = Depends(get_current_user)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    db.delete(item)
    db.commit()
    return {"message": f"Item {item_id} deleted"}
