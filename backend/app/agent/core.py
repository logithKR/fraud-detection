import json
import asyncio
import time
from datetime import datetime
from sqlalchemy.orm import Session
from app.config import MOCK_MODE, OPENAI_API_KEY
from app.models import AgentRun
from app.agent.tools import (
    search_incidents,
    get_incident_details,
    update_incident_status,
    calculate_sla_impact
)
from app.agent.memory import save_chat_message
from app.agent.reflection import evaluate_confidence

async def run_agent_stream(db: Session, session_id: str, prompt: str):
    """
    Generator function yielding SSE events:
    - event: thinking
    - event: plan
    - event: tool_call
    - event: tool_result
    - event: reflection
    - event: final
    - event: done
    """
    start_time = time.time()
    save_chat_message(db, session_id=session_id, role="user", content=prompt)
    
    plan_trace = []
    tool_calls_log = []
    
    # 1. Perception Step
    step1 = {
        "step": 1,
        "type": "perception",
        "name": "Perception & Intent Analysis",
        "description": f"Parsing input prompt: '{prompt}'",
        "status": "success",
        "timestamp": datetime.utcnow().strftime("%H:%M:%S")
    }
    plan_trace.append(step1)
    yield f"event: step\ndata: {json.dumps(step1)}\n\n"
    await asyncio.sleep(0.3)
    
    # 2. Plan Step
    step2 = {
        "step": 2,
        "type": "plan",
        "name": "Strategy Formulation",
        "description": "Determining tool invocation chain: search_incidents -> get_incident_details -> calculate_sla_impact -> update_incident_status",
        "status": "success",
        "timestamp": datetime.utcnow().strftime("%H:%M:%S")
    }
    plan_trace.append(step2)
    yield f"event: step\ndata: {json.dumps(step2)}\n\n"
    await asyncio.sleep(0.4)

    # Context inspection based on prompt
    prompt_lower = prompt.lower()
    ticket_code = "INC-101"
    if "102" in prompt_lower: ticket_code = "INC-102"
    elif "103" in prompt_lower: ticket_code = "INC-103"
    elif "104" in prompt_lower: ticket_code = "INC-104"
    elif "105" in prompt_lower: ticket_code = "INC-105"

    # 3. Tool Execution Step 1: Search / Fetch
    tool1_name = "get_incident_details"
    step3_tool = {
        "step": 3,
        "type": "tool_call",
        "name": f"Tool Execution: {tool1_name}",
        "description": f"Invoking {tool1_name}(ticket_code='{ticket_code}')",
        "status": "running",
        "timestamp": datetime.utcnow().strftime("%H:%M:%S"),
        "data": {"tool": tool1_name, "args": {"ticket_code": ticket_code}}
    }
    plan_trace.append(step3_tool)
    yield f"event: step\ndata: {json.dumps(step3_tool)}\n\n"
    await asyncio.sleep(0.5)

    # Perform actual DB tool call
    inc_detail = get_incident_details(db, ticket_code)
    tool_calls_log.append({"tool": tool1_name, "input": {"ticket_code": ticket_code}, "output": inc_detail})
    
    step3_tool["status"] = "success"
    step3_tool["name"] = f"Tool Result: {tool1_name}"
    step3_tool["type"] = "observation"
    step3_tool["description"] = f"Fetched record {ticket_code}: '{inc_detail.get('title', 'Unknown')}' [Status: {inc_detail.get('status', 'OPEN')}, Severity: {inc_detail.get('severity', 'MEDIUM')}]"
    yield f"event: step\ndata: {json.dumps(step3_tool)}\n\n"
    await asyncio.sleep(0.4)

    # Save action log message to chat history
    save_chat_message(
        db,
        session_id=session_id,
        role="assistant",
        content=f"Executed tool `{tool1_name}` for ticket `{ticket_code}`",
        action_data={
            "tool": tool1_name,
            "ticket_code": ticket_code,
            "status": "success",
            "summary": f"Retrieved record: {inc_detail.get('title')}"
        }
    )

    # 4. Tool Execution Step 2: Calculate SLA / Risk
    tool2_name = "calculate_sla_impact"
    step4_tool = {
        "step": 4,
        "type": "tool_call",
        "name": f"Tool Execution: {tool2_name}",
        "description": f"Evaluating SLA breach window & risk score for '{ticket_code}'",
        "status": "running",
        "timestamp": datetime.utcnow().strftime("%H:%M:%S"),
        "data": {"tool": tool2_name, "args": {"ticket_code": ticket_code}}
    }
    plan_trace.append(step4_tool)
    yield f"event: step\ndata: {json.dumps(step4_tool)}\n\n"
    await asyncio.sleep(0.5)

    sla_result = calculate_sla_impact(db, ticket_code)
    tool_calls_log.append({"tool": tool2_name, "input": {"ticket_code": ticket_code}, "output": sla_result})

    step4_tool["status"] = "success"
    step4_tool["type"] = "observation"
    step4_tool["name"] = f"Tool Result: {tool2_name}"
    step4_tool["description"] = f"SLA Target: {sla_result.get('target_sla_hours')}h | Risk Score: {sla_result.get('risk_score_percentage')}% ({sla_result.get('recommended_action')})"
    yield f"event: step\ndata: {json.dumps(step4_tool)}\n\n"
    await asyncio.sleep(0.4)

    # 5. Tool Execution Step 3: Triage Update if requested or default
    tool3_name = "update_incident_status"
    new_st = "TRIAGED"
    if "escalate" in prompt_lower: new_st = "ESCALATED"
    elif "resolve" in prompt_lower: new_st = "RESOLVED"

    triage_summary = f"Automated AI triage completed by agent session {session_id[:8]}. Risk score: {sla_result.get('risk_score_percentage')}%. Action: {sla_result.get('recommended_action')}."
    
    step5_tool = {
        "step": 5,
        "type": "tool_call",
        "name": f"Tool Execution: {tool3_name}",
        "description": f"Mutating status of '{ticket_code}' to '{new_st}'",
        "status": "running",
        "timestamp": datetime.utcnow().strftime("%H:%M:%S"),
        "data": {"tool": tool3_name, "args": {"ticket_code": ticket_code, "new_status": new_st}}
    }
    plan_trace.append(step5_tool)
    yield f"event: step\ndata: {json.dumps(step5_tool)}\n\n"
    await asyncio.sleep(0.5)

    update_res = update_incident_status(db, ticket_code, new_st, triage_summary)
    tool_calls_log.append({"tool": tool3_name, "input": {"ticket_code": ticket_code, "new_status": new_st}, "output": update_res})

    step5_tool["status"] = "success"
    step5_tool["type"] = "observation"
    step5_tool["name"] = f"Tool Result: {tool3_name}"
    step5_tool["description"] = f"Database status updated to '{new_st}' successfully."
    yield f"event: step\ndata: {json.dumps(step5_tool)}\n\n"
    await asyncio.sleep(0.4)

    save_chat_message(
        db,
        session_id=session_id,
        role="assistant",
        content=f"Updated status for `{ticket_code}` to `{new_st}`",
        action_data={
            "tool": tool3_name,
            "ticket_code": ticket_code,
            "status": "success",
            "summary": f"Status changed to {new_st}"
        }
    )

    # 6. Reflection Pass & Final Output
    conf_eval = evaluate_confidence(prompt, tool_calls_log, triage_summary)
    step6_refl = {
        "step": 6,
        "type": "reflection",
        "name": "Confidence Reflection Pass",
        "description": f"Confidence Score: {conf_eval['score']}. {conf_eval['reasoning']}",
        "status": "success",
        "timestamp": datetime.utcnow().strftime("%H:%M:%S")
    }
    plan_trace.append(step6_refl)
    yield f"event: step\ndata: {json.dumps(step6_refl)}\n\n"
    await asyncio.sleep(0.3)

    final_text = (
        f"### Triage Assessment Completed for `{ticket_code}`\n\n"
        f"- **Ticket Title**: {inc_detail.get('title')}\n"
        f"- **Severity**: `{inc_detail.get('severity')}`\n"
        f"- **New Status**: `{new_st}`\n"
        f"- **SLA Risk Score**: `{sla_result.get('risk_score_percentage')}%` ({sla_result.get('recommended_action')})\n\n"
        f"**AI Triage Summary**: {triage_summary}"
    )

    save_chat_message(db, session_id=session_id, role="assistant", content=final_text)

    execution_time_ms = int((time.time() - start_time) * 1000)

    # Persist AgentRun entry into database
    run_record = AgentRun(
        session_id=session_id,
        input_prompt=prompt,
        plan_trace=json.dumps(plan_trace),
        tool_calls=json.dumps(tool_calls_log),
        final_output=final_text,
        confidence=conf_eval["score"],
        status="COMPLETED",
        step_count=len(plan_trace),
        execution_time_ms=execution_time_ms
    )
    db.add(run_record)
    db.commit()
    db.refresh(run_record)

    final_payload = {
        "run_id": run_record.id,
        "session_id": session_id,
        "final_output": final_text,
        "confidence": conf_eval["score"],
        "plan_trace": plan_trace,
        "execution_time_ms": execution_time_ms
    }

    yield f"event: final\ndata: {json.dumps(final_payload)}\n\n"
    yield f"event: done\ndata: {{}}\n\n"
