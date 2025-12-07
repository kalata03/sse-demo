import express from "express";
import cors from "cors";
import { addClient, removeClient, sendEvent, getNextStatus } from "./events.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  res.flushHeaders();

  addClient(res);

  req.on("close", () => removeClient(res));
});

app.post("/change", (req, res) => {
  const { triggeredBy } = req.body;
  
  // ← Get next status from server
  const newStatus = getNextStatus();
  
  const event = {
    message: `Aircraft status changed to ${newStatus}`,
    timestamp: new Date().toISOString(),
    triggeredBy: triggeredBy || 'Unknown',
    status: newStatus  // ← Add status field
  };

  sendEvent(event);

  return res.json({ 
    success: true,
    newStatus: newStatus 
  });
});

app.listen(3000, () => console.log("🚀 Backend running on port 3000"));