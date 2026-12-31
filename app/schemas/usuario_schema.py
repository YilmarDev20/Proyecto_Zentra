from datetime import datetime
from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field

from app.schemas.configuracion_schema import ConfiguracionResponse


class UsuarioBase(BaseModel):
    nombre: str = Field(..., min_length=1, max_length=100)
    email: EmailStr


class UsuarioCreate(UsuarioBase):
    password: str = Field(..., min_length=8, max_length=128)


class UsuarioResponse(UsuarioBase):
    id: int
    rol: str
    fecha_creacion: datetime
    estado: bool
    configuracion: Optional[ConfiguracionResponse] = None

    model_config = ConfigDict(from_attributes=True)