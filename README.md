# RoastTherapy 🔥🤖

[![CI](https://github.com/harshith1432/Roster-therapy/actions/workflows/ci.yml/badge.svg)](https://github.com/harshith1432/Roster-therapy/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE) ![Python](https://img.shields.io/badge/python-3.12-blue.svg)

**RoastTherapy** is an AI-powered funny roasting and stress-relief platform. Rather than taking life’s minor inconveniences too seriously, RoastTherapy turns your complaints, situations, or mistakes into hilarious, ego-checking, sarcastic roasts. It's designed to help you laugh off the stress!

## ✨ Features

- **Text & Voice Input:** Type out your problems or use the built-in browser microphone recording to speak directly to the AI.
- **Dynamic AI Roasting:** Powered by the **Hugging Face Inference API** (`zephyr-7b-beta`), every roast is generated in real-time. No repetitive templates!
- **Adjustable Intensity Levels:** 
  - Level 1: Friendly Tease 
  - Level 2: Medium Roast
  - Level 3: Savage Roast
- **Audio Output:** Text-to-Speech integration using `gTTS`. Read your roasts and literally *hear* the AI judging your life choices.
- **Mental Health Safety Filter:** Humor should be safe. A built-in interception layer detects sensitive keywords (depression, self-harm, trauma) and instantly replaces the roasting logic with supportive, empathetic messages.
- **Roast History (Wall of Shame):** All generated roasts are stored in a PostgreSQL database so you can look back and reflect on how badly the AI roasted you.
- **Modern Premium UI:** A beautiful dark-themed interface featuring glassmorphism elements, CSS gradients, dynamic background blobs, and smooth micro-animations.

## 🛠️ Tech Stack

### Frontend
- **HTML5 & CSS3:** Vanilla CSS, CSS Variables, Glassmorphism design (`backdrop-filter`)
- **JavaScript:** Vanilla JS, Fetch API, Web Speech API (for voice input)

### Backend
- **Python / Flask:** Core routing and API framework.
- **Database:** PostgreSQL (using [Neon](https://neon.tech/) Serverless Postgres).
- **ORM:** SQLAlchemy / Flask-SQLAlchemy.
- **AI Integrations:** `huggingface_hub` (for invoking LLMs).
- **Voice Integrations:** `gTTS` (Google Text-to-Speech for generating MP3 responses).

## 🚀 Getting Started

Follow these instructions to run the RoastTherapy project on your local machine.

### Prerequisites
- Python 3.8+ 
- A [Hugging Face](https://huggingface.co/) free account to get an API Token.
- A PostgreSQL database (e.g. [Neon](https://neon.tech/)).

### 1. Installation

1. Navigate to the project directory:
```bash
cd "d:\projects softwares\100 DAYS PROGRAM\RoastTherapy"
```

2. Install the required Python dependencies:
```bash
pip install -r requirements.txt
```

### 2. Environment Variables

Create a file named `.env` in the root of your project directory, and add the following context. Make sure you insert your actual connection string and HF API key.

```env
# Example .env file mapping
DATABASE_URL=postgresql://<user>:<password>@<db-host>.aws.neon.tech/neondb?sslmode=require&channel_binding=require
HUGGINGFACE_API_KEY=hf_YourHuggingFaceApiKeyGoesHere
```

### 3. Run the Application

Start the Flask development server:

```bash
python app.py
```

The database configuration will automatically be detected and configured, and the tables (`users`, `roast_history`, `settings`) will dynamically build themselves if they don't already exist.

Open your web browser and go to:
**[http://localhost:5000](http://localhost:5000)**

## 📂 Project Structure

```bash
roast-therapy/
│
├── static/
│   ├── css/
│   │   └── style.css            # Premium dark theme & glassmorphism UI
│   ├── js/
│   │   └── script.js            # Fetch calls, UI logic, Web Speech API
│   └── audio/                   # Dynamically generated MP3s from gTTS
│
├── templates/
│   ├── index.html               # Main roast generation page
│   └── history.html             # Wall of shame history log
│
├── .env                         # Environment variables (Database & API Keys)
├── app.py                       # Main Flask web application
├── models.py                    # SQLAlchemy database schemas
├── requirements.txt             # Python dependencies
├── roast_engine.py              # Filtering and Hugging Face AI text generation
├── voice_engine.py              # Text-to-speech audio handling (gTTS)
└── README.md                    # Project documentation
```

## 🧠 Using the AI Model

The application uses the `HuggingFaceH4/zephyr-7b-beta` model. It passes context about the required intensity along with the user's input natively through the `huggingface_hub` Python SDK to avoid routing/endpoint deprecation issues. 

## ❤️ Safety First 

The internal **Mental Health Filter** (`roast_engine.py`) uses a dictionary of triggering patterns. If it reads something concerning, it aborts the generation algorithm entirely, logs no payload to the public API, and instead renders an uplifting response from a predefined safe-list. 
