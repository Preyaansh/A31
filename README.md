# A31 - Jenkins Webhook Pipeline with ngrok

This assignment connects a GitHub repository to Jenkins using a webhook exposed through ngrok.

## Files

- `Jenkinsfile` - CI pipeline used by Jenkins.
- `Dockerfile` - builds the demo Node app image.
- `docker-compose.yml` - runs the app locally on `http://localhost:3031`.
- `jenkins/docker-compose.yml` - starts Jenkins in Docker Desktop.

## Start Jenkins

```bash
cd A31/jenkins
docker compose up -d --build
```

Open Jenkins:

```text
http://localhost:8081
```

Get the first admin password:

```bash
docker exec a31-jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

Install suggested plugins, then create a Pipeline job named `A31`.

This Jenkins container uses a local image with the Docker CLI installed so the
provided `Jenkinsfile` can build and smoke-test the app image.

## ngrok

Run ngrok for Jenkins:

```bash
ngrok http 8081
```

Copy the public `https://...ngrok-free.app` URL.

Current local tunnel:

```text
https://uneffectible-sinistrorsely-florentina.ngrok-free.dev
```

## GitHub Webhook

In GitHub, open:

```text
Settings -> Webhooks -> Add webhook
```

Use:

```text
Payload URL: https://YOUR-NGROK-URL/github-webhook/
Content type: application/json
Events: Just the push event
Active: enabled
```

## Jenkins Job Setup

Create a Pipeline job:

1. Definition: `Pipeline script from SCM`
2. SCM: `Git`
3. Repository URL: `https://github.com/Preyaansh/A31.git`
4. Branch: `*/main`
5. Script Path: `Jenkinsfile`
6. Build trigger: `GitHub hook trigger for GITScm polling`

After saving, push any change to GitHub. GitHub sends a webhook to ngrok, ngrok forwards it to Jenkins, and Jenkins runs the pipeline.
