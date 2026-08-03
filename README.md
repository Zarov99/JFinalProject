# FitTrack

A full-stack personal fitness and workout tracker. Users register, log in, and track workouts made up of exercises (sets, reps, weight).

## Stack

- **Backend**: Spring Boot 4.1 (Java 21), Spring Security with JWT auth, Spring Data JPA
- **Frontend**: Angular 22, standalone components, reactive forms
- **Database**: MySQL 8, persisted via a named Docker volume
- **Reverse proxy**: nginx, routing `/api` to the backend and `/` to the frontend

## Architecture

Four containers, orchestrated with Docker Compose:

```
                 ┌──────────┐
   client ──────▶│  nginx   │  :80
                 └────┬─────┘
                 ┌─────┴─────┐
           /api  ▼           ▼  /
      ┌─────────────┐  ┌─────────────┐
      │   backend    │  │  frontend   │
      │ (Spring Boot)│  │  (nginx +   │
      │    :8080     │  │ Angular dist)│
      └──────┬───────┘  └─────────────┘
             │
      ┌──────▼───────┐
      │      db      │
      │   (MySQL 8)  │
      │  + named vol │
      └──────────────┘
```

## Data model

- `User` — id, email, password (BCrypt), role
- `Workout` — id, name, date, notes, owner (`@ManyToOne` → User)
- `Exercise` — id, name, sets, reps, weightKg, workout (`@ManyToOne` → Workout)

One user has many workouts; one workout has many exercises. All workout/exercise access is scoped to the authenticated user — requesting another user's data returns `403 Forbidden`.

## API

```
POST   /api/v1/auth/register
POST   /api/v1/auth/authenticate

GET    /api/v1/workouts
POST   /api/v1/workouts
GET    /api/v1/workouts/{id}
PUT    /api/v1/workouts/{id}
DELETE /api/v1/workouts/{id}

GET    /api/v1/workouts/{id}/exercises
POST   /api/v1/workouts/{id}/exercises
PUT    /api/v1/exercises/{id}
DELETE /api/v1/exercises/{id}
```

Every route except `/api/v1/auth/**` requires `Authorization: Bearer <token>`.

## Running with Docker Compose

```bash
cp .env.example .env
docker compose up --build
```

Then open http://localhost. Data persists in the `mysql_data` named volume across `docker compose down` / `up` (use `docker compose down -v` to wipe it).

Edit `.env` to set `MYSQL_ROOT_PASSWORD` and `JWT_SECRET` to real values before deploying anywhere beyond your own machine.

## Local development (without Docker)

**Backend** — requires a MySQL instance reachable at the URL below:

```bash
cd backend
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/fittrack \
SPRING_DATASOURCE_USERNAME=root \
SPRING_DATASOURCE_PASSWORD=password \
./mvnw spring-boot:run
```

**Frontend** — proxies `/api` to `localhost:8080` via `proxy.conf.json`:

```bash
cd frontend
npm install
npm start
```

Then open http://localhost:4200.

## Deployment

**Railway.app**
1. Push this repo to GitHub.
2. Create a Railway project, connect the repo.
3. Add a MySQL plugin; Railway provisions `MYSQL_URL`-style env vars — map them to `SPRING_DATASOURCE_URL`/`_USERNAME`/`_PASSWORD` on the backend service.
4. Set `JWT_SECRET` on the backend service.
5. Deploy the `backend` and `frontend` (or the combined `nginx` setup) as separate Railway services, or deploy the whole `docker-compose.yml` stack if using Railway's Docker Compose support.

**Render.com**
1. Deploy `backend` as a Web Service (Docker runtime, `backend/Dockerfile`).
2. Add a managed PostgreSQL/MySQL database, or use Render's MySQL add-on; set the backend's datasource env vars accordingly.
3. Deploy `frontend` as a Static Site (`npm run build`, publish `dist/frontend/browser`), or as a Docker web service using `frontend/Dockerfile`.
4. Point the frontend's API calls at the backend's public URL (adjust the nginx/proxy config or set a build-time API base URL if not running behind a shared reverse proxy).

**AWS EC2**
1. Provision an EC2 instance, install Docker + Docker Compose.
2. Clone this repo, copy `.env.example` to `.env` with production secrets.
3. `docker compose up --build -d`.
4. Point a domain/security group at port 80 (or front it with an ALB + ACM certificate for HTTPS).
