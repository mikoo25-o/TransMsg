from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from config.settings import settings
from config.database import Base, engine
from routes import campaigns, accounts, translate, analytics, webhook

# Create all tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="TransMsg API",
    description="Translation & Mass Messaging Platform API",
    version="1.0.0",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routers
app.include_router(campaigns.router, prefix="/api")
app.include_router(accounts.router, prefix="/api")
app.include_router(translate.router, prefix="/api")
app.include_router(analytics.router, prefix="/api")
app.include_router(webhook.router, prefix="/api")


@app.get("/")
def root():
    return {"message": "TransMsg API is running", "docs": "/docs"}


@app.get("/api/health")
def health():
    return {"status": "ok"}
