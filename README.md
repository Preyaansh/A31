# A31 - Jenkins Pipeline for A27/A30

`A27` is the real app. `A30` containerized it. `A31` connects that containerized app to Jenkins using GitHub webhooks and ngrok.

## App Location

The app source is inside this repository so Jenkins can clone and build it:

- `backend/` - A27 Express/Mongo backend
- `frontend/` - A27 React frontend
- `docker-compose.yml` - A30-style container setup for Mongo, backend, and frontend
- `Jenkinsfile` - CI pipeline Jenkins runs after GitHub webhook events

## Links

- GitHub repo: `https://github.com/Preyaansh/A31`
- Jenkins dashboard: `http://localhost:8081`
- Jenkins A31 job: `http://localhost:8081/job/A31`
- A27 frontend through A31: `http://localhost:3031`
- A27 backend through A31: `http://localhost:5031`
- ngrok Jenkins URL: `https://uneffectible-sinistrorsely-florentina.ngrok-free.dev`
- GitHub webhook URL: `https://uneffectible-sinistrorsely-florentina.ngrok-free.dev/github-webhook/`
- ngrok inspector: `http://localhost:4050`

Jenkins login is disabled for this local lab instance.

## Run Locally

```bash
docker compose up -d --build
```

Open:

- `http://localhost:3031` for the frontend
- `http://localhost:5031` for the backend

## Jenkins

The Jenkins container is configured in `jenkins/docker-compose.yml`.

Start it with:

```bash
cd jenkins
docker compose up -d
```

The Jenkins job uses `Jenkinsfile` from this repo and is triggered by GitHub push webhooks.
