from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base, SessionLocal
from app.models import User, Item
from app.auth.security import hash_password
from app.auth.routes import router as auth_router
from app.routes.items import router as items_router

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Payment Fraud Detection API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api")
app.include_router(items_router, prefix="/api")

@app.on_event("startup")
def seed_database():
    db = SessionLocal()
    try:
        if db.query(User).count() == 0:
            db.add_all([
                User(username="admin", password_hash=hash_password("admin123"), role="admin"),
                User(username="user", password_hash=hash_password("user123"), role="user"),
            ])
            db.commit()

        if db.query(Item).count() == 0:
            db.add_all([
                Item(
                    title="Wire Transfer $14,250.00 — Flagged IP Velocity",
                    description="Impossible travel anomaly: IP in Lagos, Nigeria requesting swift settlement on Munich corporate account in 14 minutes. Velocity limit breached.",
                    status="active",
                ),
                Item(
                    title="Card Testing Micro-Auth Attack (#BIN-424242)",
                    description="14 rapid micro-authorization charges ($0.99 - $1.85) triggered across 4 online merchants in under 120s. 3D-Secure challenge enforced.",
                    status="active",
                ),
                Item(
                    title="Cross-Border High-Value Remittance $38,500.00",
                    description="Secondary alias hit on OFAC SDN watch list. Held in escrow pending enhanced due diligence and compliance officer review.",
                    status="active",
                ),
                Item(
                    title="Verified E-Commerce Checkout $129.50 — Amazon US",
                    description="Device fingerprint, tokenized biometric Apple Pay authentication, and CVV match verified. Auto-cleared with 0.02 anomaly score.",
                    status="archived",
                ),
                Item(
                    title="ACH Corporate Payroll Batch $84,900.00",
                    description="Corporate payroll origin authenticated with mutual TLS certificate and authorized batch token. Zero fraud signals detected.",
                    status="archived",
                ),
            ])
            db.commit()
    finally:
        db.close()

@app.get("/api/health")
def health():
    return {"status": "ok", "app": "Payment Fraud Detection Engine"}

