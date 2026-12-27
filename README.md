<p align="center">
  <img src="./src/assets/images/icon/icon-smart-shell.webp" alt="Smart Shell" width="96" height="96">
</p>

<h1 align="center">Smart Shell · Web App</h1>

<p align="center">
  Angular frontend for Smart Shell, an electronic invoicing demo for Peru: invoices, receipts, credit notes, inventory and price lists.
</p>

<p align="center">
  <a href="https://smart-shell.bbg.pe"><img src="https://img.shields.io/badge/live_demo-smart--shell.bbg.pe-2ea44f?style=flat-square" alt="Live demo"></a>
  <img src="https://img.shields.io/badge/Angular-17-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 17">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 3">
  <img src="https://img.shields.io/badge/Angular_Material-17-3F51B5?style=flat-square&logo=angular&logoColor=white" alt="Angular Material 17">
  <img src="https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5.4">
  <img src="https://img.shields.io/badge/nginx-stable-009639?style=flat-square&logo=nginx&logoColor=white" alt="nginx">
</p>

> **Live demo:** <https://smart-shell.bbg.pe> · company `0000000001` · user `TEST` · password `1073741824` (public demo account)

## Demo

<p align="center">
  <a href="https://smart-shell.bbg.pe/assets/video/smart-shell-demo.mp4">
    <img src="./docs/demo.gif" alt="Smart Shell demo: sign in, issue an invoice, print it as PDF, credit note and dark mode" width="800">
  </a>
</p>

<p align="center"><sub>Click the preview to watch the full demo video (about 80 seconds).</sub></p>

## About

Smart Shell is a full-stack electronic invoicing demo for Peru. This repository is the **frontend**: an Angular 17
single-page app served by nginx. The same nginx proxies `/backend-api/` to the
[Spring Boot API](https://github.com/luis122448/smart-shell-springboot), so the browser only ever talks to one origin.

```mermaid
flowchart LR
    browser([Browser]) -->|HTTPS| route[Gateway API<br/>HTTPRoute]
    route --> web[nginx + Angular 17<br/>smart-shell-angular]
    web -->|"/backend-api/*"| api[Spring Boot 3.5 API<br/>smart-shell-springboot]
    api --> pg[(PostgreSQL 17<br/>smart-shell-postgres)]
    api --> mongo[(MongoDB 8.0<br/>smart-shell-mongo)]
    api --> redis[(Redis 7.2<br/>smart-shell-redis)]
    classDef current fill:#2563eb,stroke:#1e40af,color:#fff
    class web current
```

## Features

- **Two-step login**: company, user and password, then a verification code. The JWT session is protected by route guards and an HTTP error interceptor.
- **Invoices and receipts** (`F001`, `B001`): register, approve, print and download PDFs.
- **Credit notes** (`FC01`, `BC01`): pick the SUNAT catalog 09 reason and the referenced document.
- **Clients and business partners**, plus **sellers**.
- **Articles and inventory**: article catalog, internal guides and inventory taking.
- **Price lists** with Excel import and export.
- **Exchange rates** and a commercial dashboard.
- **Configuration**: branches, currencies, places of issue, document series, inventory types, warehouses.
- **English and Spanish UI** via ngx-translate (`src/assets/i18n`).
- **Light and dark themes** using Tailwind's class strategy, with a theme switcher.
- Lazy-loaded feature modules (`auth`, `billing`, `configuration`) and Angular Material/CDK tables, paginators and dialogs.

## Tech stack

| Area | Technology |
|------|------------|
| Framework | Angular 17.3, RxJS 7.8, TypeScript 5.4 |
| UI | Tailwind CSS 3, Angular Material and CDK 17, Font Awesome, ngx-spinner |
| i18n | @ngx-translate/core 15 |
| Auth | jwt-decode, ngx-cookie-service |
| Serving | nginx (stable) with a runtime-templated proxy to the API |
| Build | Node 20, multi-stage Docker image |

## Getting started locally

**Prerequisites:** Node.js 20 and the backend running on `http://localhost:8080`
(see [smart-shell-springboot](https://github.com/luis122448/smart-shell-springboot)).

```bash
git clone https://github.com/luis122448/smart-shell-angular.git
cd smart-shell-angular
npm ci
npm start            # ng serve on http://localhost:4200
```

`ng serve` uses `proxy.conf.json`, which forwards `/backend-api/*` to `http://localhost:8080/app-project/*`.
The app always calls the API at the relative path `/backend-api`, so no environment file changes are needed.

Production build: `npm run build` (output in `dist/smart-shell`).

### Docker

```bash
docker build -t smart-shell-angular .
docker run --rm -p 8081:80 \
  -e API_URL=<backend base URL, e.g. http://host:8080/app-project> \
  -e HEALTH_CHECK_URL=<backend liveness URL> \
  smart-shell-angular
```

| Variable | Description |
|----------|-------------|
| `API_URL` | Backend base URL. nginx proxies `/backend-api/` to it (injected with `envsubst` at startup) |
| `HEALTH_CHECK_URL` | Backend liveness URL. The container waits for it for up to about 60 s, then starts nginx anyway |

`docker-compose.yml` runs the same image on the external `smart-shell-net` network, with `SMART_SHELL_ANGULAR_PORT`,
`API_URL` and `HEALTH_CHECK_URL` read from `.env`.

## CI/CD and deployment

A push to `main` runs the GitLab pipeline (`.gitlab-ci.yml`). It builds the image with `docker:dind`, pushes it to
the Harbor registry (`1.1.<pipeline>` and `production` tags), runs `kubectl set image deployment/angular-deployment`,
and then checks the backend health endpoint through the new frontend proxy. In the cluster, a Gateway API HTTPRoute sends `smart-shell.bbg.pe` to this service.

The manifests and the full deployment guide are in [smart-shell-bash](https://github.com/luis122448/smart-shell-bash).
The `kubernetes/` and `jenkins/` folders in this repo are legacy.

## Related repositories

| Repository | Role | Stack |
|------------|------|-------|
| [smart-shell-bash](https://github.com/luis122448/smart-shell-bash) | Deployment hub: Kubernetes manifests, scripts, operations guide | Bash · Kubernetes · Docker Compose |
| [smart-shell-angular](https://github.com/luis122448/smart-shell-angular) | Web frontend served by nginx | Angular 17 · Tailwind CSS |
| [smart-shell-springboot](https://github.com/luis122448/smart-shell-springboot) | REST API, business rules and PDF reports | Spring Boot 3.5 · Java 17 |
| [smart-shell-postgres](https://github.com/luis122448/smart-shell-postgres) | Relational database: schema, stored procedures, seed data | PostgreSQL 17 |
| [smart-shell-mongo](https://github.com/luis122448/smart-shell-mongo) | Document store for uploaded files | MongoDB 8.0 |
| [smart-shell-redis](https://github.com/luis122448/smart-shell-redis) | Cache | Redis 7.2 |

All repositories are also hosted on GitLab under `git.bbg.pe/smart-shell`, where the CI/CD pipelines run.

## Author

**Luis Antonio Calvo Quispe** · BBG Software

- Portal: <https://bbg.pe>
- GitHub: [@luis122448](https://github.com/luis122448)
