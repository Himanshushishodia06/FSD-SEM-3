# Experiment 11: Dockerized Node.js + MongoDB App

This project runs an Express/Mongoose student API and MongoDB together in Docker. Docker Compose builds the API image and starts both containers on a shared network; the app connects to MongoDB at `mongodb://mongo:27017/studentDB`.

## Project files

```text
Exp_11_Dockerize_Node_MongoDB_App/
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── Exp_11_server.js
├── README.md
├── docker-compose.yml
├── package-lock.json
└── package.json
```

`node_modules/`, `.env`, Git metadata, log files, and `Exp_11_output.txt` are excluded from the Docker build context. `.env` and `node_modules/` are excluded from Git.

## Requirements

- Docker Desktop (Windows/macOS) or Docker Engine with Docker Compose
- Node.js and npm if installing or running the application outside Docker

## Build and run with Docker Compose

From the project directory:

```bash
docker build -t exp11-node-mongo-app .
docker images exp11-node-mongo-app
docker compose up -d --build
docker ps
curl http://localhost:3000
curl http://localhost:3000/students
```

The root endpoint returns the readiness message. A new database returns an empty JSON array from `GET /students`.

Stop and remove the app and MongoDB containers with:

```bash
docker compose down
```

The named `mongo_data` volume preserves MongoDB data when the containers are stopped. To remove the data volume too, use `docker compose down -v`.

### Run the image separately

If MongoDB is already running on the host and reachable from Docker, you can run the image with:

```bash
docker run --rm -p 3000:3000 \
  -e MONGO_URI=mongodb://host.docker.internal:27017/studentDB \
  exp11-node-mongo-app
```

## API

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| `GET` | `/` | Readiness message | `200 OK` |
| `GET` | `/students` | List students | `200 OK` with a JSON array |
| `POST` | `/students` | Create a student | `201 Created` with the created student |

Example create request:

```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","age":20,"course":"Computer Science","email":"aarav@example.com"}'
```

## Environment

For a local non-container run, copy `.env.example` to `.env` and change `MONGO_URI` to `mongodb://127.0.0.1:27017/studentDB` when MongoDB is installed on the host. Compose sets its own container environment and MongoDB URI; inside Compose, the `mongo` service name is resolvable on the shared network.

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port |
| `MONGO_URI` | `mongodb://mongo:27017/studentDB` | MongoDB connection string |

## Build and run verification

Docker was not installed or available in the execution environment (`docker executable not found.`), so image build and container requests could not be run here. `Exp_11_output.txt` records that actual check and provides the commands and expected successful responses for running where Docker is available. Docker-generated image IDs, build layers, and container names vary by host; those are explicitly not represented as actual output.

## License

This project is provided for educational use.
