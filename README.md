# StudyMate — AI-Powered Multilingual Academic Platform

> *"Every Subject. Every Book. Every Language. One Learning Platform."*

StudyMate is a free, copyright-respecting, multilingual academic platform designed for Indian university students (starting with **JNTUH**, **JNTUA**, **Osmania University**, and **GITAM University**). It connects:

`University → Course → Branch → Regulation → Semester → Subject → Unit → Topic → Textbooks → Previous Papers → AI Exam Probability & Intelligence → Practice → Student Progress`

---

## Project Structure

```text
C:\HackthonDec\
├── backend/              # Java Spring Boot 3.3.5 REST API (com.studymate)
├── frontend/             # React 18 + Vite + Tailwind CSS frontend
├── docker-compose.yml    # PostgreSQL 16 service
└── README.md
```

---

## Prerequisites

- **Node.js** 18+ (tested with v22.23.1) and **npm**
- **Java** 17+ (tested with JDK 17.0.10; compatible with Java 21+)
- **Apache Maven** 3.9+
- **PostgreSQL 16** (via Docker `docker compose up -d` or local PostgreSQL installation)

---

## 1. Database Setup (PostgreSQL)

Start PostgreSQL using Docker Compose:

```powershell
docker compose up -d
```

Or configure your own PostgreSQL database named `studymate` and export environment variables from `backend/.env.example`:
- `POSTGRES_HOST=localhost`
- `POSTGRES_PORT=5432`
- `POSTGRES_DB=studymate`
- `POSTGRES_USER=studymate`
- `POSTGRES_PASSWORD=studymate_dev_password`

Flyway automatically runs `V1__init_schema.sql` and `V2__seed_data.sql` on startup.

---

## 2. Running the Backend (Spring Boot)

```powershell
cd C:\HackthonDec\backend
```

With PostgreSQL running (default `postgres` profile):
```powershell
mvn spring-boot:run
```

If PostgreSQL is not installed locally yet, you can run the optional H2 PostgreSQL-compatibility `dev` profile for local verification:
```powershell
mvn spring-boot:run "-Dspring-boot.run.profiles=dev"
```

- API Base URL: `http://localhost:8080/api/v1`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Health Check: `http://localhost:8080/api/v1/health`

Run backend tests:
```powershell
mvn test
```

---

## 3. Running the Frontend (React + Vite)

```powershell
cd C:\HackthonDec\frontend
npm install
copy .env.example .env
npm run dev
```

- Frontend URL: `http://localhost:5173`
- Production build check: `npm run build`

---

## Initial API Endpoints (Phase 1 & Phase 2)

- `GET /api/v1/health` — Service health & active profile
- `GET /api/v1/universities` — Active university list with database-backed program counts
- `GET /api/v1/universities/{code}` — University summary by code (`JNTUH`, `JNTUA`, `OU`, `GITAM`)
- `GET /api/v1/home/summary` — Homepage summary (universities, academic levels, clearly labeled demo papers, books)
- `GET /api/v1/home/search?query=...&category=ALL|BOOKS|SUBJECTS|UNIVERSITIES|PAPERS` — Smart academic search
