# AI Business Intelligence Platform

A modern AI-powered business intelligence application that helps users upload datasets, generate automated analyses, and receive business insights through a clean dashboard and conversational AI experience.

Built with a FastAPI backend, a React/Vite frontend, and Gemini-powered intelligence, this project turns raw business data into actionable insights with minimal effort.

## ✨ Features

- Upload and manage business datasets
- Explore data with automated analysis workflows
- View executive-style dashboard metrics and summaries
- Generate AI-driven insights using Gemini
- Chat with the platform about uploaded data and trends
- Track background jobs and pipeline activity
- Reset or delete datasets and jobs from the UI

## 🧠 Tech Stack

### Backend
- Python
- FastAPI
- SQLite
- Pandas / Scikit-learn
- Gemini API integration

### Frontend
- React
- Vite
- React Router
- Recharts
- Axios

## 📁 Project Structure

```text
backend/
  app.py
  routes/
  services/
  database/
  uploads/
frontend/
  src/
  public/
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 2. Backend setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-2.5-flash
```

Start the API server:

```bash
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

### 3. Frontend setup

```bash
cd ../frontend
npm install
npm run dev
```

Open your browser at:

- Frontend: http://127.0.0.1:5173
- Backend API: http://127.0.0.1:8000

## 🛠️ Usage

1. Upload a dataset from the Upload page.
2. Run the analysis pipeline.
3. Explore the dashboard and AI insights.
4. Use the AI chat page to ask questions about your data.

## 🔐 Environment Variables

| Variable | Description |
| --- | --- |
| GEMINI_API_KEY | Your Google Gemini API key |
| GEMINI_MODEL | Optional Gemini model name |

## 📌 Notes

- The backend uses SQLite for local persistence.
- Uploaded files and generated analysis data are stored in the local project directories.
- This project is ideal for demos, portfolios, and experimentation with AI-driven BI workflows.

## 🤝 Contributing

Contributions are welcome. If you want to improve the platform, feel free to open an issue or submit a pull request.

## 📄 License

This project is open-source and available under the MIT License.
