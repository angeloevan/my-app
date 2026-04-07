import express from "express";

const app = express();

app.get("/", (request, response) => {
  const apiKey = "88FF73A7-E1A4-4CFF-90CF-D24B87F65934";

  console.log({ apiKey });

  return response.json({ ok: true });
});

app.listen(3333, () => console.log("app is running"));
