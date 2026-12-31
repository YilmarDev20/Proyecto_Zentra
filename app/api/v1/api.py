from fastapi import APIRouter

from app.api.v1.endpoints import (
    categorias,
    configuracion,
    cuentas,
    login,
    metas,
    movimientos,
    prestamos,
    recurrentes,
    reportes,
    usuarios,
)

api_router = APIRouter()
api_router.include_router(usuarios.router, prefix="/usuarios", tags=["Usuarios"])
api_router.include_router(login.router, prefix="/login", tags=["Auth"])
api_router.include_router(cuentas.router, prefix="/cuentas", tags=["Cuentas"])
api_router.include_router(categorias.router, prefix="/categorias", tags=["Categorías"])
api_router.include_router(movimientos.router, prefix="/movimientos", tags=["Movimientos"])
api_router.include_router(reportes.router, prefix="/reportes", tags=["Reportes"])
api_router.include_router(metas.router, prefix="/metas", tags=["Metas"])
api_router.include_router(recurrentes.router, prefix="/recurrentes", tags=["Recurrentes"])
api_router.include_router(prestamos.router, prefix="/prestamos", tags=["Préstamos"])
api_router.include_router(configuracion.router, prefix="/configuracion", tags=["Configuración"])
