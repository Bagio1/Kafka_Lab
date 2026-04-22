# Restaurant Reviews Project

This project is a small microservice system built with Docker Compose.

## How It Works

The system has 5 main parts:

- `frontend`: simple web page for testing the project
- `api-service`: receives review requests from the user
- `kafka`: message broker between services
- `data-service`: reads messages from Kafka and saves them
- `postgres`: stores restaurants and reviews in the database

## Simple Flow

1. The user sends a review to `api-service`.
2. `api-service` checks the request and sends an event to Kafka.
3. `data-service` reads the event from Kafka.
4. `data-service` saves the restaurant and review in PostgreSQL.
5. The user can search reviews and open reports through the API.

## Main URLs

- Frontend: `http://localhost:3000`
- API: `http://localhost:8080`
- API health: `http://localhost:8080/health`
- Kafka UI: `http://localhost:8085`

## Run

```powershell
docker compose up --build -d
```

## Stop

```powershell
docker compose down
```
