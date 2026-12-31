from typing import List
from sqlalchemy.orm import Session

from app.core.security import get_password_hash
from app.models.usuarios import Usuario
from app.schemas.usuario_schema import UsuarioCreate


def get_user_by_email(db: Session, email: str) -> Usuario | None:
    return db.query(Usuario).filter(Usuario.email == email).first()


def get_users(db: Session, skip: int = 0, limit: int = 100) -> List[Usuario]:
    return db.query(Usuario).offset(skip).limit(limit).all()


def create_user(db: Session, user: UsuarioCreate) -> Usuario:
    hashed_password = get_password_hash(user.password)
    db_user = Usuario(
        nombre=user.nombre,
        email=user.email,
        password_hash=hashed_password,
        rol="MIEMBRO",
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user