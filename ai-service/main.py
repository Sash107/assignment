from fastapi import FastAPI
from pydantic import BaseModel
from prompt import build_prompt
import json
import os
from huggingface_hub import InferenceClient
from dotenv import load_dotenv

load_dotenv()

client = InferenceClient(
    model="deepseek-ai/DeepSeek-R1",
    provider="novita",
    token=os.getenv("HF_API_KEY")
)

app = FastAPI()

class Idea(BaseModel):
    title: str
    description: str

@app.post("/analyze")
async def analyze_idea(idea: Idea):
    messages = build_prompt(idea.title, idea.description)

    response = client.chat.completions.create(
        messages=messages,
        temperature=0.7,
    )

    content = response.choices[0].message.content

    try:
        return json.loads(content)
    except:
        return {"error": content}