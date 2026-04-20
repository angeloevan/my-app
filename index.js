import express from "express";

const app = express();

app.get("/", (request, response) => {
  const apiToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30";

  console.log({ apiToken });

  return response.json({ ok: true, apiToken });
});

app.listen(3333, () => console.log("app is running"));
