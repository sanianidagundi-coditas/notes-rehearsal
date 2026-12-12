import express from "express";

export function createApp() {
  const app = express();
  app.use(express.json());
  const notes = [];
  let nextId = 1;

  app.get("/api/notes", (_req, res) => res.json(notes));

  app.post("/api/notes", (req, res) => {
    const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
    if (!title) return res.status(400).json({ error: "title is required" });
    const note = { id: nextId++, title, createdAt: new Date().toISOString() };
    notes.push(note);
    res.status(201).json(note);
  });

  return app;
}
