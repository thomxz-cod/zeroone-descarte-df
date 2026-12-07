from sqlalchemy import Column, Integer, String, Float, ForeignKey
from database import Base


class Regioes(Base):
    __tablename__ = "regioes"

    id   = Column(Integer, primary_key=True, index=True)
    nome = Column(String(50), unique=True, nullable=False)


class Pontos_descarte(Base):
    __tablename__ = "pontos_descarte"

    id            = Column(Integer, primary_key=True, index=True)
    nome          = Column(String(100), nullable=False)
    endereco      = Column(String(100), nullable=False)
    regiao_id     = Column(Integer, ForeignKey("regioes.id"), nullable=False)
    tipos_aceitos = Column(String(100), nullable=False)
    horario       = Column(String(100), nullable=False)
    contato       = Column(String(100), nullable=False)
