# Nova AI — Gemini Chatbot

A beginner-friendly chatbot built with Python Flask, HTML, CSS, JavaScript, and Google's Gemini API.

## Features
- Responsive desktop and mobile chatbot interface
- AI-generated replies from Gemini
- Conversation context sent to Gemini
- Browser conversation history using localStorage
- Clear Chat and New Chat buttons
- Separate frontend and backend folders
- API key stays on the backend

## Project structure
```text
skillinf_ai_chatbot/
├── backend/
│   ├── app.py              # Flask server and Gemini API connection
│   ├── requirements.txt    # Python dependencies
│   ├── .env.example        # Example environment variables
│   └── .gitignore          # Excludes secrets and temporary files
├── frontend/
│   ├── index.html          # Chat page structure
│   ├── style.css           # Styling and responsive layout
│   └── script.js           # Chat logic, API calls, and browser history
└── README.md               # Setup guide
```

## Run locally (Windows)

1. Install Python 3.10 or newer.
2. Open this project folder in Antigravity or VS Code.
3. Open the terminal in the project folder.
4. Create and activate a virtual environment:
   ```powershell
   py -m venv .venv
   .venv\Scripts\activate
   ```
   If `py` is unavailable, try `python`.
5. Install dependencies:
   ```powershell
   python -m pip install -r backend/requirements.txt
   ```
6. Get a Gemini API key from Google AI Studio. Copy `backend/.env.example` to a new file named `backend/.env`.
7. Open `backend/.env` and add your own key:
   ```env
   GEMINI_API_KEY=your_actual_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```
   If this model is unavailable for your API key, choose a model enabled for your account and update `GEMINI_MODEL`.
8. Start the Flask server:
   ```powershell
   python backend/app.py
   ```
9. Open `http://127.0.0.1:5000` in your browser. Keep the terminal open while using the app. Press `Ctrl+C` to stop it.

## What each file does
- `backend/app.py`: accepts messages, reads the secret key from `.env`, sends chat context to Gemini, and returns the AI response.
- `backend/requirements.txt`: lists Flask, Gemini SDK, and dotenv packages.
- `backend/.env.example`: template for the private Gemini API key and model setting.
- `backend/.gitignore`: keeps `.env`, virtual environments, and Python cache files out of Git.
- `frontend/index.html`: page layout, welcome panel, messages, and input box.
- `frontend/style.css`: colors, spacing, message bubbles, mobile layout, and animations.
- `frontend/script.js`: sends messages to Flask, displays replies, handles loading/clear actions, and stores conversation history in the browser.
- `README.md`: project overview and instructions.

## Security note
Never put your Gemini API key in HTML or JavaScript, upload `backend/.env` to GitHub, or share the key in screenshots or chat. API usage can be subject to Google account limits or charges.
