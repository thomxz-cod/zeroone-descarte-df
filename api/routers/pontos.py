from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from database import get_db
from models import Regioes, Pontos_descarte 

router = APIRouter(prefix="/rotas", tags=["Rotas"])

class RegioesCreate(BaseModel):
    nome: str

class Pontos_descarteCreate(BaseModel):
    nome:           str
    endereco:       str
    regiao_id:      int = 1
    tipos_aceitos:  str
    horario:        str
    contato:        str



# Pontos

def get_or_404(ponto_id: int, db: Session) -> Pontos_descarte:
    p = db.query(Pontos_descarte).filter(Pontos_descarte.id == ponto_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Região não encontrado")
    return p

@router.get("/listar_pontos")
def listar_regioes(db: Session = Depends(get_db)):
    return db.query(Pontos_descarte).all()

@router.get("/{regioes_id}")
def buscar_regiao(regioes_id: int, db: Session = Depends(get_db)):
    return get_or_404(regioes_id, db)

@router.post("/", status_code=201)
def criar_regiao(dados: Pontos_descarteCreate, db: Session = Depends(get_db)):
    novo = Pontos_descarte(**dados.model_dump())
    db.add(novo)
    db.commit()
    db.refresh(novo)
    return novo





