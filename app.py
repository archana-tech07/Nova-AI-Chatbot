import os
from pathlib import Path
from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from google import genai

BACKEND_DIR = Path(__file__).resolve().parent
PROJECT_DIR = BACKEND_DIR.parent
FRONTEND_DIR = PROJECT_DIR / "frontend"
load_dotenv(BACKEND_DIR / ".env")

app = Flask(__name__)
MODEL_NAME = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
API_KEY = os.getenv("GEMINI_API_KEY", "").strip()

@app.get("/")
def home():
    return send_from_directory(FRONTEND_DIR, "index.html")

@app.get("/<path:filename>")
def frontend_files(filename):
    return send_from_directory(FRONTEND_DIR, filename)

@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "model": MODEL_NAME})

@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    history = data.get("history", [])
    if not message:
        return jsonify({"error": "Please type a message first."}), 400
    if len(message) > 4000:
        return jsonify({"error": "Please keep your message under 4,000 characters."}), 400
    if not isinstance(history, list):
        return jsonify({"error": "Conversation history has an invalid format."}), 400
    if not API_KEY:
        return jsonify({"error": "Gemini API key missing. Add GEMINI_API_KEY to backend/.env."}), 503

    contents = []
    for item in history[-20:]:
        if isinstance(item, dict) and item.get("role") in ("user", "model") and isinstance(item.get("text"), str):
            text = item["text"].strip()
            if text:
                contents.append({"role": item["role"], "parts": [{"text": text[:4000]}]})
    contents.append({"role": "user", "parts": [{"text": message}]})

    try:
        client = genai.Client(api_key=API_KEY)
        result = client.models.generate_content(
            model=MODEL_NAME,
            contents=contents,
            config={"system_instruction": "You are a helpful, friendly AI assistant. Give clear and accurate answers."}
        )
        answer = (result.text or "").strip() or "I couldn't generate a response. Please try again."
        return jsonify({"reply": answer})
    except Exception as exc:
        print(f"Gemini error: {type(exc).__name__}: {exc}")
        return jsonify({"error": "Could not connect to Gemini. Check your API key, internet connection, usage limits, and model name in backend/.env."}), 502

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
