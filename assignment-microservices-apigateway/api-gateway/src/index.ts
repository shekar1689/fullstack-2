import express, { Request, Response } from "express";
import httpProxy from "http-proxy";
import logger from "morgan";
import http, { IncomingMessage, ServerResponse } from "http";

// Create Express application
const app = express();

// Use morgan for request logging
app.use(logger("dev"));

// Create a proxy server
const proxy = httpProxy.createProxyServer();

app.all(["/users", "/users/*"], async (req: Request, res: Response) => {
  proxy.web(req, res, {
    target: "http://localhost:3000",
    changeOrigin: true,
  });
});

app.all(["/movies", "/movies/*"], async (req: Request, res: Response) => {
  proxy.web(req, res, {
    target: "http://localhost:3001",
    changeOrigin: true,
  });
});

app.all(["/bookings", "/bookings/*"], async (req: Request, res: Response) => {
  proxy.web(req, res, {
    target: "http://localhost:3002",
    changeOrigin: true,
  });
});

app.all(["/payments", "/payments/*"], async (req: Request, res: Response) => {
  proxy.web(req, res, {
    target: "http://localhost:3003",
    changeOrigin: true,
  });
});

app.all(
  ["/notifications", "/notifications/*"],
  async (req: Request, res: Response) => {
    proxy.web(req, res, {
      target: "http://localhost:3004",
      changeOrigin: true,
    });
  }
);

// Handle proxy errors
proxy.on("error", (err, req, res) => {
  console.error("Proxy error:", err);

  // Check if res is an instance of ServerResponse
  if (res instanceof http.ServerResponse) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        error: "Service unavailable. Please try again later.",
      })
    );
  }
});

// Start the gateway on port 9000
const PORT = 9000;
app.listen(PORT, () => {
  console.log(`API Gateway is running on http://localhost:${PORT}`);
});
