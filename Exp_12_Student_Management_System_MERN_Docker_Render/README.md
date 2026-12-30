# Student Management System

A full-stack student directory built with React, Express, and MongoDB. The interface supports listing, searching, creating, editing, and deleting student records. A multi-stage Dockerfile builds the Vite frontend and serves it from the Express backend, allowing deployment as one Docker Web Service on Render.

## Project structure

```text
Exp_12_Student_Management_System_MERN_Docker_Render/
├── backend/
│   ├── models/Student.js
│   ├── Exp_12_server.js
│   ├── package-lock.json
│   └── package.json
├── frontend/
│   ├── src/App.jsx
│   ├── src/App.css
│   ├── src/main.jsx
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
├── .dockerignore
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Requirements

- Node.js 20.19 or later and npm
- MongoDB locally for non-Docker development, or a MongoDB Atlas cluster
- Docker Desktop / Docker Engine and Docker Compose for containerized local development

## Local development

### Start the backend

In a terminal:

```bash
cd backend
npm install
```

Create `backend/.env` with a local MongoDB connection:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
```

Then start the API:

```bash
npm start
```

### Start the React development server

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). Requests to `/api` are proxied to the backend on port `3000`.

Build the frontend production bundle with:

```bash
cd frontend
npm run build
```

## Local Docker

The recommended setup starts the API and MongoDB together:

```bash
docker build -t exp12-sms-app .
docker compose up --build
```

Compose waits for MongoDB's health check before starting the API and publishes the app at `http://localhost:3000`. Test it with:

```bash
curl http://localhost:3000
curl http://localhost:3000/api/students
```

Stop the containers with Ctrl+C if Compose is attached, or run `docker compose down` in another terminal. The named `mongo_data` volume preserves data; `docker compose down -v` also deletes that volume.

## API endpoints

| Method | Path | Description | Success |
| --- | --- | --- | --- |
| `GET` | `/api/students` | List students | `200 OK`, JSON array |
| `POST` | `/api/students` | Create a student | `201 Created`, student JSON |
| `PUT` | `/api/students/:id` | Update a student by MongoDB ID | `200 OK`, updated student |
| `DELETE` | `/api/students/:id` | Delete a student by MongoDB ID | `200 OK`, confirmation and deleted student |

Student fields are `name`, `email`, `age`, `course`, and `rollNumber`. Email and roll number must be unique.

Example:

```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Maya Chen","email":"maya@example.edu","age":19,"course":"Computer Science","rollNumber":"CS-2026-014"}'
```

## Environment variables

| Variable | Local default | Description |
| --- | --- | --- |
| `PORT` | `3000` | HTTP port; Render provides this automatically |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/studentDB` for local backend; Compose uses `mongodb://mongo:27017/studentDB` | MongoDB connection string |

`.env.example` contains a placeholder Atlas URI. Never commit actual database credentials; `.env` is ignored by Git and excluded from Docker build context.

## Deploy to Render

1. Push this project to a GitHub repository. For a new repository rooted at this project, use:

   ```bash
   git init
   git add .
   git commit -m "Add Student Management System"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPOSITORY>.git
   git push -u origin main
   ```

   Replace the placeholder remote URL with your repository URL. If this project is already tracked in a larger repository, commit and push it using that repository's existing workflow.
2. Create a MongoDB Atlas cluster, add a database user, and configure Atlas Network Access to allow the Render service to connect. Prefer restricting access to the relevant outbound IP ranges when available.
3. In the Render Dashboard, choose **New + → Web Service** and connect the GitHub repository.
4. Set the service root directory to `Exp_12_Student_Management_System_MERN_Docker_Render` if the project is not at the repository root.
5. Select **Docker** as the runtime. Render will build using the project-root `Dockerfile`.
6. In the Render service's **Environment** settings, add `MONGO_URI` with the MongoDB Atlas connection string for the `studentDB` database. Do not commit the URI or put it in `Dockerfile`.
7. Leave the `PORT` environment variable unset unless explicitly required; Render supplies the listening port, and the server honors `process.env.PORT`.
8. Deploy the service. When deployment finishes, open its `onrender.com` URL; the React app is served by Express and makes same-origin requests to `/api/students`.

## Verification output

Actual npm install/build and local API smoke-test output, together with the Docker availability check and clearly labeled expected Docker output, is recorded in [`Exp_12_output.txt`](./Exp_12_output.txt).
