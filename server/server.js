const WebSocket = require("ws");

// FIFO Queue using JavaScript Array
class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    return this.items.shift(); // FIFO principle
  }

  peek() {
    return this.items.length > 0 ? this.items[0] : null;
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

// Create a WebSocket Server on port 8003
const wss = new WebSocket.Server({ port: 8003 });

// Store connected clients
let clients = new Set();
let queue = new Queue();

// Function to broadcast data to all clients
const broadcast = (data) => {
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
};

// Function to generate a random number between 0-1000
const generateRandomNumber = () => Math.floor(Math.random() * 1001);

// Store the current number
let currentNumber = generateRandomNumber();

// WebSocket connection event
wss.on("connection", (ws) => {
  console.log("Client connected");
  clients.add(ws);

  // Send the initial data to the client
  ws.send(
    JSON.stringify({
      type: "currentNumber",
      number: currentNumber,
      queue: queue.items,
    })
  );

  // Handle messages from clients
  ws.on("message", (message) => {
    let data = JSON.parse(message);

    if (data.type === "takeNumber") {
      // Patient takes a number
      queue.enqueue(data.number);
      currentNumber = generateRandomNumber(); // Generate a new number
      broadcast({ type: "updateQueue", queue: queue.items, currentNumber });
    }

    if (data.type === "callNext") {
      // Receptionist calls the next patient
      queue.dequeue(); // Remove the first in line
      broadcast({ type: "updateQueue", queue: queue.items });
    }
  });

  // Handle client disconnect
  ws.on("close", () => {
    console.log("Client disconnected");
    clients.delete(ws);
  });
});

console.log("WebSocket Server running on ws://localhost:8003");
