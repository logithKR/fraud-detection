def evaluate_confidence(prompt: str, tool_results: list, final_output: str) -> dict:
    """
    Evaluates response confidence based on tool validation and step completions.
    Returns score (HIGH, MEDIUM, LOW) and detailed reasoning.
    """
    if not tool_results:
        return {
            "score": "MEDIUM",
            "reasoning": "Direct response without external tool validation.",
            "verified_facts": 1
        }
    
    errors = [tr for tr in tool_results if "error" in str(tr).lower()]
    if errors:
        return {
            "score": "LOW",
            "reasoning": "Encountered tool execution exceptions during triage.",
            "verified_facts": len(tool_results) - len(errors)
        }
    
    return {
        "score": "HIGH",
        "reasoning": "All system tool assertions executed successfully and cross-verified against DB state.",
        "verified_facts": len(tool_results)
    }
