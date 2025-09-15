# Project Overview

This project is a Microservices-based Queue Management System for a medical practice. It ensures that patients are served in a First-Come, First-Served (FIFO) manner while providing real-time updates using WebSockets.

## Microservices Architecture

The system consists of the following microservices:

### Gateway Microservice (Port: 8000)

- Acts as a reverse proxy to route requests to the correct microservice.
- Handles API requests and serves static files properly.

#### Routes:

- `http://localhost:8000/patients` → Patients Microservice
- `http://localhost:8000/receptionist` → Receptionist Microservice
- `http://localhost:8000/server` → Server Microservice

### Server Microservice (Port: 8003)

- Manages the FIFO queue for patients.
- Uses WebSockets to provide real-time updates to the Patients and Receptionist microservices.
- Generates a random number (0-1000) when a patient takes a number.
- Ensures that when a patient is called, the queue updates properly.

### Patients Microservice (Port: 8001)

- Provides a web interface for patients.
- Displays a **"Take a Number"** button.
- Uses WebSockets to receive updates from the Server Microservice.
- Shows the patient’s assigned number and updates dynamically.

### Receptionist Microservice (Port: 8002)

- Displays the next patient in line.
- Provides a **"Call Patient"** button, which removes the current patient from the queue.
- Uses WebSockets to ensure real-time updates when a patient is called.

## Running Microservices via API Gateway

This program is designed to run through the **API Gateway** (`http://localhost:8000`). When using the gateway, all assets and scripts should be referenced accordingly to ensure proper functionality. For example, in the **HTML code**:

```html
<!-- Use this link when running through the API Gateway -->
<link rel="stylesheet" href="/patients/stylesheets/style.css" />

<!-- Use this script when running the microservice through the API Gateway -->
<script src="/patients/app.js"></script>
```

By using the API Gateway, the system correctly routes requests to the corresponding microservices, ensuring seamless integration and communication between the components.

## Data Structure: FIFO Queue

The Server Microservice maintains a FIFO queue (First-In, First-Out) using a JavaScript array.

### Why FIFO?

- This ensures that the first patient to take a number is served first.
- When a receptionist calls a patient, the queue updates by removing the first element.
- This guarantees a fair and orderly process for serving patients.

## Installation & Running the Microservices

### Prerequisites:

- Node.js installed.
- npm installed.

### Steps:

#### Clone the repository

```sh
git clone https://github.com/your-repo/microservices-queue-system.git
cd microservices-queue-system
```

#### Start each microservice

Open separate terminals and run the following commands in each microservice folder:

##### Gateway Microservice:

```sh
cd gateway
npm install
node index.js
```

##### Server Microservice:

```sh
cd server
npm install
node server.js
```

##### Patients Microservice:

```sh
cd patients
npm install
npm start
```

##### Receptionist Microservice:

```sh
cd receptionist
npm install
npm start
```

### Access the system

- **Patients Interface:** `http://localhost:8000/patients`
- **Receptionist Interface:** `http://localhost:8000/receptionist`
- **Server WebSocket (Backend Only):** `http://localhost:8000/server`

## WebSocket Communication

- The Server Microservice uses WebSockets (`ws://localhost:8003`) to provide real-time updates.
- Both the Patients and Receptionist microservices connect to the WebSocket server to receive updates dynamically.

## API Endpoints

| Endpoint                  | Method    | Description                             |
| ------------------------- | --------- | --------------------------------------- |
| `/patients`               | GET       | Serves the Patients UI                  |
| `/receptionist`           | GET       | Serves the Receptionist UI              |
| `/server`                 | WebSocket | Manages the real-time queue             |
| `/patients/take-number`   | POST      | Adds a patient to the queue             |
| `/receptionist/call-next` | POST      | Removes the next patient from the queue |

## Technologies Used

- Node.js (Express.js)
- WebSockets (`ws` library)
- EJS for rendering views
- Microservices architecture

## Demo

Here is a screenshot of the Clinic Queue Management System:

![System Screenshot](/docs/screenshotmain.png)
