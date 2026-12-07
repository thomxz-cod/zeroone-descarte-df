from fastapi import FastAPI
from database import engine, Base
from routers import pontos
from fastapi.middleware.cors import CORSMiddleware
from popular_banco import popular_banco

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="API Projeto Final",
    version="1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

popular_banco()

app.include_router(pontos.router)

@app.get("/")
def raiz():
    return {"status": "online", "docs": "/docs", "versao": "1.0"}
