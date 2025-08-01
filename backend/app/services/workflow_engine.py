# app/services/workflow_engine.py

import json
import openai
from typing import List, Dict, Any

from config import settings
from app.utils.text_utils import fetch_document_chunks  # pyright: ignore[reportMissingImports] # optional helper

openai.api_key = settings.OPENAI_API_KEY

def run_workflow_logic(components_json: str, edges_json: str, user_input: str = "") -> str:
    components = json.loads(components_json)
    edges = json.loads(edges_json)

    component_map = {comp["id"]: comp for comp in components}
    visited = set()

    def get_downstream(current_id: str) -> List[str]:
        return [edge["target"] for edge in edges if edge["source"] == current_id]

    memory = {}
    output_result = ""

    def execute_component(component_id: str, input_data: str) -> str:
        if component_id in visited:
            return memory.get(component_id, "")

        component = component_map[component_id]
        comp_type = component["type"]
        data = component.get("data", {})

        if comp_type == "UserQuery":
            response = input_data or data.get("query", "")
        elif comp_type == "KnowledgeBase":
            vector_doc_id = data.get("vector_doc_id")
            response = fetch_document_chunks(vector_doc_id) if vector_doc_id else "No document context"
        elif comp_type == "LLM":
            prompt = data.get("prompt", "").replace("{input}", input_data)
            model = data.get("model", "gpt-3.5-turbo")
            response = call_openai_chat(prompt, model=model)
        elif comp_type == "Output":
            response = input_data
            nonlocal output_result
            output_result = response
        else:
            response = f"[Unknown component type: {comp_type}]"

        visited.add(component_id)
        memory[component_id] = response

        for child_id in get_downstream(component_id):
            execute_component(child_id, response)

        return response

    # Start execution from all "UserQuery" components (can be extended)
    for comp in components:
        if comp["type"] == "UserQuery":
            execute_component(comp["id"], user_input)

    return output_result or "No Output generated."


def call_openai_chat(prompt: str, model: str = "gpt-3.5-turbo") -> str:
    try:
        res = openai.ChatCompletion.create(
            model=model,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=300
        )
        return res.choices[0].message.content.strip()
    except Exception as e:
        return f"[OpenAI Error: {str(e)}]"
