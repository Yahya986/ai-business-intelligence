from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from database.db import initialize_database
from database.jobs import create_jobs_table

from routes.upload import router as upload_router
from routes.datasets import router as datasets_router
from routes.dashboard import router as dashboard_router
from routes.sql import router as sql_router
from routes.eda import router as eda_router
from routes.ml import router as ml_router
from routes.pipeline import router as pipeline_router
from routes.ai import router as ai_router
from routes.jobs import router as jobs_router

load_dotenv()

initialize_database()
create_jobs_table()

app = FastAPI(
    title="AI Business Intelligence Platform",
    version="2.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(datasets_router)
app.include_router(dashboard_router)
app.include_router(sql_router)
app.include_router(eda_router)
app.include_router(ml_router)
app.include_router(pipeline_router)
app.include_router(ai_router)
app.include_router(jobs_router)


@app.get("/")
def root():
    return {
        "message": "AI Business Intelligence Platform API",
        "status": "Running",
        "version": "2.0.0"
    }