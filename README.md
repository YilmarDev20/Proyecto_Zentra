# Zentra

Aplicación web full-stack para gestión de finanzas personales y de negocio: cuentas, categorías con presupuesto mensual, movimientos, metas de ahorro, pagos recurrentes, préstamos y reportes.

---

## Stack Tecnológico

### Backend
- **FastAPI** + **Uvicorn**
- **SQLAlchemy 2.0** + **PostgreSQL** (`psycopg2-binary`)
- **Pydantic v2** & **Pydantic Settings**
- **Autenticación JWT** (`python-jose`) + **bcrypt**

### Frontend
- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS**
- **React Router 7**
- **Axios** + **Recharts** + **Sonner**

---

## Estructura del Proyecto

```text
Zentra_Project/
├── app/
│   ├── api/
│   │   ├── deps.py               # Dependencias de BD, usuario actual y rol admin
│   │   └── v1/
│   │       ├── api.py            # Enrutador central de la API v1
│   │       └── endpoints/        # Endpoints por módulo
│   ├── core/
│   │   ├── config.py             # Configuración cargada desde .env
│   │   └── security.py           # Hashing bcrypt y generación de JWT
│   ├── db/
│   │   ├── base.py               # DeclarativeBase de SQLAlchemy
│   │   └── session.py            # Engine y SessionLocal
│   ├── models/                   # Modelos ORM SQLAlchemy
│   ├── schemas/                  # Esquemas Pydantic de entrada/salida
│   ├── services/                 # Lógica de negocio
│   └── main.py                   # Punto de entrada FastAPI
├── frontend/
│   └── src/
│       ├── components/           # Componentes UI, layout y rutas protegidas
│       ├── context/              # AuthContext
│       ├── pages/                # Vistas principales (Dashboard, Cuentas, etc.)
│       ├── services/             # Cliente Axios e integración con API
│       └── types/                # Tipos TypeScript
├── static/logos/                 # Logos subidos por configuración
├── .github/workflows/            # CI/CD para backend y frontend en VPS
├── .env.example                  # Plantilla de variables de entorno
└── requirements.txt
```

---

## Configuración y Ejecución Local

### 1. Variables de entorno

Copia `.env.example` a `.env` en la raíz de `Zentra_Project/` y completa los valores:

```env
PROJECT_NAME="ZENTRA API"
DATABASE_URL=postgresql://usuario:password@localhost:5432/zentra_db
SECRET_KEY=tu_clave_secreta_generada
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
BACKEND_CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

### 2. Backend (FastAPI)

```powershell
cd Zentra_Project
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload
```

La documentación interactiva estará disponible en `http://127.0.0.1:8000/docs`.

### 3. Frontend (React + Vite)

```powershell
cd Zentra_Project\frontend
npm install
npm run dev
```

Asegúrate de definir `VITE_API_URL` en `frontend/.env` apuntando al backend (por ejemplo, `http://127.0.0.1:8000/api/v1`).

---

## Despliegue

El repositorio incluye workflows en `.github/workflows/`:
- `deploy-backend.yml`: respalda el backend en el VPS, sincroniza `app/` y reconstruye el servicio `backend` con Docker Compose.
- `deploy-frontend.yml`: compila `frontend/dist/` con Node 20, respalda la versión previa y recarga Nginx.
