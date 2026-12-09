from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from database import get_db
from models import Regioes, Pontos_descarte 

router = APIRouter(prefix="/rotas", tags=["Rotas"])

class Pontos_descarteCreate(BaseModel):
    nome: str
    endereco: str
    regiao_id: int
    tipos_aceitos: list[str]
    horario: str
    contato: str

class Pontos_descarteUpdate(BaseModel):
    nome: str | None = None
    endereco: str | None = None
    regiao_id: int | None = None
    tipos_aceitos: list[str] | None = None
    horario: str | None = None
    contato: str | None = None


# Pontos

def get_or_404(ponto_id: int, db: Session) -> Pontos_descarte:
    p = db.query(Pontos_descarte).filter(Pontos_descarte.id == ponto_id).first()
    if not p:
        raise HTTPException(status_code=404, detail="Ponto não encontrado")
    return p

@router.get("/listar_pontos")
def listar_pontos(
    regiao: str | None = None,
    material: str | None = None,
    db: Session = Depends(get_db)
):
    query = db.query(Pontos_descarte)
    
    if regiao:
        query = query.join(Regioes).filter(Regioes.nome.ilike(f"%{regiao}%"))
        
    pontos = query.all()
    
    if material:
        material_busca = material.strip().lower()
        pontos = [
            p for p in pontos
            if any(material_busca in tipo.lower() for tipo in p.tipos_aceitos)
        ]
        
    return pontos


@router.get("/listar_regioes")
def listar_regioes(db: Session = Depends(get_db)):
    regioes = db.query(Regioes).order_by(Regioes.nome).all()
    return regioes


@router.get("/{pontos_id}")
def buscar_pontos(pontos_id: int, db: Session = Depends(get_db)):
    return get_or_404(pontos_id, db)

@router.post("/", status_code=201)
def criar_ponto(dados: Pontos_descarteCreate, db: Session = Depends(get_db)):
    novo = Pontos_descarte(**dados.model_dump())
    db.add(novo)
    db.commit()
    db.refresh(novo)
    return novo

@router.put("/{ponto_id}")
def editar_ponto(ponto_id: int, dados: Pontos_descarteUpdate, db: Session = Depends(get_db)):
    ponto = get_or_404(ponto_id, db)
    
    # Atualiza apenas os campos enviados na requisição
    for campo, valor in dados.model_dump(exclude_unset=True).items():
        setattr(ponto, campo, valor)
        
    db.commit()
    db.refresh(ponto)
    return ponto

@router.delete("/{ponto_id}")
def excluir_ponto(ponto_id: int, db: Session = Depends(get_db)):
    ponto = get_or_404(ponto_id, db)
    db.delete(ponto)
    db.commit()
    return {"mensagem": f"Ponto '{ponto.nome}' removido com sucesso."}
