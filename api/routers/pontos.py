from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional
from database import get_db
from models import Regioes, Pontos_descarte 

router = APIRouter(prefix="/pontos", tags=["Pontos"])

class RegioesCreate(BaseModel):
    nome: str

class Pontos_descarteCreate(BaseModel):
    nome:           str
    endereco:       str
    regiao_id:      int
    tipos_aceitos:  str
    horario:        str
    contato:        str

