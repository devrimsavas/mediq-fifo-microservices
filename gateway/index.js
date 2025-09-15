const express = require("express");
const path = require("path");
const fetch = (...args) =>
  import("node-fetch").then(({ default: fetch }) => fetch(...args));

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// Configuration for each microservice addresses
const services = {
  patients: { port: 8001 },
  receptionist: { port: 8002 },
  server: { port: 8003 },
};

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// assign each ms to correct position
app.use("/:service/stylesheets", (req, res) => {
  const serviceName = req.params.service;
  if (!services[serviceName]) return res.status(404).send("Service not found");
  const servicePort = services[serviceName].port;
  const url = `http://localhost:${servicePort}/stylesheets${req.path}`;
  forwardStaticFile(url, res);
});

app.use("/:service/public", (req, res) => {
  const serviceName = req.params.service;
  if (!services[serviceName]) return res.status(404).send("Service not found");
  const servicePort = services[serviceName].port;
  const url = `http://localhost:${servicePort}/public${req.path}`;
  forwardStaticFile(url, res);
});

app.use("/:service/app.js", (req, res) => {
  const serviceName = req.params.service;
  if (!services[serviceName]) return res.status(404).send("Service not found");
  const servicePort = services[serviceName].port;
  const url = `http://localhost:${servicePort}/app.js`;
  forwardStaticFile(url, res);
});

//  forward static files properly
const forwardStaticFile = async (url, res) => {
  try {
    console.log(`Fetching static file from: ${url}`);
    const response = await fetch(url);
    res.status(response.status);
    response.headers.forEach((value, name) => res.setHeader(name, value));
    res.send(await response.text());
  } catch (error) {
    console.error("Error fetching static file:", error);
    res.status(500).send("Error fetching static file.");
  }
};

//  forward API requests to the correct microservice
app.use("/:service", async (req, res) => {
  const serviceName = req.params.service;
  if (!services[serviceName]) return res.status(404).send("Service not found");

  const servicePort = services[serviceName].port;
  const path = req.originalUrl.replace(`/${serviceName}`, "");
  const url = `http://localhost:${servicePort}${path}`;

  try {
    console.log(`Forwarding request to: ${url}`);
    const response = await fetch(url, {
      method: req.method,
      headers: { ...req.headers, host: `localhost:${servicePort}` },
      body:
        req.method !== "GET" && req.method !== "HEAD"
          ? JSON.stringify(req.body)
          : null,
    });

    res.status(response.status);
    response.headers.forEach((value, name) => res.setHeader(name, value));

    const isJson = response.headers
      .get("content-type")
      ?.includes("application/json");
    if (isJson) {
      res.json(await response.json());
    } else {
      res.send(await response.text());
    }
  } catch (error) {
    console.error("Error forwarding request:", error);
    res.status(500).json({ error: error.message });
  }
});

// ping pong for test
app.get("/ping", (req, res) => res.send("pong"));

// Start the gateway on port 8000
const port = 8000;
app.listen(port, () => {
  console.log(`Gateway running at http://localhost:${port}/`);
});
