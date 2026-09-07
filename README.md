# MedIQ — FIFO Queue Management System (Microservices)

A microservices-based queue management system for a medical practice, ensuring patients are served First-Come, First-Served (FIFO) with real-time updates via WebSockets — including a hand-built reverse proxy gateway.

![System Screenshot](docs/screenshotmain.png)

## 🏗️ Microservices Architecture

| Service | Port | Role |
|---|---|---|
| **Gateway** | 8000 | Hand-built reverse proxy — dynamically routes requests and static files to the correct microservice based on the URL path |
| **Server** | 8003 | Manages the FIFO queue (custom `Queue` class) and broadcasts real-time updates over WebSockets |
| **Patient** | 8001 | Patient-facing UI — "Take a Number" button, receives live queue updates |
| **Receptionist** | 8002 | Receptionist UI — "Call Patient" button, dequeues the next patient |

Access via the gateway:
- `http://localhost:8000/patients` → Patient service
- `http://localhost:8000/receptionist` → Receptionist service
- `http://localhost:8000/server` → Server service

## 🚀 Features

- **Hand-rolled reverse proxy gateway** — no proxy library used; the gateway dynamically forwards both API requests and static assets (`stylesheets`, `public`, `app.js`) to the correct service using a generic `/:service` route parameter and native `fetch`
- **FIFO queue** implemented as a proper data structure (`enqueue`, `dequeue`, `peek`, `isEmpty`) — not just inline array operations
- **Real-time updates** via WebSockets (`ws` library): both the patient and receptionist interfaces receive live queue changes without polling
- **Random ticket numbers** (0–1000) generated when a patient takes a number
- **Ping endpoint** (`/ping`) on the gateway for basic health checking

## 🛠 Tech Stack

- Node.js, Express.js
- WebSockets (`ws`)
- EJS for server-rendered views
- `concurrently` + `nodemon` for running all four services together in development

## 📂 Project Structure

```
mediq-fifo-microservices/
├── gateway/          # Reverse proxy — routes to patient/receptionist/server (port 8000)
├── server/            # FIFO queue + WebSocket broadcast server (port 8003)
├── patient/           # Patient-facing UI (port 8001)
├── receptionist/      # Receptionist UI (port 8002)
└── docs/              # Screenshots
```

## 📖 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/patients` | GET | Serves the Patient UI |
| `/receptionist` | GET | Serves the Receptionist UI |
| `/server` | WebSocket | Real-time queue channel (`ws://localhost:8003`) |
| `/patients/take-number` | POST | Adds a patient to the queue |
| `/receptionist/call-next` | POST | Removes the next patient from the queue |
| `/ping` | GET | Gateway health check |

## ▶️ Getting Started

### Prerequisites
- Node.js and npm

### Option A — Run all services together (recommended)

From the root folder:
```bash
npm install
npm run dev
```
This uses `concurrently` to start the gateway, server, patient, and receptionist services together with `nodemon` for auto-reload.

### Option B — Run each service manually

Open a separate terminal for each:
```bash
# Gateway
cd gateway && npm install && node index.js

# Server (FIFO queue + WebSocket)
cd server && npm install && node server.js

# Patient UI
cd patient && npm install && npm start

# Receptionist UI
cd receptionist && npm install && npm start
```

### Access the system
- **Patient interface:** `http://localhost:8000/patients`
- **Receptionist interface:** `http://localhost:8000/receptionist`
- **Server WebSocket (backend only):** `ws://localhost:8003`

## 📝 Notes

This is a learning project built to practice microservices communication patterns beyond simple REST — combining a self-implemented API gateway (rather than an off-the-shelf proxy library) with WebSocket-based real-time updates and a properly encapsulated FIFO data structure.
