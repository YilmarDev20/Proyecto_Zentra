import os
from pathlib import Path
from fastapi import HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.core.security import get_password_hash, verify_password
from app.models.configuracion import Configuracion
from app.models.usuarios import Usuario
from app.schemas.configuracion_schema import ChangePassword, ConfiguracionUpdate

ALLOWED_LOGO_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp"}
MAX_LOGO_SIZE_BYTES = 2 * 1024 * 1024  # 2 MB
UPLOAD_DIR = Path("static/logos")


def get_config(db: Session, usuario_id: int) -> Configuracion:
    config = db.query(Configuracion).filter(Configuracion.usuario_id == usuario_id).first()
    if not config:
        config = Configuracion(usuario_id=usuario_id, nombre_negocio="Mi Negocio Zentra")
        db.add(config)
        db.commit()
        db.refresh(config)
    return config


def update_config(db: Session, usuario_id: int, data: ConfiguracionUpdate) -> Configuracion:
    config = get_config(db, usuario_id)
    config.nombre_negocio = data.nombre_negocio
    config.moneda_simbolo = data.moneda_simbolo
    db.commit()
    db.refresh(config)
    return config


def upload_logo(db: Session, usuario_id: int, file: UploadFile) -> Configuracion:
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="El archivo debe ser una imagen válida",
        )

    ext = Path(file.filename or "").suffix.lower()
    if ext not in ALLOWED_LOGO_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Formato no permitido. Usa PNG, JPG, JPEG o WEBP",
        )

    content = file.file.read(MAX_LOGO_SIZE_BYTES + 1)
    if len(content) > MAX_LOGO_SIZE_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="El logo no debe superar los 2 MB",
        )

    os.makedirs(UPLOAD_DIR, exist_ok=True)
    filename = f"logo_user_{usuario_id}{ext}"
    file_path = UPLOAD_DIR / filename
    with open(file_path, "wb") as buffer:
        buffer.write(content)

    config = get_config(db, usuario_id)
    config.logo_url = f"/static/logos/{filename}"
    db.commit()
    db.refresh(config)
    return config


def change_password(db: Session, usuario_id: int, data: ChangePassword) -> dict:
    user = db.query(Usuario).filter(Usuario.id == usuario_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    if not verify_password(data.current_password, user.password_hash):
        raise HTTPException(status_code=400, detail="La contraseña actual es incorrecta")

    if data.new_password != data.confirm_password:
        raise HTTPException(status_code=400, detail="Las nuevas contraseñas no coinciden")

    user.password_hash = get_password_hash(data.new_password)
    db.commit()
    return {"mensaje": "Contraseña actualizada correctamente"}