import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base, SessionLocal
from app.models import User, Record, AgentRun
from app.auth.security import get_password_hash
from app.auth.routes import router as auth_router
from app.routes.agent_routes import router as agent_router
from app.routes.records_routes import router as records_router
from app.routes.metrics_routes import router as metrics_router

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Internal AI Agent Scaffold API",
    description="Full-stack AI Agent Platform with Novu-inspired UI, Reactive Engine & Trace Viewer",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routes
app.include_router(auth_router)
app.include_router(agent_router)
app.include_router(records_router)
app.include_router(metrics_router)

@app.get("/api/health")
def health_check():
    return {"status": "ok", "app": "AI Agent Platform Scaffold"}

@app.on_event("startup")
def seed_database():
    db = SessionLocal()
    try:
        # 1. Seed Users if empty
        if db.query(User).count() == 0:
            users = [
                User(username="admin", hashed_password=get_password_hash("admin123"), role="admin"),
                User(username="agent_user", hashed_password=get_password_hash("agent123"), role="agent_user"),
                User(username="viewer", hashed_password=get_password_hash("viewer123"), role="viewer"),
            ]
            db.add_all(users)
            db.commit()
            print("--> Seeded 3 default users (admin, agent_user, viewer)")

        # 2. Seed IT Incident Records if empty
        if db.query(Record).count() == 0:
            records = [
                Record(
                    ticket_code="INC-101",
                    title="Production Database Connection Pool Exhaustion",
                    description="Primary PostgreSQL cluster in US-East failing incoming connections. App servers reporting HTTP 500 errors during high traffic peak.",
                    status="OPEN",
                    severity="CRITICAL",
                    assignee="DevOps On-Call",
                    ai_summary="Pending AI Triage: High risk of cascading outage.",
                    ai_category="Infrastructure"
                ),
                Record(
                    ticket_code="INC-102",
                    title="Payment Gateway Webhook Timeout",
                    description="Stripe webhook callbacks failing with 504 Gateway Timeout on checkout confirmation endpoint.",
                    status="IN_PROGRESS",
                    severity="HIGH",
                    assignee="Sarah Jenkins",
                    ai_summary="AI Triage: Verified payment webhook queue backlog.",
                    ai_category="Integrations"
                ),
                Record(
                    ticket_code="INC-103",
                    title="SSO Authentication Service Token Expiry Bug",
                    description="Users logged out prematurely after 15 minutes due to clock skew on Okta OAuth token verification.",
                    status="TRIAGED",
                    severity="MEDIUM",
                    assignee="Alex Rivera",
                    ai_summary="AI Triage: Verified Okta token TTL configuration mismatch.",
                    ai_category="Authentication"
                ),
                Record(
                    ticket_code="INC-104",
                    title="Customer Portal Dashboard Slow Query SLA Violation",
                    description="Analytics summary query taking >12 seconds to load for enterprise tier accounts.",
                    status="RESOLVED",
                    severity="MEDIUM",
                    assignee="Michael Chen",
                    ai_summary="AI Triage: Database index added to analytics_events table.",
                    ai_category="Database"
                ),
                Record(
                    ticket_code="INC-105",
                    title="Kubernetes Worker Node Memory Leak",
                    description="Kubelet process consuming 98% RAM on worker-node-04, causing OOM-Kills on pods.",
                    status="ESCALATED",
                    severity="CRITICAL",
                    assignee="Unassigned",
                    ai_summary="AI Triage: Escalated to Infrastructure Lead due to node failure risk.",
                    ai_category="Infrastructure"
                ),
                Record(
                    ticket_code="INC-106",
                    title="Email Notification Queue Backlog",
                    description="SendGrid SMTP rate limit triggered, 4,500 transactional emails delayed in queue.",
                    status="OPEN",
                    severity="LOW",
                    assignee="DevOps On-Call",
                    ai_summary="AI Triage: Queue drain rate normal, delay estimated 20 mins.",
                    ai_category="Messaging"
                ),
                Record(
                    ticket_code="INC-107",
                    title="SSL Certificate Expiration Warning (staging.internal)",
                    description="TLS cert for staging cluster expires in 3 days. Needs auto-renewal script check.",
                    status="TRIAGED",
                    severity="LOW",
                    assignee="Alex Rivera",
                    ai_summary="AI Triage: Certbot renew cron job verified.",
                    ai_category="Security"
                ),
                Record(
                    ticket_code="INC-108",
                    title="Storage Bucket Permission Denied Error",
                    description="S3 bucket policy update restricted read access for export CSV worker role.",
                    status="IN_PROGRESS",
                    severity="HIGH",
                    assignee="Sarah Jenkins",
                    ai_summary="AI Triage: IAM role policy audit required.",
                    ai_category="Security"
                )
            ]
            db.add_all(records)
            db.commit()
            print("--> Seeded 8 default IT Incident Records")

        # 3. Seed Initial AgentRun sample trace if empty
        if db.query(AgentRun).count() == 0:
            sample_trace = [
                {"step": 1, "type": "perception", "name": "Perception & Intent Analysis", "description": "Parsed user prompt: Triage INC-101", "status": "success", "timestamp": "10:14:02"},
                {"step": 2, "type": "plan", "name": "Strategy Formulation", "description": "Calling get_incident_details and calculate_sla_impact", "status": "success", "timestamp": "10:14:03"},
                {"step": 3, "type": "tool_call", "name": "Tool Result: get_incident_details", "description": "Fetched INC-101: Production DB Connection Pool Exhaustion", "status": "success", "timestamp": "10:14:04"},
                {"step": 4, "type": "tool_call", "name": "Tool Result: calculate_sla_impact", "description": "SLA Target: 1h | Risk Score: 95% (Immediate Tier-3 Escalation)", "status": "success", "timestamp": "10:14:05"},
                {"step": 5, "type": "reflection", "name": "Confidence Reflection Pass", "description": "Confidence Score: HIGH. Verified against DB state.", "status": "success", "timestamp": "10:14:06"}
            ]
            sample_run = AgentRun(
                session_id="sess_demo_seed",
                input_prompt="Triage incident INC-101 and report SLA risk score",
                plan_trace=json.dumps(sample_trace),
                tool_calls=json.dumps([{"tool": "get_incident_details", "output": {"ticket_code": "INC-101"}}]),
                final_output="Completed automated triage for INC-101.",
                confidence="HIGH",
                status="COMPLETED",
                step_count=5,
                execution_time_ms=420
            )
            db.add(sample_run)
            db.commit()
            print("--> Seeded initial AgentRun trace")

    finally:
        db.close()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
